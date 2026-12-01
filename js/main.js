/* ==========================================================================
   SANTOSH JAIN — main.js
   Content is rendered from js/config.js and js/portfolio-data.js.
   Scroll choreography uses GSAP + ScrollTrigger (+ Lenis smooth scroll).
   If those libraries are unavailable, or the visitor prefers reduced motion,
   the page falls back to a complete static layout.
   ========================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var IMGS = window.PORTFOLIO_IMAGES || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  var ANIM = hasGSAP && !reduce;
  if (ANIM) root.classList.add("anim");
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var isMobile = function () { return window.innerWidth <= 760; };

  /* ------------------------------------------------------------------
     DATA
     ------------------------------------------------------------------ */
  var CATS = (SITE.categories || []).map(function (c, i) {
    var items = (IMGS[c.key] || []).map(function (row, j) {
      var file = row[0], base = file.replace(/\.[^.]+$/, ""), orig = "assets/images/" + c.key + "/" + file;
      var useOrig = row[3] === true;
      return {
        cat: c.key, file: file, w: row[1], h: row[2], ar: row[1] / row[2], orig: orig,
        lg: useOrig ? orig : "assets/web/lg/" + c.key + "/" + base + ".jpg",
        sm: useOrig ? orig : "assets/web/sm/" + c.key + "/" + base + ".jpg",
        name: c.short + " — " + pad(j + 1)
      };
    });
    var cover = null;
    if (c.cover) items.forEach(function (it) { if (it.file === c.cover) cover = it; });
    if (!cover && items.length) cover = items[0];
    return { key: c.key, title: c.title, short: c.short, text: c.text, items: items, cover: cover, n: i + 1,
      isVideo: c.key === "walkthroughs" };
  });
  var VIDS = SITE.walkthroughs || [];
  var ytThumb = function (id, q) { return "https://img.youtube.com/vi/" + encodeURIComponent(id) + "/" + (q || "maxresdefault") + ".jpg"; };
  var ytUrl = function (id) { return "https://www.youtube.com/watch?v=" + encodeURIComponent(id); };
  var countOf = function (c) { return c.isVideo ? VIDS.length : c.items.length; };
  var unitOf = function (c) { var n = countOf(c); return c.isVideo ? (n === 1 ? "video" : "videos") : (n === 1 ? "image" : "images"); };

  /* ------------------------------------------------------------------
     CONFIG-DRIVEN CONTENT (contact, resume, social)
     ------------------------------------------------------------------ */
  var C = SITE.contact || {};
  $$("[data-email]").forEach(function (a) { a.textContent = C.email; a.href = "mailto:" + C.email; });
  $$("[data-email-link]").forEach(function (a) { a.href = "mailto:" + C.email; });
  $$("[data-phone]").forEach(function (a) { a.textContent = C.phoneDisplay || C.phone; a.href = "tel:" + C.phone; });
  $$("[data-location]").forEach(function (p) { p.textContent = C.location; });
  $$("[data-resume]").forEach(function (a) { a.href = SITE.resume; });
  $$("[data-youtube]").forEach(function (a) { a.href = (SITE.social || {}).youtube; });
  var yearEl = $("#year"); if (yearEl) yearEl.textContent = new Date().getFullYear();

  var ICONS = {
    instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.1 1.4C1.3 2.6.9 3.3.6 4.1.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.2.6 2.9.3.8.7 1.5 1.4 2.1.7.7 1.3 1.1 2.1 1.4.8.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.2-.3 2.9-.6.8-.3 1.5-.7 2.1-1.4.7-.7 1.1-1.3 1.4-2.1.3-.8.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.2-.6-2.9-.3-.8-.7-1.5-1.4-2.1-.7-.7-1.3-1.1-2.1-1.4-.8-.3-1.6-.5-2.9-.6C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z",
    facebook: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07",
    youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z",
    linkedin: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
  };
  var LABELS = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", linkedin: "LinkedIn" };
  var socialHTML = ["instagram", "facebook", "youtube", "linkedin"].map(function (k) {
    var url = (SITE.social || {})[k], svg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[k] + '"/></svg>';
    return url
      ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + LABELS[k] + '" title="' + LABELS[k] + '">' + svg + "</a>"
      : '<span class="off" role="img" aria-label="' + LABELS[k] + ' (link not yet added)" title="' + LABELS[k] + ' — link not yet added">' + svg + "</span>";
  }).join("");
  $$("[data-social]").forEach(function (el) { el.innerHTML = socialHTML; });

  /* ------------------------------------------------------------------
     LOGOTYPE — split into letters and fit to the viewport width
     ------------------------------------------------------------------ */
  function buildLogos() {
    $$("[data-fit]").forEach(function (row) {
      var two = isMobile() && row.closest("#heroLogo");
      var words = ["SANTOSH", "JAIN"];
      var html = function (w) { return w.split("").map(function (ch) { return '<span class="ch">' + ch + "</span>"; }).join(""); };
      row.innerHTML = two
        ? '<span class="lt-sub">' + html(words[0]) + '</span><span class="lt-sub">' + html(words[1]) + "</span>"
        : html(words[0]) + '<span class="ch">&nbsp;</span>' + html(words[1]);
      $$(".lt-sub", row).forEach(function (s) { s.style.display = "block"; });
      row.style.overflow = "hidden";
      row.style.fontSize = "100px";
      var measure = two ? $(".lt-sub", row) : row;
      measure.style.display = "inline-block";
      var w = measure.getBoundingClientRect().width;
      measure.style.display = two ? "block" : "";
      var target = document.documentElement.clientWidth * (two ? 1.0 : 1.004);
      row.style.fontSize = (100 * target / w) + "px";
    });
  }
  buildLogos();

  /* ------------------------------------------------------------------
     WORD FIELD (approach section)
     ------------------------------------------------------------------ */
  (function buildField() {
    var plane = $("#fieldPlane"); if (!plane) return;
    var words = ["Interior", "Exterior", "Landscape", "Light", "Material", "Form", "Space", "Detail", "Render", "Walkthrough", "Product", "Plan", "Scale", "Texture", "Vision", "Industrial"];
    var rows = "";
    for (var r = 0; r < 16; r++) {
      var row = "";
      for (var k = 0; k < 14; k++) {
        var w = words[(r * 5 + k * 3) % words.length];
        var hi = ((r * 7 + k * 11) % 9 === 0) ? ' class="hi"' : "";
        row += "<span" + hi + ">" + w + "</span>";
      }
      rows += '<div class="field-row">' + row + "</div>";
    }
    plane.innerHTML = rows;
  })();

  /* ------------------------------------------------------------------
     DISCIPLINE CAROUSEL (work section)
     ------------------------------------------------------------------ */
  var disc = { words: $("#discWords"), media: $("#discMedia"), text: $("#discText"), i: -1 };
  (function buildDisc() {
    if (!disc.words) return;
    disc.words.innerHTML = CATS.map(function (c, i) {
      return '<button type="button" class="disc-word" data-i="' + i + '">' + esc(c.short) + "</button>";
    }).join("");
    disc.media.innerHTML = CATS.map(function (c, i) {
      var inner = c.isVideo
        ? (VIDS[0] ? '<img src="' + ytThumb(VIDS[0].id, "hqdefault") + '" alt="" loading="lazy">' : "")
        : (c.cover ? '<img src="' + c.cover.sm + '" alt="' + esc(c.title) + '" loading="lazy">' : "");
      return '<figure data-i="' + i + '" style="z-index:' + (i + 1) + '">' + inner + "</figure>";
    }).join("");
    $("#discTotal").textContent = pad(CATS.length);
  })();
  function setDisc(i) {
    if (i === disc.i || !CATS[i]) return;
    disc.i = i;
    var c = CATS[i];
    $$(".disc-word", disc.words).forEach(function (b, j) { b.classList.toggle("on", j === i); });
    $$("figure", disc.media).forEach(function (f, j) { f.classList.toggle("on", j <= i); });
    $("#discName").textContent = c.short;
    $("#discNum").textContent = pad(i + 1);
    $("#discOpen").textContent = c.isVideo ? "Watch walkthroughs — " + countOf(c) + " " + unitOf(c) : "Open archive — " + countOf(c) + " " + unitOf(c);
    if (window.gsap && ANIM) {
      gsap.to(disc.text, { opacity: 0, y: -8, duration: .2, onComplete: function () {
        disc.text.textContent = c.text; gsap.fromTo(disc.text, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" });
      } });
    } else disc.text.textContent = c.text;
  }
  setDisc(0);
  function openCategory(c) {
    if (!c) return;
    if (c.isVideo) { scrollToEl($("#walkthroughs")); return; }
    openArchive(c.key);
  }
  if (disc.words) {
    disc.words.addEventListener("click", function (e) {
      var b = e.target.closest(".disc-word"); if (b) openCategory(CATS[+b.dataset.i]);
    });
    disc.media.addEventListener("click", function () { openCategory(CATS[disc.i]); });
    $("#discOpen").addEventListener("click", function () { openCategory(CATS[disc.i]); });
  }

  /* ------------------------------------------------------------------
     ARCHIVE INDEX LIST (+ hover preview)
     ------------------------------------------------------------------ */
  (function buildIndex() {
    var list = $("#indexList"); if (!list) return;
    list.innerHTML = CATS.map(function (c) {
      var inner = '<span class="ix-n">' + pad(c.n) + '</span><span class="ix-t">' + esc(c.title) + '</span><span class="ix-c">' +
        countOf(c) + " " + unitOf(c) + '</span><span class="ix-p" aria-hidden="true"></span>';
      return '<li class="ix rv" data-key="' + c.key + '">' + (c.isVideo
        ? '<a href="#walkthroughs">' + inner + "</a>"
        : '<a href="#archive/' + c.key + '" data-open="' + c.key + '">' + inner + "</a>") + "</li>";
    }).join("");
    list.addEventListener("click", function (e) {
      var a = e.target.closest("[data-open]"); if (!a) return;
      e.preventDefault(); openArchive(a.dataset.open);
    });
    // floating preview
    var pv = document.createElement("div"); pv.className = "ix-preview"; pv.innerHTML = "<img alt=''>";
    document.body.appendChild(pv);
    var pvImg = $("img", pv), px = 0, py = 0, cx = 0, cy = 0, raf = null;
    function loop() { cx += (px - cx) * .16; cy += (py - cy) * .16; pv.style.left = cx + "px"; pv.style.top = cy + "px"; raf = requestAnimationFrame(loop); }
    $$(".ix", list).forEach(function (li) {
      li.addEventListener("mouseenter", function (e) {
        var c = CATS.filter(function (x) { return x.key === li.dataset.key; })[0];
        var src = c.isVideo ? (VIDS[0] ? ytThumb(VIDS[0].id, "hqdefault") : "") : (c.cover ? c.cover.sm : "");
        if (!src) return;
        pvImg.src = src; px = cx = e.clientX; py = cy = e.clientY; pv.classList.add("on");
        if (!raf) loop();
      });
      li.addEventListener("mouseleave", function () { pv.classList.remove("on"); cancelAnimationFrame(raf); raf = null; });
    });
    list.addEventListener("mousemove", function (e) { px = e.clientX; py = e.clientY; });
  })();

  /* ------------------------------------------------------------------
     WALKTHROUGHS (YouTube links — open in a new tab)
     ------------------------------------------------------------------ */
  var PLAY = '<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z"/></svg>';
  (function buildWalks() {
    var list = $("#walkList"); if (!list) return;
    list.innerHTML = VIDS.map(function (v, i) {
      return '<a class="wk rv" href="' + ytUrl(v.id) + '" target="_blank" rel="noopener noreferrer" aria-label="Watch ' + esc(v.title) + ' on YouTube (opens in a new tab)">' +
        '<span class="wk-n">' + pad(i + 1) + "</span>" +
        '<span class="wk-t"><h3>' + esc(v.title) + "</h3><span>" + esc(v.place || "") + "</span><em class=\"u-link\">Watch on YouTube ↗</em></span>" +
        '<span class="wk-th"><img src="' + ytThumb(v.id) + '" data-fallback="' + ytThumb(v.id, "hqdefault") + '" alt="' + esc(v.title) + ' — video thumbnail" loading="lazy" width="1280" height="720">' +
        '<span class="play">' + PLAY + "</span></span></a>";
    }).join("");
    $$("img[data-fallback]", list).forEach(function (img) {
      var swap = function () { if (img.dataset.fallback && img.src !== img.dataset.fallback) { img.src = img.dataset.fallback; img.dataset.fallback = ""; } };
      img.addEventListener("error", swap);
      // YouTube serves a 120x90 grey placeholder when maxres is missing
      img.addEventListener("load", function () { if (img.naturalWidth === 120) swap(); });
    });
  })();

  /* ------------------------------------------------------------------
     ARCHIVE OVERLAY
     ------------------------------------------------------------------ */
  var arch = { el: $("#archiveView"), grid: $("#archGrid"), scroll: $("#archScroll"), key: null, pushed: false, io: null, lastFocus: null };
  function rowPattern() { var w = window.innerWidth; return w <= 760 ? [1, 2] : w <= 1100 ? [1, 2, 2] : [1, 2, 3, 2, 3]; }
  function renderArchive(c) {
    $("#archMeta").textContent = pad(c.n) + " — " + countOf(c) + " " + unitOf(c);
    $("#archTitle").textContent = c.title;
    $("#archText").textContent = c.text;
    $$("#archTabs button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.key === c.key ? "true" : "false"); });
    var pat = rowPattern(), html = "", i = 0, p = 0, items = c.items;
    while (i < items.length) {
      var n = pat[p % pat.length]; p++;
      if (n === 1 && items[i].ar < 1.3 && items[i + 1]) n = 2;          // never a lone portrait at full width
      n = Math.min(n, items.length - i);
      var row = items.slice(i, i + n), sum = row.reduce(function (s, it) { return s + it.ar; }, 0);
      html += '<div class="arch-row"' + (n === 1 ? ' style="max-width:calc(86vh * ' + row[0].ar.toFixed(3) + ')"' : "") + ">";
      row.forEach(function (it, k) {
        var share = Math.max(25, Math.round(100 * it.ar / sum));
        html += '<button type="button" class="arch-item pre" data-idx="' + (i + k) + '" style="flex:' + it.ar.toFixed(3) + ' 1 0" aria-label="View ' + esc(it.name) + ' full screen">' +
          '<span class="im" style="display:block;aspect-ratio:' + it.w + "/" + it.h + '"><img class="loading" src="' + it.sm + '" srcset="' + it.sm + " 960w, " + it.lg + ' 2200w" sizes="' + share + 'vw" alt="' + esc(c.title + " — image " + (i + k + 1)) + '" loading="lazy" decoding="async" width="' + it.w + '" height="' + it.h + '"></span>' +
          '<span class="cap"><span>' + esc(it.name) + "</span><span>" + it.w + " × " + it.h + "</span></span></button>";
      });
      html += "</div>";
      i += n;
    }
    arch.grid.innerHTML = html;
    $$("img", arch.grid).forEach(function (img) {
      var done = function () { img.classList.remove("loading"); };
      if (img.complete) done(); else { img.addEventListener("load", done); img.addEventListener("error", done); }
    });
    // reveal on scroll inside the overlay
    if (arch.io) arch.io.disconnect();
    if ("IntersectionObserver" in window && !reduce) {
      arch.io = new IntersectionObserver(function (ents) {
        ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("pre"); arch.io.unobserve(e.target); } });
      }, { root: arch.scroll, rootMargin: "0px 0px -6% 0px" });
      $$(".arch-item", arch.grid).forEach(function (el) { arch.io.observe(el); });
    } else $$(".arch-item", arch.grid).forEach(function (el) { el.classList.remove("pre"); });
    // next category
    var imgCats = CATS.filter(function (x) { return !x.isVideo; });
    var nx = imgCats[(imgCats.indexOf(c) + 1) % imgCats.length];
    $("#archNext").innerHTML = '<button type="button" data-key="' + nx.key + '"><small>Next — ' + pad(nx.n) + "</small><span>" + esc(nx.title) + " →</span></button>";
    arch.scroll.scrollTop = 0;
  }
  (function buildTabs() {
    var tabs = $("#archTabs"); if (!tabs) return;
    tabs.innerHTML = CATS.filter(function (c) { return !c.isVideo; }).map(function (c) {
      return '<button type="button" role="tab" data-key="' + c.key + '">' + esc(c.short) + "<sup>" + countOf(c) + "</sup></button>";
    }).join("") + '<button type="button" data-walk="1">Walkthroughs<sup>' + VIDS.length + "</sup></button>";
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.walk) { closeArchive(); setTimeout(function () { scrollToEl($("#walkthroughs")); }, 50); return; }
      openArchive(b.dataset.key, true);
    });
    $("#archNext").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) openArchive(b.dataset.key, true); });
    arch.grid.addEventListener("click", function (e) {
      var b = e.target.closest(".arch-item"); if (!b) return;
      var c = CATS.filter(function (x) { return x.key === arch.key; })[0];
      openLightbox(c.items, +b.dataset.idx, b);
    });
    $("#archClose").addEventListener("click", function () { closeArchive(); });
  })();
  function openArchive(key, replace) {
    var c = CATS.filter(function (x) { return x.key === key && !x.isVideo; })[0]; if (!c) return;
    var wasOpen = !arch.el.hidden;
    if (arch.key !== key) { arch.key = key; renderArchive(c); }
    if (!wasOpen) {
      arch.scroll.scrollTop = 0;
      arch.lastFocus = document.activeElement;
      arch.el.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { arch.el.classList.add("open"); }); });
      lockScroll(true);
      setTimeout(function () { $("#archClose").focus({ preventScroll: true }); }, 60);
    }
    var hash = "#archive/" + key;
    if (location.hash !== hash) {
      if (wasOpen || replace) history.replaceState({ arch: key }, "", hash);
      else { history.pushState({ arch: key }, "", hash); arch.pushed = true; }
    }
  }
  function closeArchive(fromPop) {
    if (arch.el.hidden) return;
    arch.el.classList.remove("open");
    setTimeout(function () { arch.el.hidden = true; }, reduce ? 0 : 900);
    lockScroll(false);
    if (!fromPop) {
      if (arch.pushed) { arch.pushed = false; history.back(); }
      else history.replaceState(null, "", "#archive");
    }
    if (arch.lastFocus && arch.lastFocus.focus) arch.lastFocus.focus({ preventScroll: true });
  }
  function routeFromHash() {
    var m = location.hash.match(/^#archive\/([\w-]+)/);
    if (m) openArchive(m[1], true);
    else closeArchive(true);
  }
  window.addEventListener("popstate", function () { arch.pushed = false; routeFromHash(); });

  /* ------------------------------------------------------------------
     LIGHTBOX — previous / next / close, keyboard + swipe
     ------------------------------------------------------------------ */
  var lb = { el: $("#lb"), img: $("#lbImg"), items: [], i: 0, from: null };
  function showLB(i) {
    var n = lb.items.length; if (!n) return;
    lb.i = (i + n) % n;
    var it = lb.items[lb.i];
    lb.img.classList.add("swap");
    var pre = new Image();
    pre.onload = pre.onerror = function () {
      if (lb.items[lb.i] !== it) return;
      lb.img.src = it.lg; lb.img.alt = it.name;
      requestAnimationFrame(function () { lb.img.classList.remove("swap"); });
    };
    pre.src = it.lg;
    $("#lbTitle").textContent = it.name;
    $("#lbCount").textContent = pad(lb.i + 1) + " / " + pad(n);
    $("#lbOrig").href = it.orig;
    [1, -1].forEach(function (d) { var x = lb.items[(lb.i + d + n) % n]; if (x) (new Image()).src = x.lg; });
  }
  function openLightbox(items, i, from) {
    lb.items = items; lb.from = from || null;
    lb.el.hidden = false;
    requestAnimationFrame(function () { lb.el.classList.add("open"); });
    showLB(i);
    lockScroll(true);
    $("#lbClose").focus({ preventScroll: true });
  }
  function closeLightbox() {
    lb.el.classList.remove("open");
    setTimeout(function () { lb.el.hidden = true; lb.img.removeAttribute("src"); }, reduce ? 0 : 450);
    lockScroll(false);
    if (lb.from) lb.from.focus({ preventScroll: true });
  }
  $("#lbPrev").addEventListener("click", function () { showLB(lb.i - 1); });
  $("#lbNext").addEventListener("click", function () { showLB(lb.i + 1); });
  $("#lbClose").addEventListener("click", closeLightbox);
  $(".lb-fig").addEventListener("click", function (e) { if (e.target === e.currentTarget) closeLightbox(); });
  (function swipe() {
    var x0 = null, y0 = 0;
    lb.el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    lb.el.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showLB(lb.i + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  })();

  document.addEventListener("keydown", function (e) {
    if (!lb.el.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showLB(lb.i - 1);
      else if (e.key === "ArrowRight") showLB(lb.i + 1);
      else if (e.key === "Tab") trapFocus(e, lb.el);
      return;
    }
    if (!arch.el.hidden) {
      if (e.key === "Escape") closeArchive();
      else if (e.key === "Tab") trapFocus(e, arch.el);
      return;
    }
    if (menu.el.classList.contains("open") && e.key === "Escape") toggleMenu(false);
  });
  function trapFocus(e, box) {
    var f = $$("button, a[href]", box).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------------
     MENU, INVERT, CURSOR
     ------------------------------------------------------------------ */
  var menu = { el: $("#menu"), btn: $("#menuBtn") };
  function toggleMenu(open) {
    open = open === undefined ? !menu.el.classList.contains("open") : open;
    menu.el.classList.toggle("open", open);
    root.classList.toggle("menu-open", open);
    menu.el.setAttribute("aria-hidden", open ? "false" : "true");
    menu.btn.setAttribute("aria-expanded", open ? "true" : "false");
    menu.btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    lockScroll(open);
  }
  menu.btn.addEventListener("click", function () { toggleMenu(); });

  var inv = $("#invertBtn");
  try { if (localStorage.getItem("sj-invert") === "1") { root.classList.add("inverted"); inv.setAttribute("aria-pressed", "true"); } } catch (e) {}
  inv.addEventListener("click", function () {
    var on = root.classList.toggle("inverted");
    inv.setAttribute("aria-pressed", on ? "true" : "false");
    try { localStorage.setItem("sj-invert", on ? "1" : "0"); } catch (e) {}
  });

  (function cursor() {
    var cur = $("#cursor");
    if (!cur || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    var x = -100, y = -100, cx = -100, cy = -100;
    window.addEventListener("mousemove", function (e) { x = e.clientX; y = e.clientY; cur.classList.add("on"); }, { passive: true });
    document.addEventListener("mouseleave", function () { cur.classList.remove("on"); });
    document.addEventListener("mouseover", function (e) {
      cur.classList.toggle("big", !!e.target.closest("a, button, summary, .disc-media"));
    });
    (function tick() { cx += (x - cx) * (reduce ? 1 : .25); cy += (y - cy) * (reduce ? 1 : .25); cur.style.transform = "translate3d(" + cx + "px," + cy + "px,0)"; requestAnimationFrame(tick); })();
  })();

  /* ------------------------------------------------------------------
     SMOOTH SCROLL (Lenis) + anchor links
     ------------------------------------------------------------------ */
  var lenis = null;
  if (ANIM && window.Lenis) {
    try {
      lenis = new window.Lenis({ lerp: .1, smoothWheel: true, wheelMultiplier: .95 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    } catch (e) { lenis = null; }
  }
  var locks = 0, autoScrolling = false, autoT;
  function lockScroll(on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    var locked = locks > 0;
    document.body.style.overflow = locked ? "hidden" : "";
    if (lenis) { if (locked) lenis.stop(); else lenis.start(); }
  }
  function scrollToEl(el) {
    if (!el) return;
    autoScrolling = true; clearTimeout(autoT);
    autoT = setTimeout(function () { autoScrolling = false; }, 2600);
    if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6, onComplete: function () { setTimeout(function () { autoScrolling = false; }, 150); } });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute("data-open")) return;
    var id = a.getAttribute("href");
    if (id.length < 2 || id.indexOf("/") > -1) return;
    var el = document.getElementById(id.slice(1)); if (!el) return;
    e.preventDefault();
    if (menu.el.classList.contains("open")) toggleMenu(false);
    scrollToEl(el);
    history.replaceState(null, "", id === "#top" ? location.pathname + location.search : id);
  });

  /* ------------------------------------------------------------------
     NAV — slides up under the logotype, then sticks; progress + active
     ------------------------------------------------------------------ */
  var nav = $("#nav"), heroLogo = $("#heroLogo"), navStart = 0, progress = $("#navProgress"), clLogo = ANIM ? $(".cl-logo") : null;
  function measureNav() { navStart = heroLogo.getBoundingClientRect().bottom + window.scrollY; }
  var NAVMAP = { vision: "#vision", approach: "#vision", work: "#work", archive: "#work", walkthroughs: "#walkthroughs",
    profile: "#profile", experience: "#experience", worldwide: "#experience", plusT: "#contact", contact: "#contact", closing: "#contact" };
  var navLinks = $$(".nav-links a");
  function navTick() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    var ny = Math.max(0, navStart - y);
    // at the very end the closing logotype rises to the top — the nav tucks in beneath it, as in the hero
    if (clLogo) { var lr = clLogo.getBoundingClientRect(); if (lr.top < lr.height * .6 && lr.bottom > 0) ny = Math.max(ny, Math.min(lr.bottom, lr.height * 1.2)); }
    nav.style.setProperty("--nav-y", ny + "px");
    progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    // active section = the one crossing the middle of the viewport
    var mid = window.innerHeight * .5, act = null;
    for (var k in NAVMAP) {
      var s = document.getElementById(k); if (!s) continue;
      var r = s.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) { act = NAVMAP[k]; break; }
    }
    navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === act); });
  }
  measureNav();
  if (ANIM) gsap.ticker.add(navTick);
  else { window.addEventListener("scroll", navTick, { passive: true }); navTick(); }

  /* ------------------------------------------------------------------
     DETAILS (experience) — smooth open
     ------------------------------------------------------------------ */
  $$(".exp-row").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open && !reduce && d.animate) {
        var ul = $("ul", d);
        ul.animate([{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.16,1,.3,1)" });
      }
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ------------------------------------------------------------------
     RESIZE
     ------------------------------------------------------------------ */
  var lastW = window.innerWidth, rT;
  window.addEventListener("resize", function () {
    clearTimeout(rT);
    rT = setTimeout(function () {
      var wChanged = window.innerWidth !== lastW; lastW = window.innerWidth;
      if (wChanged) {
        buildLogos();
        if (!arch.el.hidden && arch.key) { var c = CATS.filter(function (x) { return x.key === arch.key; })[0]; renderArchive(c); }
      }
      if (window.ScrollTrigger) ScrollTrigger.refresh();
      measureNav();
    }, 200);
  });

  /* deep link to an archive on load (e.g. index.html#archive/exterior) */
  routeFromHash();

  if (!ANIM) return;

  /* ==================================================================
     SCROLL CHOREOGRAPHY (GSAP + ScrollTrigger)
     ================================================================== */
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  var E = "expo.out";

  /* 01 HERO — intro */
  (function hero() {
    var chars = $$("#heroLogo .ch");
    var tl = gsap.timeline({ delay: .15 });
    tl.from(chars, { yPercent: 105, duration: 1.4, ease: E, stagger: .045 })
      .from(".hero-statement .ln>span", { yPercent: 110, duration: 1.2, ease: E, stagger: .08 }, .5)
      .from(".hero-small", { opacity: 0, y: 14, duration: 1, ease: E }, .7)
      .from(".hero-diag line", { attr: { x2: 0, y2: 8 }, duration: 2, ease: "power3.inOut" }, .3)
      .from(".hero-scroll i", { scaleY: 0, duration: 1.4, ease: "power3.inOut" }, .9)
      .from(".hero-foot span, .hero-scroll", { opacity: 0, duration: 1 }, 1)
      .from(nav, { opacity: 0, duration: 1 }, .6);
    // letters drift apart slightly as the page scrolls away
    gsap.to("#heroLogo .lt-row", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-body", { y: -60, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  })();

  /* 02 VISION — light stack → black bands → dark stack */
  (function vision() {
    var key = $(".st-key"), stackA = $(".st-a");
    var tl = gsap.timeline({
      scrollTrigger: { trigger: "#vision", start: "top top", end: function () { return "+=" + window.innerHeight * 2.6; }, pin: ".st-pin", scrub: 1, invalidateOnRefresh: true }
    });
    // offset that moves the key word ("Visible") to the vertical centre
    var toCenter = function () {
      var r = key.getBoundingClientRect(), a = stackA.getBoundingClientRect();
      var keyMid = (r.top - a.top) + r.height / 2;            // relative to stack
      var stackTop = window.innerHeight - parseFloat(getComputedStyle(stackA).bottom) - a.height;
      return window.innerHeight / 2 - (stackTop + keyMid);
    };
    tl.fromTo(".st-a .w>span", { yPercent: 110 }, { yPercent: 0, stagger: .12, duration: .6, ease: "power3.out" })
      .to({}, { duration: .35 })
      .to(".st-a", { y: toCenter, duration: .8, ease: "power2.inOut" })
      .fromTo(".st-band-top, .st-band-bot", { scaleY: 0 }, { scaleY: function () { return Math.max(0, (window.innerHeight * .5 - key.getBoundingClientRect().height * .85) / (window.innerHeight * .505)); }, duration: .8, ease: "power2.inOut" }, "<")
      .fromTo(".st-a .w:not(.st-key)", { opacity: 1 }, { opacity: 0, duration: .4 }, "<")
      .to({}, { duration: .3 })
      .to(".st-band-top, .st-band-bot", { scaleY: 1, duration: .5, ease: "power3.in" })
      .fromTo(".st-b .w>span", { yPercent: 110 }, { yPercent: 0, stagger: .14, duration: .7, ease: "power3.out" })
      .fromTo(".st-b .w2>span, .st-b .w3>span", { opacity: .3 }, { opacity: 1, duration: .8, stagger: .2 }, "<.2")
      .to({}, { duration: .4 });
  })();

  /* 03 APPROACH — word field → grid → image reveal → three definitions */
  (function approach() {
    var plane = $("#fieldPlane"), num = $("#apNum");
    gsap.set(plane, { rotationX: 54, rotationZ: -26 });
    gsap.set(".ap-slide h2", { yPercent: 30 });
    var tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: { trigger: "#approach", start: "top top", end: function () { return "+=" + window.innerHeight * (isMobile() ? 6 : 7.5); }, pin: ".ap-pin", scrub: 1, invalidateOnRefresh: true,
        onUpdate: function (st) { var p = st.progress; num.textContent = p < .7 ? "01" : p < .84 ? "02" : "03"; } }
    });
    tl.addLabel("field")
      .fromTo(plane, { rotationZ: -26, x: 0, y: 0 }, { rotationZ: -58, rotationX: 60, x: "-8vmax", y: "6vmax", duration: 3, ease: "none" })
      .to(".field-row", { opacity: 0, duration: 1.2, stagger: { each: .04, from: "random" } }, 1.8)
      .to(plane, { rotationX: 0, rotationZ: 0, x: 0, y: 0, scale: .55, duration: 1.6 }, 3)
      .to(".ap-grid", { opacity: 1, duration: .8 }, 3.8)
      .to(".field", { opacity: 0, duration: .6 }, 4.2)
      // image grows out of one grid cell
      .fromTo(".ap-frame", { autoAlpha: 0 }, { autoAlpha: 1, duration: .2 }, 4.4)
      .fromTo(".ap-frame", { clipPath: "inset(41% 43% 41% 43%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 2 }, 4.6)
      .fromTo(".ap-img-1", { scale: 1.5 }, { scale: 1, duration: 2.2 }, 4.6)
      .to(".ap-shade", { opacity: .45, duration: .8 }, 6.4)
      .to(".ap-count", { opacity: 1, duration: .5 }, 6.4)
      .to('.ap-slide[data-i="1"]', { opacity: 1, duration: .6 }, 6.6)
      .to('.ap-slide[data-i="1"] h2', { yPercent: 0, duration: .9, ease: "power3.out" }, 6.6)
      .to({}, { duration: .8 })
      // definition 2
      .to('.ap-slide[data-i="1"]', { opacity: 0, duration: .5 }, 8.4)
      .fromTo(".ap-img-2", { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 }, 8.5)
      .fromTo(".ap-img-2", { scale: 1.2 }, { scale: 1, duration: 2 }, 8.5)
      .to('.ap-slide[data-i="2"]', { opacity: 1, duration: .6 }, 9.6)
      .to('.ap-slide[data-i="2"] h2', { yPercent: 0, duration: .9, ease: "power3.out" }, 9.6)
      .to({}, { duration: .8 })
      // definition 3 — light grid
      .to('.ap-slide[data-i="2"]', { opacity: 0, duration: .5 }, 11.4)
      .fromTo(".ap-light", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3 }, 11.5)
      .fromTo(".ap-light-grid", { opacity: 1, scale: 1.08 }, { opacity: .25, scale: 1, duration: 2 }, 11.5)
      .to('.ap-slide[data-i="3"]', { opacity: 1, duration: .6 }, 12.6)
      .to('.ap-slide[data-i="3"] h2', { yPercent: 0, duration: .9, ease: "power3.out" }, 12.6)
      .to({}, { duration: 1 });
  })();

  /* 04 WORK — collage parallax, title, carousel */
  (function work() {
    [[".collage .c1", -8], [".collage .c2", -26], [".collage .c3", -16]].forEach(function (a) {
      gsap.to(a[0], { yPercent: a[1], ease: "none", scrollTrigger: { trigger: ".collage", start: "top bottom", end: "bottom top", scrub: true } });
    });
    gsap.fromTo(".collage figure", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", stagger: .1,
      scrollTrigger: { trigger: ".collage", start: "top 80%" } });
    gsap.from(".work-title .w>span", { yPercent: 105, duration: 1.4, ease: E, stagger: .12, scrollTrigger: { trigger: ".work-title", start: "top 85%" } });

    var n = CATS.length; if (!disc.words || n < 2) return;
    var offs = [];
    var measure = function () { offs = $$(".disc-word", disc.words).map(function (b) { return b.offsetLeft; }); };
    var anchor = function () { return isMobile() ? parseFloat(getComputedStyle(root).getPropertyValue("--g")) || 16 : disc.media.offsetLeft; };
    var place = function (p) {
      var f = p * (n - 1), i0 = Math.min(n - 2, Math.floor(f)), t = f - i0;
      var off = offs[i0] + (offs[i0 + 1] - offs[i0]) * t;
      gsap.set(disc.words, { x: anchor() - off });
      setDisc(Math.round(f));
    };
    measure(); place(0);
    ScrollTrigger.create({
      trigger: "#disc", start: "top top", end: function () { return "+=" + window.innerHeight * .75 * (n - 1); },
      pin: ".disc-pin", scrub: true, invalidateOnRefresh: true,
      snap: { snapTo: function (v) { return autoScrolling ? v : Math.round(v * (n - 1)) / (n - 1); }, duration: { min: .25, max: .7 }, delay: .08, ease: "power2.inOut" },
      onRefresh: function (st) { measure(); place(st.progress); },
      onUpdate: function (st) { place(st.progress); }
    });
    gsap.fromTo(".disc-media", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: "#disc", start: "top 70%" } });
  })();

  /* Generic fade-up reveals */
  $$(".index-head > *, .walk-note, .profile-top .label, .profile-body > *, .signature .label, .sig-row, .exp-head > *, .exp-row, .world-projects li, .world-note, .cc, .walk-channel").forEach(function (el) { el.classList.add("rv"); });
  ScrollTrigger.batch(".rv", {
    start: "top 90%", once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: E, stagger: .08 }); }
  });

  /* Headline word reveals */
  [".walk-head .w>span"].forEach(function (s) {
    gsap.from(s, { yPercent: 105, duration: 1.4, ease: E, stagger: .1, scrollTrigger: { trigger: $(s), start: "top 88%" } });
  });
  (function splitWords() {
    $$(".split-lines").forEach(function (p) {
      p.innerHTML = p.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w" style="display:inline-block"><span>' + esc(w) + "</span></span>"; }).join(" ");
      gsap.from($$(".w>span", p), { yPercent: 110, duration: 1.2, ease: E, stagger: .025, scrollTrigger: { trigger: p, start: "top 85%" } });
    });
  })();
  gsap.from(".py-num", { xPercent: -12, ease: "none", scrollTrigger: { trigger: ".profile-years", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".py-word", { opacity: 0, y: 30, duration: 1, ease: E, scrollTrigger: { trigger: ".profile-years", start: "top 70%" } });
  gsap.fromTo(".wk-th", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", stagger: .1, scrollTrigger: { trigger: "#walkList", start: "top 80%" } });

  /* 09 WORLDWIDE */
  (function world() {
    var st = { trigger: "#worldwide", start: "top 75%", end: "center center", scrub: 1 };
    gsap.from(".world-a", { x: function () { return window.innerWidth * (isMobile() ? .1 : .22); }, ease: "none", scrollTrigger: st });
    gsap.from(".world-b", { x: function () { return -window.innerWidth * (isMobile() ? .1 : .22); }, ease: "none", scrollTrigger: st });
    gsap.from(".world-map .links line", { strokeDashoffset: 400, duration: 1.6, ease: "power2.inOut", stagger: .2, scrollTrigger: { trigger: ".world-map", start: "top 70%" } });
    gsap.from(".world-map .orbits ellipse", { scale: .6, opacity: 0, transformOrigin: "50% 50%", duration: 1.6, ease: E, stagger: .1, scrollTrigger: { trigger: ".world-map", start: "top 75%" } });
    gsap.from(".world-map .nodes circle, .world-map .tags text", { opacity: 0, duration: .8, stagger: .08, delay: .8, scrollTrigger: { trigger: ".world-map", start: "top 70%" } });
  })();

  /* 10 PLUS — mark expands until the page turns light */
  (function plus() {
    var mark = $("#plusMark");
    gsap.timeline({ scrollTrigger: { trigger: "#plusT", start: "top top", end: function () { return "+=" + window.innerHeight * 1.3; }, pin: ".plus-pin", scrub: 1, invalidateOnRefresh: true } })
      .fromTo(mark, { scale: .15, rotation: -90 }, { scale: 1, rotation: 0, duration: .5, ease: "power2.out" })
      .to(mark, { scale: function () { return Math.max(window.innerWidth, window.innerHeight) * 3.2 / (mark.getBoundingClientRect().width / (gsap.getProperty(mark, "scale") || 1)); }, duration: 1, ease: "power3.in" });
  })();
  gsap.from(".talk span", { yPercent: 40, opacity: 0, duration: 1.4, ease: E, scrollTrigger: { trigger: ".contact", start: "top 70%" } });

  /* 12 CLOSING — bands part, logotype splits light/dark, settles at the top */
  (function closing() {
    var logo = $(".cl-logo");
    gsap.timeline({ scrollTrigger: { trigger: "#closing", start: "top top", end: function () { return "+=" + window.innerHeight * 1.6; }, pin: ".cl-pin", scrub: 1, invalidateOnRefresh: true } })
      .fromTo(".cl-logo .ch", { yPercent: 100 }, { yPercent: 0, stagger: .03, duration: .6, ease: "power3.out" })
      .to(".cl-band-a", { yPercent: -100, duration: 1.2, ease: "power2.inOut" }, .5)
      .to(".cl-band-b", { yPercent: 100, duration: 1.2, ease: "power2.inOut" }, .5)
      .to(logo, { y: function () { return -logo.offsetTop - logo.offsetHeight * .03; }, duration: 1, ease: "power3.inOut" }, 1.3)
      .fromTo(".cl-foot", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5 }, 1.9);
  })();

  /* refresh once fonts and images have settled */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { buildLogosAndRefresh(); });
  window.addEventListener("load", function () { ScrollTrigger.refresh(); measureNav(); });
  function buildLogosAndRefresh() {
    // re-fit with the real web font; keep existing letter spans (animated)
    $$("[data-fit]").forEach(function (row) {
      var two = row.querySelector(".lt-sub");
      var m = two || row;
      var prev = m.style.display; m.style.display = "inline-block";
      var fs = parseFloat(row.style.fontSize), w = m.getBoundingClientRect().width;
      m.style.display = prev;
      if (w) row.style.fontSize = (fs * document.documentElement.clientWidth * (two ? 1 : 1.004) / w) + "px";
    });
    measureNav(); ScrollTrigger.refresh();
  }
})();
