"""
Tạo ảnh thu nhỏ cho website (giúp web nhẹ, tải nhanh trên điện thoại).

Thẻ sự kiện và dải ảnh nhỏ dùng bản thu nhỏ; ảnh gốc chỉ tải khi người xem mở ảnh lớn.
  images/events/<sự-kiện>/3.jpg  ->  images/events/<sự-kiện>/thumb/3.jpg  (cạnh dài 640px)

Cách dùng (cần: pip install pillow):
    python tools/make_thumbs.py
Chạy lại mỗi khi thêm/đổi ảnh. Chỉ tạo lại ảnh thu nhỏ nào cũ hơn ảnh gốc.
"""
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
EVENTS = ROOT / "images" / "events"
SIZE = 640
QUALITY = 74


def main():
    made = skipped = 0
    total_full = total_thumb = 0
    for src in sorted(EVENTS.glob("*/*.jpg")):
        dst = src.parent / "thumb" / src.name
        total_full += src.stat().st_size
        if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
            skipped += 1
        else:
            dst.parent.mkdir(exist_ok=True)
            im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
            im.thumbnail((SIZE, SIZE), Image.LANCZOS)
            im.save(dst, "JPEG", quality=QUALITY, optimize=True, progressive=True)
            made += 1
        total_thumb += dst.stat().st_size
    # dọn ảnh thu nhỏ không còn ảnh gốc
    removed = 0
    for t in EVENTS.glob("*/thumb/*.jpg"):
        if not (t.parent.parent / t.name).exists():
            t.unlink()
            removed += 1
    print(f"Tạo mới {made}, giữ {skipped}, xoá {removed} ảnh thu nhỏ thừa. "
          f"Ảnh gốc {total_full / 1048576:.1f}MB -> thu nhỏ {total_thumb / 1048576:.1f}MB")


if __name__ == "__main__":
    main()
