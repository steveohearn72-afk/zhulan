/* ============================================================
   繁简切换 + 阅读进度
   简体为正文原文档；繁体数据内联于 HANT（hant-data.js），按段落索引替换。
   ============================================================ */
(function () {
  'use strict';
  var HANT = window.HANT || {};
  var STORE = 'zhulan-lang';
  var body = document.body;
  var key = body.getAttribute('data-hantkey') || '';
  var toggle = document.getElementById('langToggle');

  // 保存简体原文，便于切回
  var cache = {};
  function remember(el, val) {
    if (!el.__hans) el.__hans = val;
  }

  function setCopyText() {
    if (toggle) toggle.textContent = isHant() ? '简' : '繁';
  }
  function isHant() { return localStorage.getItem(STORE) === 'hant'; }

  // 正文段落：按正文容器内 <p> 顺序，与繁体段落数组一一对应
  function swapParagraphs(toHant) {
    var data = HANT[key];
    if (!data) return;
    var paras = data.paras || data; // preface / chNN 是数组；兼容
    var wrap = document.querySelector('.prose-wrap');
    if (!wrap || !paras || !paras.length) return;
    var ps = wrap.querySelectorAll('p');
    ps.forEach(function (p, i) {
      if (typeof paras[i] !== 'string') return;
      if (toHant) { remember(p, p.textContent); p.textContent = paras[i]; }
      else if (p.__hans != null) { p.textContent = p.__hans; }
    });
  }

  // 章节标题
  function swapTitle(toHant) {
    document.querySelectorAll('[data-hant-title]').forEach(function (el) {
      var k = el.getAttribute('data-hant-title');
      var d = HANT[k];
      if (!d || !d.title) return;
      if (toHant) { remember(el, el.textContent); el.textContent = d.title; }
      else if (el.__hans != null) { el.textContent = el.__hans; }
    });
    // 上一回/下一回按钮上的回目名
    document.querySelectorAll('[data-hant-chap]').forEach(function (el) {
      var n = parseInt(el.getAttribute('data-hant-chap'), 10);
      var d = HANT['ch' + (n < 10 ? '0' : '') + n];
      if (!d || !d.title) return;
      if (toHant) { remember(el, el.textContent); el.textContent = d.title; }
      else if (el.__hans != null) { el.textContent = el.__hans; }
    });
  }

  // UI 文案（带 data-hs 的节点，繁体文本取 HANT.ui 映射）
  function swapUI(toHant) {
    var ui = HANT.ui || {};
    document.querySelectorAll('[data-hs]').forEach(function (el) {
      var t = el.getAttribute('data-hs');
      var hantText = ui[t];
      if (!hantText) return;
      if (toHant) { remember(el, el.textContent); el.textContent = hantText; }
      else if (el.__hans != null) { el.textContent = el.__hans; }
    });
  }

  // 首页目录：卷名 / 回目名繁体化（用 data-book-* 属性承载索引）
  function swapCatalog(toHant) {
    var bookNav = (window.BOOK && window.BOOK.nav) || [];
    if (!bookNav.length) return;
    document.querySelectorAll('[data-vol]').forEach(function (el) {
      var vi = +el.getAttribute('data-vol');
      var hantName = bookNav[vi] && bookNav[vi].name_hant;
      if (!hantName) return;
      if (toHant) { remember(el, el.textContent); el.textContent = hantName; }
      else if (el.__hans != null) el.textContent = el.__hans;
    });
    document.querySelectorAll('[data-chap]').forEach(function (el) {
      var parts = el.getAttribute('data-chap').split('-');
      var v = bookNav[+parts[0]];
      var c = v && v.chapters[+parts[1]];
      if (!c) return;
      if (toHant) { remember(el, el.textContent); el.textContent = c.title_hant; }
      else if (el.__hans != null) el.textContent = el.__hans;
    });
  }

  // 术语页标题（h3 简体词 -> 繁体词）
  function swapGlossary(toHant) {
    if (key !== 'glossary') return;
    var gl = HANT.glossary || {};
    document.querySelectorAll('.page-content h3').forEach(function (el) {
      var hansTerm = el.textContent.trim();
      var hantTerm = gl[hansTerm];
      if (!hantTerm) return;
      if (toHant) { remember(el, el.textContent); el.textContent = hantTerm; }
      else if (el.__hans != null) el.textContent = el.__hans;
    });
  }

  function apply(toHant) {
    body.classList.toggle('is-hant', toHant);
    swapParagraphs(toHant);
    swapTitle(toHant);
    swapUI(toHant);
    swapCatalog(toHant);
    swapGlossary(toHant);
    setCopyText();
  }

  function toggleLang() {
    var next = !isHant();
    localStorage.setItem(STORE, next ? 'hant' : 'hans');
    apply(next);
  }
  if (toggle) toggle.addEventListener('click', toggleLang);

  // 阅读进度（正文页随滚动更新）
  var prog = document.getElementById('readProgress');
  if (prog && key.indexOf('ch') === 0 && key !== 'chapter') {
    var wrapEl = document.querySelector('.prose-wrap');
    window.addEventListener('scroll', function () {
      if (!wrapEl) return;
      var r = wrapEl.getBoundingClientRect();
      var total = r.height - window.innerHeight;
      var done = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      var base = (parseInt(key.slice(2), 10) - 1) / 22;
      prog.style.width = ((base + done / 22) * 100).toFixed(1) + '%';
    }, { passive: true });
  }

  // 启动时应用语言
  apply(isHant());
})();
