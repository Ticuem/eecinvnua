"""
Nén & chuyển ảnh sang JPG cho website EEC.

Cách dùng (cần Python 3 + Pillow:  pip install pillow  ; ảnh iPhone HEIC cần thêm: pip install pillow-heif):
    python tools/optimize_images.py <thư_mục_ảnh_gốc> [thư_mục_xuất]

- Mặc định xuất ra:  <thư_mục_ảnh_gốc>_optimized
- Ảnh chụp  -> JPG, cạnh dài tối đa 1600px, chất lượng 80, progressive, bỏ metadata (vị trí GPS...).
- Tự xoay đúng chiều theo EXIF của điện thoại.
- File tên chứa "logo" -> giữ PNG (nền trong suốt), thu về tối đa 512px.
- Đuôi file luôn viết thường (.jpg) để chạy đúng trên GitHub Pages.
- Giữ nguyên cấu trúc thư mục con. Ảnh gốc KHÔNG bị sửa.
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

try:  # hỗ trợ ảnh iPhone .HEIC nếu có cài pillow-heif
    import pillow_heif
    pillow_heif.register_heif_opener()
except ImportError:
    pass

MAX_SIDE = 1600       # cạnh dài tối đa (px) cho ảnh chụp
QUALITY = 80          # 75–82 là điểm cân bằng tốt giữa dung lượng và chất lượng
LOGO_MAX = 512
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".bmp", ".tif", ".tiff", ".gif"}


def human(n):
    return f"{n / 1024:.0f}KB" if n < 1024 * 1024 else f"{n / 1024 / 1024:.1f}MB"


def flatten(img):
    """Ghép ảnh có nền trong suốt lên nền trắng trước khi lưu JPG."""
    if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
        img = img.convert("RGBA")
        bg = Image.new("RGB", img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[-1])
        return bg
    return img.convert("RGB")


def process(src: Path, dst_dir: Path):
    img = Image.open(src)
    orig_size, orig_fmt = img.size, img.format
    rotated = img.getexif().get(0x0112, 1) not in (1, None)
    img = ImageOps.exif_transpose(img)  # xoay đúng chiều
    out = _save(img, src, dst_dir)
    # Ảnh JPG vốn đã nhỏ & đã nén (vd. tải từ Facebook): nếu nén lại còn nặng hơn thì giữ bản gốc
    if (orig_fmt == "JPEG" and out.suffix == ".jpg" and not rotated
            and max(orig_size) <= MAX_SIDE and out.stat().st_size >= src.stat().st_size):
        out.write_bytes(src.read_bytes())
    return out


def _save(img, src: Path, dst_dir: Path):
    is_logo = "logo" in src.stem.lower()

    if is_logo:
        img.thumbnail((LOGO_MAX, LOGO_MAX), Image.LANCZOS)
        out = dst_dir / (src.stem.lower() + ".png")
        img.save(out, "PNG", optimize=True)
    else:
        img.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        img = flatten(img)
        out = dst_dir / (src.stem + ".jpg")
        img.save(out, "JPEG", quality=QUALITY, optimize=True, progressive=True, subsampling="4:2:0")
    return out


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    src_root = Path(sys.argv[1]).resolve()
    dst_root = Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else src_root.with_name(src_root.name + "_optimized")
    files = [p for p in src_root.rglob("*") if p.is_file() and p.suffix.lower() in EXTS]
    if not files:
        print("Không tìm thấy ảnh trong", src_root)
        sys.exit(1)

    total_in = total_out = 0
    for f in sorted(files):
        dst_dir = dst_root / f.parent.relative_to(src_root)
        dst_dir.mkdir(parents=True, exist_ok=True)
        try:
            out = process(f, dst_dir)
        except Exception as e:  # ảnh hỏng / định dạng chưa hỗ trợ
            print(f"  ✗ {f.relative_to(src_root)}: {e}")
            continue
        a, b = f.stat().st_size, out.stat().st_size
        total_in += a
        total_out += b
        print(f"  ✓ {f.relative_to(src_root)}  {human(a)} -> {out.name} {human(b)}")

    saved = 100 - total_out * 100 / total_in if total_in else 0
    print(f"\nXong: {human(total_in)} -> {human(total_out)} (giảm {saved:.0f}%). Ảnh mới ở: {dst_root}")


if __name__ == "__main__":
    main()
