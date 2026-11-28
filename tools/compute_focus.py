"""
Tính "điểm lấy nét" cho mọi ảnh sự kiện -> ghi ra js/focus.js

Khi ảnh phải cắt cho vừa khung (thẻ sự kiện, ảnh thu nhỏ), website dùng điểm này
để giữ lại phần quan trọng nhất của ảnh:
  1. Có người  -> tìm mọi khuôn mặt, giữ trọn cả nhóm mặt, chừa khoảng trống trên đầu
                  (đặt mặt quanh đường 1/3 phía trên – bố cục quen thuộc của nhiếp ảnh).
  2. Không có người -> tìm vùng nổi bật nhất của ảnh (saliency) và lấy tâm vùng đó.

Cách dùng (cần: pip install opencv-contrib-python-headless numpy):
    python tools/compute_focus.py
Chạy lại mỗi khi thêm/đổi ảnh trong images/events/.
"""
import json
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "images" / "events"
OUT = ROOT / "js" / "focus.js"
WORK = 1000  # cạnh dài khi phân tích (px)

CASCADES = [cv2.CascadeClassifier(cv2.data.haarcascades + n) for n in
            ("haarcascade_frontalface_default.xml", "haarcascade_frontalface_alt2.xml", "haarcascade_profileface.xml")]
_eyes = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_eye.xml")


def load(path):
    img = cv2.imdecode(np.fromfile(str(path), dtype=np.uint8), cv2.IMREAD_COLOR)
    h, w = img.shape[:2]
    s = WORK / max(h, w)
    if s < 1:
        img = cv2.resize(img, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA)
    return img


def iou(a, b):
    ax, ay, aw, ah = a; bx, by, bw, bh = b
    ix, iy = max(0, min(ax + aw, bx + bw) - max(ax, bx)), max(0, min(ay + ah, by + bh) - max(ay, by))
    inter = ix * iy
    return inter / float(aw * ah + bw * bh - inter or 1)


def skin_ratio(img, box):
    """Tỉ lệ điểm ảnh màu da trong khung – loại bớt nhận diện nhầm."""
    x, y, w, h = box
    roi = cv2.cvtColor(img[y:y + h, x:x + w], cv2.COLOR_BGR2YCrCb)
    m = cv2.inRange(roi, (0, 133, 77), (255, 173, 127))
    return m.mean() / 255.0


def faces(img):
    gray = cv2.equalizeHist(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY))
    H, W = gray.shape
    minsz = max(14, int(min(H, W) * 0.022))
    found = []
    for i, c in enumerate(CASCADES):
        for g in ([gray, cv2.flip(gray, 1)] if i == 2 else [gray]):
            boxes = c.detectMultiScale(g, scaleFactor=1.08, minNeighbors=6 if i < 2 else 7, minSize=(minsz, minsz))
            for (x, y, w, h) in boxes:
                if g is not gray:
                    x = W - x - w
                found.append((int(x), int(y), int(w), int(h)))
    # gộp trùng lặp
    found.sort(key=lambda b: -b[2] * b[3])
    keep = []
    for b in found:
        if all(iou(b, k) < 0.3 for k in keep):
            keep.append(b)
    # lọc nhầm: cần đủ màu da; mặt quá to so với phần còn lại thì cũng giữ
    keep = [b for b in keep if skin_ratio(img, b) > 0.18]
    if len(keep) > 2:  # bỏ các khung bé bất thường so với mặt điển hình
        med = np.median([b[2] for b in keep])
        keep = [b for b in keep if b[2] > med * 0.45]
    return keep


def saliency_point(img):
    sal = cv2.saliency.StaticSaliencySpectralResidual_create()
    ok, m = sal.computeSaliency(img)
    m = cv2.GaussianBlur((m * 255).astype("uint8"), (0, 0), 9).astype(np.float32)
    thr = np.percentile(m, 85)
    m[m < thr] = 0
    H, W = m.shape
    ys, xs = np.mgrid[0:H, 0:W]
    tot = m.sum() or 1
    return float((m * xs).sum() / tot / W), float((m * ys).sum() / tot / H)


def focus(path):
    img = load(path)
    H, W = img.shape[:2]
    fs = faces(img)
    if fs:
        x0 = min(b[0] for b in fs); y0 = min(b[1] for b in fs)
        x1 = max(b[0] + b[2] for b in fs); y1 = max(b[1] + b[3] for b in fs)
        fh = float(np.median([b[3] for b in fs]))
        fx = (x0 + x1) / 2 / W
        # tâm theo chiều dọc: giữa nhóm mặt, hạ nhẹ để giữ thân người & chừa khoảng trên đầu
        fy = ((y0 + y1) / 2 + fh * 0.6) / H
        # object-position đặt điểm này ở cùng tỉ lệ trong khung -> mặt nằm quanh 1/3 trên
        fy = fy * 0.9
        return round(min(max(fx, 0.0), 1.0) * 100), round(min(max(fy, 0.0), 1.0) * 100), len(fs)
    sx, sy = saliency_point(img)
    return round(sx * 100), round(sy * 100), 0


def main():
    res, stats = {}, [0, 0]
    files = sorted(p for p in IMG_DIR.rglob("*.jpg"))
    for p in files:
        x, y, n = focus(p)
        res[p.relative_to(ROOT).as_posix()] = [x, y]
        stats[0 if n else 1] += 1
    OUT.write_text(
        "/* Tự động tạo bởi tools/compute_focus.py – không cần sửa tay.\n"
        "   Điểm lấy nét [x%, y%] của từng ảnh: giữ khuôn mặt/chủ thể khi ảnh bị cắt cho vừa khung. */\n"
        "window.IMAGE_FOCUS = " + json.dumps(res, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"{len(files)} ảnh: {stats[0]} ảnh có người (theo khuôn mặt), {stats[1]} ảnh theo vùng nổi bật -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
