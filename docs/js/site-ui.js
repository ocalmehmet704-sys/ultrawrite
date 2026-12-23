// Paylaşılan arayüz davranışları: tema, mobil menü, sekmeler, kopyalama, kategori filtreleri.
(function () {
  var root = document.documentElement;

  // Tema düğmesi
  var tb = document.getElementById('theme');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() {
    var a = root.getAttribute('data-theme');
    return a ? a === 'dark' : !!(mq && mq.matches);
  }
  function paintBtn(emit) {
    var d = isDark();
    if (tb) {
      tb.setAttribute('aria-pressed', String(d));
      tb.setAttribute('aria-label', d ? 'Açık moda geç' : 'Koyu moda geç');
    }
    document.querySelectorAll('meta[name=theme-color]').forEach(function (x) {
      x.setAttribute('content', d ? '#071527' : '#2f8389');
      x.removeAttribute('media');
    });
    if (emit) {
      document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: d ? 'dark' : 'light' } }));
    }
  }
  if (tb) {
    tb.addEventListener('click', function () {
      var n = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', n);
      try { localStorage.setItem('uw-theme', n); } catch (e) {}
      paintBtn(true);
    });
  }
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function () {
      if (!root.getAttribute('data-theme')) paintBtn(true);
    });
  }
  paintBtn(false);

  // Mobil menü
  var mbtn = document.getElementById('menu-btn');
  var panel = document.getElementById('nav-panel');
  if (mbtn && panel) {
    function setMenu(open) {
      panel.classList.toggle('open', open);
      panel.hidden = !open;
      mbtn.setAttribute('aria-expanded', String(open));
      mbtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
      document.body.classList.toggle('menu-open', open);
      var o = mbtn.querySelector('.i-open');
      var c = mbtn.querySelector('.i-close');
      if (o) o.style.display = open ? 'none' : '';
      if (c) c.style.display = open ? '' : 'none';
    }
    mbtn.addEventListener('click', function () { setMenu(!panel.classList.contains('open')); });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  // Kurulum sekmeleri
  var tl = document.querySelectorAll('[role=tab]');
  if (tl.length) {
    function sel(btn) {
      tl.forEach(function (b) {
        var on = b === btn;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        var p = document.getElementById(b.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
    }
    tl.forEach(function (b, i) {
      b.addEventListener('click', function () { sel(b); });
      b.addEventListener('keydown', function (e) {
        var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) {
          e.preventDefault();
          var n = tl[(i + d + tl.length) % tl.length];
          sel(n);
          n.focus();
        }
      });
    });
  }

  // Komut kopyalama
  var live = document.getElementById('copy-live');
  if (!live) {
    live = document.createElement('p');
    live.id = 'copy-live';
    live.className = 'sr';
    live.setAttribute('aria-live', 'polite');
    document.body.appendChild(live);
  }
  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var codeEl = btn.previousElementSibling;
      var txt = codeEl ? codeEl.textContent.trim() : '';
      if (!txt) return;
      var done = function () {
        btn.setAttribute('data-done', '');
        btn.setAttribute('aria-label', 'Kopyalandı');
        live.textContent = 'Komut panoya kopyalandı.';
        setTimeout(function () {
          btn.removeAttribute('data-done');
          btn.setAttribute('aria-label', 'Komutu kopyala');
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done).catch(function () {});
      }
    });
  });

  // Kategori filtre çipleri (skiller.html ve slop.html)
  document.querySelectorAll('[data-filter-group]').forEach(function (bar) {
    var group = bar.getAttribute('data-filter-group');
    var items = document.querySelectorAll('[data-filter-item="' + group + '"]');
    var chips = bar.querySelectorAll('[data-filter]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var val = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        items.forEach(function (el) {
          var cats = (el.getAttribute('data-cat') || '').split(/\s+/);
          var show = val === 'all' || cats.indexOf(val) !== -1;
          el.hidden = !show;
        });
      });
    });
  });
})();
