/* =====================================================================
   EEC WEBSITE – LOGIC GIAO DIỆN
   (Nội dung được sửa trong js/data.js, không cần sửa file này)
   ===================================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Safe storage ---------- */
  function store(type) {
    return {
      get: function (k) { try { return window[type].getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window[type].setItem(k, v); } catch (e) {} }
    };
  }
  var local = store("localStorage"), session = store("sessionStorage");

  /* ---------- i18n helpers ---------- */
  var lang = local.get("eec-lang") === "en" ? "en" : "vi"; // mặc định tiếng Việt
  function L(v) {
    if (v && typeof v === "object" && !Array.isArray(v) && ("vi" in v || "en" in v)) return v[lang] != null ? v[lang] : v.vi;
    return v;
  }
  function t(k) { var v = D.i18n[k]; return v ? L(v) : k; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(id, size) { size = size || 20; return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- Placeholder image (khi chưa có ảnh thật) ---------- */
  var PALS = [["#6b1219", "#c62f37"], ["#8b1a22", "#ffc23d"], ["#4a0c12", "#ff8a3d"], ["#a8202a", "#f6b3b6"]];
  function placeholder(seed, label) {
    var p = PALS[seed % PALS.length];
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + p[0] + "'/><stop offset='1' stop-color='" + p[1] + "'/></linearGradient></defs>" +
      "<rect width='800' height='600' fill='url(#g)'/><circle cx='660' cy='110' r='170' fill='#fff' opacity='.08'/><circle cx='110' cy='530' r='210' fill='#fff' opacity='.06'/>" +
      "<g fill='none' stroke='#fff' stroke-width='9' stroke-linejoin='round' opacity='.85' transform='translate(340 215)'><rect width='120' height='92' rx='16'/><circle cx='40' cy='34' r='11'/><path d='M8 84l36-32 26 22 18-14 30 26'/></g>" +
      "<text x='400' y='375' text-anchor='middle' font-family='Arial,sans-serif' font-size='28' font-weight='700' fill='#fff' opacity='.9'>" + label + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  /* Điểm lấy nét (js/focus.js, tạo bởi tools/compute_focus.py): giữ mặt người/chủ thể khi ảnh bị cắt khung */
  var FOCUS = window.IMAGE_FOCUS || {};
  function focusStyle(src) {
    var f = src && FOCUS[String(src).replace("/thumb/", "/")];
    return f ? ' style="object-position:' + f[0] + "% " + f[1] + '%"' : "";
  }
  function imgTag(src, seed, label, alt, extra) {
    var ph = placeholder(seed, label);
    return '<img src="' + esc(src || ph) + '" data-ph="' + ph + '" alt="' + esc(alt || "") + '" loading="lazy"' + focusStyle(src) + " " + (extra || "") + ">";
  }

  /* Danh sách ảnh của 1 sự kiện (luôn có ít nhất 1 ảnh để hiển thị) */
  function imgList(e) {
    var a = (e.images || []).filter(Boolean);
    return a.length ? a : [""];
  }

  /* Ảnh lỗi/thiếu: ảnh sự kiện -> ảnh minh hoạ; logo/hero -> ẩn đi */
  /* Ảnh thu nhỏ (tools/make_thumbs.py): dùng cho thẻ & dải ảnh nhỏ, nhẹ hơn ~5 lần */
  function thumbOf(src) { return src ? String(src).replace(/\/([^\/]+\.jpg)$/i, "/thumb/$1") : src; }
  function thumbTag(src, seed, label, alt, extra) {
    return imgTag(thumbOf(src), seed, label, alt, (extra || "") + (src ? ' data-full="' + esc(src) + '"' : ""));
  }
  function imgFail(img) {
    if (img.dataset.full && img.getAttribute("src") !== img.dataset.full) { img.src = img.dataset.full; return; } // thiếu ảnh thu nhỏ -> dùng ảnh gốc
    if (img.dataset.ph) { if (img.getAttribute("src") !== img.dataset.ph) img.src = img.dataset.ph; }
    else if (img.hasAttribute("data-optional")) img.parentNode && img.parentNode.removeChild(img);
  }
  document.addEventListener("error", function (e) { if (e.target && e.target.tagName === "IMG") imgFail(e.target); }, true);
  $$("img[data-optional]").forEach(function (img) { if (img.complete && img.naturalWidth === 0) imgFail(img); });

  /* =================================================================
     RENDER
     ================================================================= */
  function renderStats() {
    var A = D.about;
    $("#stats").innerHTML = A.stats.map(function (s, i) {
      var val = s.value === "auto-years" ? Math.max(1, new Date().getFullYear() - A.foundedYear)
        : s.value === "auto-events" ? D.events.length : s.value;
      return '<div class="stat reveal" style="--d:' + (i * 0.08) + 's"><div class="stat__num"><span data-count="' + val + '">0</span><em>' + esc(s.suffix) + '</em></div><div class="stat__label">' + esc(L(s.label)) + "</div></div>";
    }).join("");
  }

  function renderAbout() {
    var A = D.about;
    $("#story").innerHTML = L(A.story).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("#facts").innerHTML = A.facts.map(function (f) {
      return '<li class="fact"><span class="fact__ic">' + icon(f.icon) + '</span><div><small>' + esc(L(f.label)) + "</small><span>" + esc(L(f.value)) + "</span></div></li>";
    }).join("");
    $("#leaders").innerHTML = A.leaders.map(function (p, i) {
      return '<li class="leader" style="--d:' + (0.15 + i * 0.12) + 's"><span class="leader__dot">' + pad(i + 1) + '</span><div class="leader__card"><div class="leader__term">' + esc(p.term) + '</div><div class="leader__name">' + esc(p.name) + '</div><div class="leader__note">' + esc(L(p.note)) + "</div></div></li>";
    }).join("");
    $("#leaders").classList.add("reveal-line");
  }

  function renderAchievements() {
    // Sắp xếp: mới nhất ở trên (theo năm kết thúc, "nay" = đang tiếp diễn), cũ nhất ở dưới
    function yrs(a) {
      var y = String(L(a.year)), nums = (y.match(/\d{4}/g) || ["0"]).map(Number);
      return { end: /nay|now|present/i.test(y) ? 9999 : nums[nums.length - 1], start: nums[0] };
    }
    var list = D.achievements.map(function (a, i) { return { a: a, i: i, y: yrs(a) }; })
      .sort(function (p, q) { return (q.y.end - p.y.end) || (q.y.start - p.y.start) || (p.i - q.i); })
      .map(function (x) { return x.a; });
    $("#achGrid").innerHTML = list.map(function (a, i) {
      return '<article class="ach reveal' + (a.wide ? " ach--wide" : "") + '" style="--d:' + ((i % 3) * 0.1) + 's"><div class="ach__top"><span class="ach__ic">' + icon(a.icon, 26) + '</span><span class="ach__year">' + esc(L(a.year)) + "</span></div><h3>" + esc(L(a.title)) + "</h3><p>" + esc(L(a.desc)) + "</p></article>";
    }).join("");
  }

  var currentFilter = "all";
  function renderFilters() {
    var years = [];
    D.events.forEach(function (e) { if (years.indexOf(e.year) < 0) years.push(e.year); });
    years.sort(function (a, b) { return b - a; });
    var items = [{ k: "all", label: t("ev.all"), n: D.events.length }].concat(years.map(function (y) {
      return { k: String(y), label: y, n: D.events.filter(function (e) { return e.year === y; }).length };
    }));
    $("#filters").innerHTML = items.map(function (it) {
      var on = it.k === currentFilter;
      var label = t("ev.countLabel").replace("{label}", it.label).replace("{n}", it.n);
      return '<button type="button" class="filter' + (on ? " is-active" : "") + '" aria-pressed="' + on + '" aria-label="' + esc(label) + '" data-filter="' + it.k + '">' +
        '<span class="filter__label">' + esc(it.label) + '</span><span class="filter__count" aria-hidden="true">' + it.n + "</span></button>";
    }).join("");
    // dòng trạng thái: báo số sự kiện đang hiện (trình đọc màn hình đọc khi đổi bộ lọc)
    var shown = currentFilter === "all" ? D.events.length : D.events.filter(function (e) { return String(e.year) === currentFilter; }).length;
    var st = $("#evStatus");
    if (st) st.textContent = currentFilter === "all" ? t("ev.statusAll").replace("{n}", shown) : t("ev.statusYear").replace("{n}", shown).replace("{y}", currentFilter);
  }

  function renderEvents(mode) {
    var list = D.events.map(function (e, i) { return { e: e, i: i }; })
      .filter(function (x) { return currentFilter === "all" || String(x.e.year) === currentFilter; })
      .reverse(); // hiển thị mới nhất ở trên, cũ nhất ở cuối (số EVENT vẫn đánh từ cũ -> mới)
    $("#evGrid").innerHTML = list.map(function (x, k) {
      var e = x.e, n = pad(x.i + 1), title = L(e.title);
      var all = imgList(e), total = all.length;
      var cls = mode === "pop" ? "ev pop" : "ev reveal";
      // Giữ lưới 3 cột luôn kín hàng: nới rộng thẻ đầu (và cuối) khi số sự kiện lẻ hàng
      var r = list.length % 3, wide = list.length > 3 && ((r >= 1 && k === 0) || (r === 1 && k === list.length - 1));
      if (wide) cls += " ev--wide";
      // Ảnh đại diện trên thẻ: tối đa 3 ảnh
      var shown = all.slice(0, 3);
      var imgs = shown.map(function (src, j) { return thumbTag(src, x.i + j, "#" + n + " · " + (j + 1) + "/" + total, title + " – " + e.year + " (" + (j + 1) + "/" + total + ")"); }).join("");
      return '<button type="button" class="' + cls + '" style="--d:' + ((k % 3) * 0.1) + 's" data-ev="' + x.i + '">' +
        '<div class="ev__media" data-n="' + shown.length + '"' + bgStyle(thumbOf(all[0])) + '><span class="ev__year">' + e.year + "</span>" + imgs + '<span class="ev__count">' + icon("image", 14) + esc(t("ev.photos").replace("{n}", total)) + "</span></div>" +
        '<div class="ev__body"><span class="ev__num">EVENT ' + n + '</span><h3 class="ev__title">' + esc(title) + '</h3><p class="ev__summary">' + esc(L(e.summary)) + '</p><span class="ev__more">' + esc(t("ev.view")) + icon("chev-r", 16) + "</span></div></button>";
    }).join("");
  }

  // Email lưu dạng ["tên", "tên-miền"] rồi mới ghép lại khi chạy – bot quét mã nguồn không đọc được
  function emailOf(S) {
    var e = S && S.email;
    if (Array.isArray(e)) return e.length === 2 ? e[0] + "@" + e[1] : "";
    return e || "";
  }
  function renderSocial() {
    var S = D.social;
    $$(".js-fb").forEach(function (a) { a.href = S.facebook; });
    $$(".js-msg").forEach(function (a) { a.href = S.messenger; });
    $$(".js-ig").forEach(function (a) { a.href = S.instagram; });
    var email = emailOf(S);
    if (email) {
      $(".js-email-wrap").hidden = false;
      $(".js-email-text").textContent = email;
    }
    $("#year").textContent = new Date().getFullYear();
  }

  function applyStaticText() {
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    $$(".lang button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
    $(".lang").setAttribute("data-active", lang);
    // mailto: mở ứng dụng email mặc định, điền sẵn người nhận + tiêu đề + lời chào theo ngôn ngữ
    if (emailOf(D.social)) {
      $(".js-email").href = "mailto:" + emailOf(D.social) +
        "?subject=" + encodeURIComponent(t("mail.subject")) + "&body=" + encodeURIComponent(t("mail.body"));
    }
  }

  function renderAll(instant) {
    applyStaticText();
    renderStats();
    renderAbout();
    renderAchievements();
    renderFilters();
    renderEvents();
    renderUpcoming();
    startRotator();
    if (instant) {
      // khi đổi ngôn ngữ: hiện ngay, không chạy lại hiệu ứng
      $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
      $("#leaders").classList.add("is-in");
      $$("[data-count]").forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
    } else {
      observe();
    }
    if (evState.open) renderGallery(false);
  }

  /* =================================================================
     SCROLL ANIMATIONS
     ================================================================= */
  var io;
  function countUp(el) {
    var target = +el.getAttribute("data-count");
    if (reduceMotion) { el.textContent = target; return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function observe() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
      $("#leaders").classList.add("is-in");
      $$("[data-count]").forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          el.classList.add("is-in");
          $$("[data-count]", el).forEach(countUp);
          io.unobserve(el);
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    }
    $$(".reveal:not(.is-in)").forEach(function (el) { io.observe(el); });
    var leaders = $("#leaders");
    if (!leaders.classList.contains("is-in")) io.observe(leaders);
  }

  /* Hiệu ứng ánh sáng theo chuột trên thẻ thành tích */
  document.addEventListener("pointermove", function (e) {
    var card = e.target.closest && e.target.closest(".ach");
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  });

  /* ---------- Hero rotating word ---------- */
  var rotTimer;
  // Chữ luân phiên: chạy liên tục khi phần đầu trang đang hiện trên màn hình; cuộn đi chỗ khác thì tạm dừng
  var rotPaused = false;
  function startRotator() {
    clearInterval(rotTimer);
    var words = t("hero.words"), i = 0, el = $("#rotator");
    el.textContent = words[0];
    el.className = "";
    if (reduceMotion) return;
    rotTimer = setInterval(function () {
      if (rotPaused) return;
      el.className = "is-out";
      setTimeout(function () {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.className = "is-in";
      }, 340);
    }, 2600);
  }
  // Theo dõi phần đầu trang + dải chữ chạy: khuất khỏi màn hình thì dừng hoạt ảnh, hiện lại thì chạy tiếp
  (function () {
    if (!("IntersectionObserver" in window)) return;
    var hero = document.querySelector(".hero");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        en.target.classList.toggle("is-offscreen", !en.isIntersecting);
        if (en.target === hero) rotPaused = !en.isIntersecting;
      });
    });
    [hero, document.querySelector(".ribbon-wrap")].forEach(function (el) { if (el) io.observe(el); });
  })();

  // Điện thoại (không có rê chuột): chạm vào bộ ảnh để xoè ra / gom lại
  (function () {
    var v = document.querySelector(".hero__visual");
    if (v && !window.matchMedia("(hover: hover)").matches) v.addEventListener("click", function () { v.classList.toggle("is-open"); });
  })();

  // Ánh sáng nhẹ lướt theo chuột (bỏ qua trên điện thoại / khi người dùng tắt hiệu ứng)
  (function () {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var g = document.createElement("div"), x = innerWidth / 2, y = innerHeight / 3, tx = x, ty = y, raf = 0;
    g.className = "cursor-glow"; g.setAttribute("aria-hidden", "true"); document.body.appendChild(g);
    function step() {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      g.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
    }
    document.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY; g.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { g.classList.remove("is-on"); });
  })();

  // Nút tạm dừng / chạy tiếp dải chữ chạy
  (function () {
    var btn = $("#ribbonToggle"), wrap = document.querySelector(".ribbon-wrap");
    if (!btn || !wrap) return;
    btn.addEventListener("click", function () {
      var paused = wrap.classList.toggle("is-paused");
      btn.setAttribute("aria-pressed", paused);
      btn.setAttribute("data-i18n-aria", paused ? "ribbon.play" : "ribbon.pause");
      btn.setAttribute("aria-label", t(paused ? "ribbon.play" : "ribbon.pause"));
    });
  })();

  /* ---------- Header, progress, active nav, back-to-top ---------- */
  var header = $("#header"), progress = $("#progress"), toTop = $("#toTop");
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("is-scrolled", y > 10);
      progress.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
      toTop.classList.toggle("is-visible", y > 700);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  if ("IntersectionObserver" in window) {
    var navLinks = $$(".nav a");
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "achievements", "events", "contact"].forEach(function (id) { var s = document.getElementById(id); if (s) secIO.observe(s); });
  }

  /* ---------- Mobile menu ---------- */
  var burger = $("#burger"), nav = $("#nav");
  function setMenu(open) { nav.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open); }
  burger.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", function (e) { if (!e.target.closest(".header")) setMenu(false); });

  /* ---------- Language switch ---------- */
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      if (l === lang) return;
      lang = l;
      local.set("eec-lang", lang);
      renderAll(true);
    });
  });

  /* =================================================================
     MODALS (dùng chung)
     ================================================================= */
  var lastFocus = null, openModals = [];
  function openModal(m) {
    if (!m.hidden) return;
    lastFocus = document.activeElement;
    m.hidden = false;
    openModals.push(m);
    document.body.classList.add("no-scroll");
    requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add("is-open"); }); });
    setTimeout(function () { var c = $(".modal__close", m); if (c) c.focus({ preventScroll: true }); }, 60);
  }
  function closeModal(m) {
    if (m.hidden) return;
    m.classList.remove("is-open");
    openModals = openModals.filter(function (x) { return x !== m; });
    setTimeout(function () {
      m.hidden = true;
      if (!openModals.length) document.body.classList.remove("no-scroll");
    }, reduceMotion ? 0 : 380);
    if (m.id === "upModal") session.set("eec-up-seen", "1");
    if (m.id === "evModal") evState.open = false;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $$(".modal").forEach(function (m) {
    m.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModal(m); });
  });
  document.addEventListener("keydown", function (e) {
    var top = openModals[openModals.length - 1];
    if (!top) return;
    if (e.key === "Escape") closeModal(top);
    if (top.id === "evModal") {
      if (e.key === "ArrowRight") galGo(1);
      if (e.key === "ArrowLeft") galGo(-1);
    }
    if (e.key === "Tab") { // giữ focus trong pop-up
      var f = $$('a[href],button:not([disabled])', top).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* =================================================================
     SỰ KIỆN SẮP DIỄN RA: thanh thông báo + pop-up + đếm ngược
     ================================================================= */
  var U = D.upcomingEvent;
  var upModal = $("#upModal"), bar = $("#eventBar");
  function upState() {
    if (!U || !U.enabled) return "none";
    var now = Date.now(), s = +new Date(U.start), e = +new Date(U.end || U.start);
    if (isNaN(s)) return "none";
    if (now < s) return "upcoming";
    if (now <= e) return "live";
    return "none";
  }
  function fmtDate(d, opts) {
    try { return new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-GB", Object.assign({ timeZone: "Asia/Ho_Chi_Minh" }, opts)).format(d); }
    catch (e) { return d.toLocaleString(); }
  }
  function timeRange() {
    var s = new Date(U.start), e = U.end ? new Date(U.end) : null;
    var day = fmtDate(s, { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });
    var hm = { hour: "2-digit", minute: "2-digit", hour12: false };
    return fmtDate(s, hm) + (e ? " – " + fmtDate(e, hm) : "") + ", " + day;
  }
  function gcalLink() {
    function z(d) { return new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var end = U.end || new Date(+new Date(U.start) + 2 * 3600e3).toISOString();
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(L(U.title)) +
      "&dates=" + z(U.start) + "/" + z(end) + "&location=" + encodeURIComponent(L(U.location)) +
      "&details=" + encodeURIComponent(L(U.topic) + "\n\n" + L(U.description));
  }
  function remain() {
    var ms = Math.max(0, +new Date(U.start) - Date.now());
    var s = Math.floor(ms / 1000);
    return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }

  var lastState = null;
  function renderUpcoming() {
    var st = upState();
    lastState = st;
    if (st === "none") { bar.hidden = true; return; }
    if (session.get("eec-bar-hidden") !== "1") bar.hidden = false;
    var live = st === "live";
    $("#barBadge").classList.toggle("is-live", live);
    $("#barBadge span").textContent = t(live ? "bar.live" : "bar.upcoming");
    $("#barTitle").textContent = L(U.title) + " · " + L(U.topic);

    var s = new Date(U.start);
    var cd = live
      ? '<div class="live-note">' + icon("clock") + esc(t("up.liveNow")) + "</div>"
      : '<div class="countdown" id="countdown">' + ["d", "h", "m", "s"].map(function (u) {
          return '<div class="cd"><b data-u="' + u + '">00</b><small>' + esc(t("cd." + u)) + "</small></div>";
        }).join("") + "</div>";
    $("#upContent").innerHTML =
      '<div class="up__media">' + imgTag(U.image, 1, "EEC", L(U.title)) +
        '<span class="up__badge' + (live ? " is-live" : "") + '"><i class="pulse"></i>' + esc(t(live ? "bar.live" : "bar.upcoming")) + "</span>" +
        '<div class="up__date"><b>' + fmtDate(s, { day: "2-digit" }) + "</b><span>" + esc(fmtDate(s, { month: "long", year: "numeric" })) + "</span></div></div>" +
      '<div class="up__body"><span class="kicker">' + esc(t("up.kicker")) + '</span><h3 id="upTitle">' + esc(L(U.title)) + "</h3>" +
        '<p class="up__topic"><b>' + esc(t("up.topic")) + ":</b> " + esc(L(U.topic)) + "</p>" + cd +
        '<ul class="up__meta"><li><span class="ic">' + icon("clock", 18) + "</span><div><small>" + esc(t("up.time")) + "</small><span>" + esc(timeRange()) + "</span></div></li>" +
        '<li><span class="ic">' + icon("pin", 18) + "</span><div><small>" + esc(t("up.place")) + "</small><span>" + esc(L(U.location)) + "</span></div></li></ul>" +
        '<p class="up__desc">' + esc(L(U.description)) + "</p>" +
        '<div class="up__actions">' + (U.registerUrl ? '<a class="btn btn--primary" href="' + esc(U.registerUrl) + '" target="_blank" rel="noopener">' + esc(t("up.register")) + icon("chev-r", 18) + "</a>" : "") +
        '<a class="btn btn--ghost" href="' + esc(gcalLink()) + '" target="_blank" rel="noopener">' + icon("calendar", 18) + esc(t("up.calendar")) + "</a></div></div>";
    tick(true);
  }
  function tick(force) {
    var st = upState();
    if (st !== lastState) { renderUpcoming(); if (st === "none") closeModal(upModal); return; }
    if (st !== "upcoming") { $("#barCount").textContent = ""; return; }
    var r = remain();
    $("#barCount").textContent = r.d + t("cd.short") + " " + pad(r.h) + ":" + pad(r.m) + ":" + pad(r.s);
    ["d", "h", "m", "s"].forEach(function (u) {
      var el = $('#countdown [data-u="' + u + '"]');
      if (!el) return;
      var v = pad(r[u]);
      if (el.textContent !== v) {
        el.textContent = v;
        if (!force && !reduceMotion) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
      }
    });
  }
  setInterval(tick, 1000);
  $("#barOpen").addEventListener("click", function () { openModal(upModal); });
  $("#barTitle").addEventListener("click", function () { openModal(upModal); });
  $("#barClose").addEventListener("click", function () { bar.hidden = true; session.set("eec-bar-hidden", "1"); });

  /* =================================================================
     CHI TIẾT SỰ KIỆN + THƯ VIỆN ẢNH
     ================================================================= */
  var evModal = $("#evModal");
  var evState = { open: false, i: 0, img: 0 };
  function renderGallery(fade) {
    var e = D.events[evState.i], n = pad(evState.i + 1), j = evState.img;
    var all = imgList(e), total = all.length, acts = L(e.activities) || [];
    var nav = total > 1
      ? '<button type="button" class="gal__nav gal__nav--prev" data-go="-1" aria-label="' + esc(t("ev.prev")) + '">' + icon("chev-l") + "</button>" +
        '<button type="button" class="gal__nav gal__nav--next" data-go="1" aria-label="' + esc(t("ev.next")) + '">' + icon("chev-r") + "</button>"
      : "";
    var thumbs = total > 1
      ? '<div class="gal__thumbs">' + all.map(function (src, k) {
          return '<button type="button" class="gal__thumb' + (k === j ? " is-active" : "") + '" data-img="' + k + '" aria-label="' + (k + 1) + "/" + total + '">' + thumbTag(src, evState.i + k, "#" + n + " · " + (k + 1) + "/" + total, L(e.title) + " – " + (k + 1) + "/" + total) + "</button>";
        }).join("") + "</div>"
      : "";
    $("#evContent").innerHTML =
      '<div class="gal__viewer"><div class="gal__main"' + bgStyle(all[j]) + ">" + imgTag(all[j], evState.i + j, "#" + n + " · " + (j + 1) + "/" + total, L(e.title) + " – " + (j + 1), fade ? 'class="fade"' : "") +
        nav + '<span class="gal__counter">' + (j + 1) + " / " + total + "</span></div>" + thumbs + "</div>" +
      '<div class="gal__info"><span class="gal__year">' + e.year + '</span><h3 id="evTitle">' + esc(L(e.title)) + "</h3><p>" + esc(L(e.summary)) + "</p>" +
        (acts.length ? "<h4>" + esc(t("ev.did")) + '</h4><ul class="did">' + acts.map(function (a, k) {
          return '<li style="--d:' + (0.1 + k * 0.08) + 's"><span class="ic">' + icon("check", 14) + "</span><span>" + esc(a) + "</span></li>";
        }).join("") + "</ul>" : "") + "</div>";
  }
  // url() trong biến CSS bị tính theo vị trí file CSS -> dùng đường dẫn tuyệt đối
  function absUrl(src) { try { return new URL(src, document.baseURI).href; } catch (e) { return src; } }
  function bgStyle(src) { return src ? " style=\"--bg:url('" + esc(absUrl(src)) + "')\"" : ""; }
  function galGo(dir) {
    var total = imgList(D.events[evState.i]).length;
    if (total < 2) return;
    evState.img = (evState.img + dir + total) % total;
    updateGalleryImage();
  }
  function updateGalleryImage() {
    var e = D.events[evState.i], n = pad(evState.i + 1), j = evState.img;
    var all = imgList(e), total = all.length;
    var main = $(".gal__main", evModal);
    var old = $("img", main);
    var wrap = document.createElement("div");
    wrap.innerHTML = imgTag(all[j], evState.i + j, "#" + n + " · " + (j + 1) + "/" + total, L(e.title) + " – " + (j + 1), 'class="fade"');
    main.replaceChild(wrap.firstChild, old);
    if (all[j]) main.style.setProperty("--bg", 'url("' + absUrl(all[j]) + '")');
    $(".gal__counter", main).textContent = (j + 1) + " / " + total;
    $$(".gal__thumb", evModal).forEach(function (b, k) {
      b.classList.toggle("is-active", k === j);
      if (k === j && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
  evModal.addEventListener("click", function (e) {
    var go = e.target.closest("[data-go]");
    if (go) return galGo(+go.getAttribute("data-go"));
    var th = e.target.closest("[data-img]");
    if (th) { evState.img = +th.getAttribute("data-img"); updateGalleryImage(); }
  });
  // vuốt trái/phải trên điện thoại
  var touchX = null;
  evModal.addEventListener("touchstart", function (e) { if (e.target.closest(".gal__main")) touchX = e.touches[0].clientX; }, { passive: true });
  evModal.addEventListener("touchend", function (e) {
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 40) galGo(dx < 0 ? 1 : -1);
  });

  $("#evGrid").addEventListener("click", function (e) {
    var card = e.target.closest("[data-ev]");
    if (!card) return;
    evState = { open: true, i: +card.getAttribute("data-ev"), img: 0 };
    renderGallery(false);
    openModal(evModal);
  });
  $("#filters").addEventListener("click", function (e) {
    var b = e.target.closest("[data-filter]");
    if (!b || b.getAttribute("data-filter") === currentFilter) return;
    currentFilter = b.getAttribute("data-filter");
    renderFilters();
    renderEvents("pop");
  });

  /* =================================================================
     KHỞI ĐỘNG
     ================================================================= */
  renderSocial();
  renderAll(false);

  // Tự bật pop-up sự kiện khi mở trang (1 lần mỗi phiên truy cập)
  if (upState() !== "none" && session.get("eec-up-seen") !== "1") {
    setTimeout(function () { openModal(upModal); }, 1200);
  }
})();
