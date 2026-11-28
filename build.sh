#!/usr/bin/env bash
# Gom ĐÚNG các file của website vào thư mục dist/ để Cloudflare Pages đưa lên mạng.
# Các file nội bộ (tools/, brand/, README.md, .git…) KHÔNG bị công khai.
# Cloudflare Pages: Build command = "bash build.sh", Build output directory = "dist"
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist
cp -r index.html 404.html _headers robots.txt css js images dist/
echo "Đã tạo dist/ với $(find dist -type f | wc -l) file."
