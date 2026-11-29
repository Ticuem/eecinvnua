#!/usr/bin/env bash
# Gom ĐÚNG các file của website vào thư mục dist/ để Cloudflare Pages đưa lên mạng.
# Các file nội bộ (tools/, brand/, README.md, .git…) KHÔNG bị công khai.
# Cloudflare Pages: Build command = "bash build.sh", Build output directory = "dist"
#
# CHẾ ĐỘ TẠM ĐÓNG WEB: nếu có file MAINTENANCE ở thư mục gốc, web chỉ hiện trang
# thông báo maintenance.html (mọi đường dẫn). Xoá file MAINTENANCE để mở lại web.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist

if [ -f MAINTENANCE ]; then
  mkdir -p dist/images dist/css
  cp -r fonts dist/ && cp css/fonts.css dist/css/
  cp maintenance.html dist/index.html
  cp maintenance.html dist/404.html          # mọi đường dẫn khác cũng hiện trang thông báo
  cp images/logo.png images/og.jpg dist/images/
  cp _headers BingSiteAuth.xml dist/   # giữ file xác minh Bing cả khi tạm đóng
  printf 'User-agent: *\nDisallow: /\n' > dist/robots.txt
  echo "⚠️  CHẾ ĐỘ TẠM ĐÓNG: dist/ chỉ có trang thông báo ($(find dist -type f | wc -l) file)."
else
  cp -r index.html 404.html _headers robots.txt sitemap.xml BingSiteAuth.xml css js images fonts dist/
  echo "Đã tạo dist/ với $(find dist -type f | wc -l) file."
fi
