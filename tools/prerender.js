/*
 * PRERENDER – viết sẵn nội dung (bản tiếng Việt) vào index.html cho SEO.
 *
 * Website vẽ nội dung bằng JavaScript (js/main.js + js/data.js). Google đọc được, nhưng nhiều
 * công cụ khác (ChatGPT Search, Perplexity, Zalo, một số bot) KHÔNG chạy JavaScript.
 * Công cụ này mở trang bằng trình duyệt, lấy đúng nội dung hiển thị rồi ghi vào index.html.
 * Người xem không thấy khác biệt: khi trang tải, main.js vẫn vẽ lại như bình thường.
 *
 * Chạy lại MỖI KHI sửa js/data.js:
 *     npm install playwright   (một lần)   rồi:   node tools/prerender.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const HTML = path.join(ROOT, 'index.html');
const CONTAINERS = ['stats', 'story', 'facts', 'leaders', 'achGrid', 'filters', 'evGrid'];

function loadData() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8'), ctx);
  return ctx.window.SITE_DATA;
}
const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* 1. Chữ tĩnh có data-i18n (tiêu đề mục, menu, chân trang…) -> điền bản tiếng Việt */
function fillI18n(html, D) {
  for (const [key, val] of Object.entries(D.i18n)) {
    const vi = val && val.vi;
    if (typeof vi !== 'string') continue;
    const re = new RegExp(`(<(\\w+)\\b[^>]*\\sdata-i18n="${key.replace(/\./g, '\\.')}"[^>]*>)([^<]*)(</\\2>)`, 'g');
    html = html.replace(re, (m, open, tag, inner, close) => open + escHtml(vi) + close);
  }
  return html;
}

/* 2. Link mạng xã hội (để bot thấy link thật thay vì "#") */
function fillSocial(html, D) {
  const S = D.social;
  return html
    .replace(/(class="[^"]*\bjs-fb\b[^"]*" href=")[^"]*(")/g, `$1${S.facebook}$2`)
    .replace(/(class="[^"]*\bjs-msg\b[^"]*" href=")[^"]*(")/g, `$1${S.messenger}$2`)
    .replace(/(class="[^"]*\bjs-ig\b[^"]*" href=")[^"]*(")/g, `$1${S.instagram}$2`);
}

/* 3. Các khối nội dung do JS vẽ -> lấy từ trình duyệt */
async function snapshot() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  await page.addInitScript(() => { try { localStorage.setItem('eec-lang', 'vi'); sessionStorage.setItem('eec-up-seen', '1'); } catch (e) {} });
  await page.goto('file://' + HTML);
  await page.waitForTimeout(400);
  const out = await page.evaluate(ids => {
    const res = {};
    for (const id of ids) {
      const el = document.getElementById(id).cloneNode(true);
      el.querySelectorAll('[data-count]').forEach(n => { n.textContent = n.getAttribute('data-count'); });
      el.querySelectorAll('.is-in').forEach(n => n.classList.remove('is-in'));
      el.querySelectorAll('[style*="--bg"]').forEach(n => n.style.removeProperty('--bg'));
      el.querySelectorAll('[style=""]').forEach(n => n.removeAttribute('style'));
      // ảnh minh hoạ dự phòng (data:) chỉ cần khi JS chạy – bỏ khỏi bản viết sẵn cho nhẹ
      el.querySelectorAll('img').forEach(n => { n.removeAttribute('data-ph'); n.removeAttribute('data-full'); });
      res[id] = el.innerHTML.trim();
    }
    return res;
  }, CONTAINERS);
  await browser.close();
  return out;
}

function inject(html, id, content) {
  const block = `<!--pre-->${content}<!--/pre-->`;
  const withMarker = new RegExp(`(\\bid="${id}"[^>]*>)<!--pre-->[\\s\\S]*?<!--/pre-->`);
  if (withMarker.test(html)) return html.replace(withMarker, (m, open) => open + block);
  const empty = new RegExp(`(\\bid="${id}"[^>]*>)(</\\w+>)`);
  if (!empty.test(html)) throw new Error(`Không tìm thấy khối #${id} (trống hoặc có đánh dấu) trong index.html`);
  return html.replace(empty, (m, open, close) => open + block + close);
}

(async () => {
  const D = loadData();
  let html = fs.readFileSync(HTML, 'utf8');
  // bỏ nội dung prerender cũ trước khi chụp để trang vẽ lại từ đầu
  html = html.replace(/<!--pre-->[\s\S]*?<!--\/pre-->/g, '');
  fs.writeFileSync(HTML, html);
  const snap = await snapshot();
  html = fillSocial(fillI18n(html, D), D);
  for (const id of CONTAINERS) html = inject(html, id, snap[id]);
  fs.writeFileSync(HTML, html);
  const kb = (fs.statSync(HTML).size / 1024).toFixed(1);
  console.log(`Đã viết sẵn nội dung vào index.html (${kb} KB): ${CONTAINERS.join(', ')}`);
})().catch(e => { console.error(e); process.exit(1); });
