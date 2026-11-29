/* kagit.js - kâğıt ve su. Kâğıt hiç değişmez; yalnız metin, batma ve gölge.
   initKagit({su, reduced}) -> { seek, destroy }.  su yoksa (null) yalnız DOM efektleri. */

var P = [
  ["Babasının ölümünün haberinin gelişiyle birlikte evde derin bir sessizlik oluştu.", "Babasının öldüğünü duyunca televizyonu kapattılar.", "Ad zinciri değil fiil. Türkçe olayı fiille anlatır."],
  ["O, onun annesinin ona verdiği yüzüğü parmağından çıkardı.", "Annesinden kalan yüzüğü çıkardı.", "Türkçe zamiri ekte taşır; o, onun, ona İngilizceden gelir."],
  ["Derin bir üzüntü hissetti ve gözleri doldu.", "Çayını soğuyana kadar karıştırdı.", "Duyguya ad koyma, duyguyu taşıyan hareketi yaz."],
  ["Konuşamayacak kadar yorgundu.", "Ağzını açacak hâli yoktu.", "\"-amayacak kadar\" İngilizce \"too ... to\" kalıbının çevirisi."],
  ["Saatine baktı; buluşmaya on dakika vardı. (Mainz, 1455)", "Akşam çanı çaldı; şehrin kapıları birazdan kapanacaktı.", "1455'te kol saati yoktu, zamanı çan söylerdi."],
  ["Gördü ki adam, kapıda bekleyen, ona bakıyordu.", "Kapıda bekleyen adamın kendisine baktığını gördü.", "İngilizce \"who\" yan cümlesi Türkçede ortaçla kurulur."],
  ["Biliyordu ki o gelecekti.", "Geleceğini biliyordu.", "\"Biliyordu ki\" İngilizce \"that\" cümlesidir; Türkçe ad-fiil kullanır."],
  ["Ben eve geldim ve ben çok yorgundum.", "Eve geldim, çok yorgundum.", "Kişi eki yeterken \"ben, sen, o\" yazılmaz."],
  ["Bir kadın bir odaya girdi ve bir pencere açtı.", "Kadın odaya girdi, pencereyi açtı.", "Türkçede her adın önüne \"bir\" gelmez."],
  ["Kapı, Ali tarafından açıldı.", "Ali kapıyı açtı.", "\"Tarafından\" çeviri edilgenidir; faili adıyla yaz."],
  ["Kadının görmesi için fazla yavaş yaptı.", "Kadın görsün diye yavaş yaptı.", "\"İçin fazla\" İngilizce \"too ... for\" kalıbının çevirisi."],
  ["Bu bir veda değildi, bir başlangıçtı.", "Kapıyı arkasından çekip merdivenleri indi.", "\"X değil, Y\" süsü yerine olan şeyi yaz."],
  ["Müze, bölgenin zengin tarihine ışık tutan eşsiz bir mekân olarak hizmet vermektedir.", "Müze eski bir hanın avlusunda; kapıdaki zil çalışmıyor.", "Övgü sıfatı ve süs yerine somut ayrıntı."],
  ["O zaman, görmesinin mümkün olmayacağını anladı.", "Göremeyeceğini anladı.", "Uzun ad zinciri yerine tek çekimli fiil."]
];

var KIREMIT = 'var(--acc, #b3402b)';
var NS = 'http://www.w3.org/2000/svg';
var DERINLIK = 190; /* px; perspective 1200 ile %13,7 küçülme */

var clamp = function (x, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return x < a ? a : x > b ? b : x; };
var lerp = function (a, b, t) { return a + (b - a) * t; };
var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
var eIO = function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
var eOut = function (t) { return 1 - Math.pow(1 - t, 3); };
var pad = function (x) { return (x < 10 ? '0' : '') + x; };

/* ---------- SVG filtreleri ve küçük stil ---------- */
function kur() {
  var d = document;
  if (!d.getElementById('kg-css')) {
    var st = d.createElement('style');
    st.id = 'kg-css';
    st.textContent =
      '.kg-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
      '.kg-yazi{display:block}.kg-h{display:inline-block}' +
      '#hero-baslik.kg-ust{display:grid}#hero-baslik.kg-ust>span{grid-area:1/1}' +
      'html.kg-js:not(.kg-azalt) .spec-tek{display:grid}html.kg-js:not(.kg-azalt) .spec-tek>div{grid-area:1/1;margin:0}' +
      'html.kg-js:not(.kg-azalt) .spec-tek .spec-eski{font:400 24px/1.3 Fraunces,serif;color:var(--ink)}' +
      '@media (max-width:760px){html.kg-js:not(.kg-azalt) .spec-tek .spec-eski{font-size:21px}}' +
      '.kg-kop{position:absolute;inset:-30% -8%;pointer-events:none;z-index:3;opacity:0;border-radius:50%;background:radial-gradient(closest-side,rgba(246,251,255,.96),rgba(214,232,246,.88) 55%,rgba(214,232,246,0));filter:blur(8px)}' +
      ':root[data-theme=dark] .kg-kop{background:radial-gradient(closest-side,rgba(150,176,206,.92),rgba(96,128,166,.8) 55%,rgba(96,128,166,0))}';
    d.head.appendChild(st);
  }
  if (!d.getElementById('kg-svg')) {
    var s = d.createElementNS(NS, 'svg');
    s.id = 'kg-svg';
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('width', '0');
    s.setAttribute('height', '0');
    s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    s.innerHTML =
      '<defs>' +
      '<filter id="kg-su" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">' +
      '<feTurbulence id="kg-su-t" type="fractalNoise" baseFrequency="0.010 0.015" numOctaves="2" seed="7" result="n"/>' +
      '<feDisplacementMap id="kg-su-d" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feGaussianBlur id="kg-su-b" in="d" stdDeviation="0" result="b"/>' +
      '<feColorMatrix id="kg-su-m" in="b" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/>' +
      '</filter>' +
      '<filter id="kg-coz" x="-8%" y="-40%" width="116%" height="180%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.018 0.03" numOctaves="2" seed="3" result="n"/>' +
      '<feDisplacementMap id="kg-coz-d" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs>';
    d.body.appendChild(s);
  }
}

/* ---------- harf düzeyinde metin ---------- */
function harfle(el, text) {
  el.textContent = '';
  var box = document.createElement('span');
  box.className = 'kg-yazi';
  box.setAttribute('aria-hidden', 'true');
  var sr = document.createElement('span');
  sr.className = 'kg-sr';
  sr.textContent = text;
  var items = [], w = null;
  Array.from(text).forEach(function (ch) {
    var s = document.createElement('span');
    if (ch === ' ') {
      w = null;
      s.textContent = ' ';
      box.appendChild(s);
      items.push({ el: s, sp: 1 });
    } else {
      if (!w) { w = document.createElement('span'); w.style.whiteSpace = 'nowrap'; box.appendChild(w); }
      s.className = 'kg-h';
      s.textContent = ch;
      w.appendChild(s);
      items.push({ el: s, dx: (Math.random() - .35) * 28, dy: (Math.random() - .5) * 20, u: 0 });
    }
  });
  el.appendChild(box);
  el.appendChild(sr);
  return { el: el, box: box, items: items, n: items.length, cnt: 0, wp: -1, dirty: false, ox: 0, ext: 1 };
}
function geoY(Y) {
  var b = Y.box.getBoundingClientRect(), mn = 1e9, mx = -1e9;
  Y.items.forEach(function (it) {
    if (it.sp) return;
    var r = it.el.getBoundingClientRect();
    it.cx = (r.left + r.right) / 2 - b.left;
    mn = Math.min(mn, r.left - b.left);
    mx = Math.max(mx, r.right - b.left);
  });
  Y.ox = mn; Y.ext = Math.max(mx - mn, 1);
  Y.items.forEach(function (it) { if (!it.sp) it.u = clamp((it.cx - mn) / Y.ext); });
}
function geoEl(el) {
  var b = el.getBoundingClientRect(), rg = document.createRange();
  rg.selectNodeContents(el);
  var rs = Array.from(rg.getClientRects()), mn = 1e9, mx = -1e9;
  rs.forEach(function (r) { mn = Math.min(mn, r.left - b.left); mx = Math.max(mx, r.right - b.left); });
  if (mn > mx) { mn = 0; mx = b.width || 1; }
  return { ox: mn, ext: Math.max(mx - mn, 1) };
}
function mask(el, v) { el.style.maskImage = v || ''; el.style.webkitMaskImage = v || ''; }

/* yazılma: harfler sırayla belirir */
function yaz(Y, p) {
  if (Math.abs(Y.wp - p) < 1e-4) return;
  Y.wp = p;
  var n = Y.n + 4;
  Y.items.forEach(function (it, i) {
    if (it.sp) return;
    var o = clamp(p * n - i);
    it.el.style.opacity = p >= 1 ? '' : o.toFixed(2);
  });
}
/* kiremit çizgi: soldan sağa */
function cizgi(Y, p) {
  var c = Math.round(p * Y.n);
  if (c === Y.cnt) return;
  Y.cnt = c;
  Y.items.forEach(function (it, i) {
    var s = it.el.style;
    if (i < c) {
      s.textDecorationLine = 'line-through';
      s.textDecorationColor = KIREMIT;
      s.textDecorationThickness = '0.09em';
    } else {
      s.textDecorationLine = '';
    }
  });
}
/* mürekkep çözülmesi: harf harf bulanır, soldan sağa ilerleyen mask */
function coz(Y, p) {
  var b = Y.box, W = .45;
  if (p <= 0) {
    if (Y.dirty) {
      Y.items.forEach(function (it) { if (!it.sp) { it.el.style.cssText = ''; } });
      b.style.cssText = ''; mask(b, ''); Y.dirty = false; Y.cnt = -1; Y.wp = -1;
    }
    return;
  }
  Y.dirty = true;
  var X = function (u) { return (Y.ox + u * Y.ext).toFixed(1) + 'px'; };
  if (p >= 1) {
    b.style.opacity = '0'; b.style.filter = ''; mask(b, '');
    return;
  }
  b.style.opacity = '';
  Y.items.forEach(function (it) {
    if (it.sp) return;
    var q = eIO(clamp((p * (1 + W) - it.u) / W)), s = it.el.style;
    if (q <= 0) { s.opacity = ''; s.filter = ''; s.transform = ''; return; }
    s.opacity = (1 - q * q).toFixed(3);
    s.filter = 'blur(' + (q * 7).toFixed(1) + 'px)';
    s.transform = 'translate(' + (it.dx * q).toFixed(1) + 'px,' + (it.dy * q).toFixed(1) + 'px) scale(' + (1 + .3 * q).toFixed(3) + ')';
  });
  var F = lerp(-.31, 1, p);
  mask(b, 'linear-gradient(90deg,transparent ' + X(F) + ',#000 ' + X(F + .3) + ')');
  b.style.filter = 'url(#kg-coz)';
  var cd = document.getElementById('kg-coz-d');
  if (cd) cd.setAttribute('scale', (18 * Math.sqrt(p)).toFixed(1));
}
/* belirme: aynı yönde açılan mask, soluktan koyuya */
function belir(el, G, p) {
  if (p <= 0) { el.style.opacity = '0'; mask(el, ''); return; }
  if (p >= 1 || !G) { el.style.opacity = ''; mask(el, ''); return; }
  var E = eIO(p) * 1.35;
  var X = function (u) { return (G.ox + u * G.ext).toFixed(1) + 'px'; };
  mask(el, 'linear-gradient(90deg,#000 ' + X(E - .3) + ',rgba(0,0,0,.3) ' + X(E - .1) + ',transparent ' + X(E) + ')');
  el.style.opacity = (.5 + .5 * p).toFixed(3);
}

/* ---------- köpük ----------
   Kenar deniz köpüğü: yoğun sabun balonu çerçevesi yok. Yalnız kâğıt-su birleşiminde seyrek köpük; metni örtmez. */
var KOP_TAS = .42;
function kopukRnd(sd) { var x = Math.sin(sd * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function kopukGurultu(x, y) { /* 0..1 yumuşak değer gürültüsü: patlama kümeleri */
  var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  var h = function (i, j) { return kopukRnd(i * 7.13 + j * 91.7 + 3.3); };
  return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v);
}
function kopukKoyu() {
  var r = document.documentElement, t = r.dataset.theme;
  if (t) return t === 'dark';
  return !!(window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches);
}
function kopukSprite(koyu, v) {
  var S = 64, c = document.createElement('canvas'); c.width = c.height = S;
  var g = c.getContext('2d'), m = S / 2, r = m - 3;
  var gr = g.createRadialGradient(m - r * .25, m - r * .3, r * .1, m, m, r);
  if (koyu) { gr.addColorStop(0, 'rgba(176,200,228,.94)'); gr.addColorStop(.7, 'rgba(128,158,198,.94)'); gr.addColorStop(1, 'rgba(96,128,176,.96)'); }
  else { gr.addColorStop(0, 'rgba(255,255,255,.97)'); gr.addColorStop(.7, 'rgba(236,246,252,.96)'); gr.addColorStop(1, 'rgba(206,228,244,.97)'); }
  g.beginPath(); g.arc(m, m, r, 0, 6.2832); g.fillStyle = gr; g.fill();
  /* kenar çizgisi yok: deniz köpüğü çizgisiz */
  var hx = m - r * (.34 + .08 * v), hy = m - r * (.38 - .06 * v);
  g.beginPath(); g.arc(hx, hy, Math.max(3, r * (.17 + .03 * v)), 0, 6.2832);
  g.fillStyle = koyu ? 'rgba(240,248,255,.85)' : 'rgba(255,255,255,1)'; g.fill();
  g.beginPath(); g.arc(m + r * .3, m + r * .36, r * .09, 0, 6.2832); g.fillStyle = koyu ? 'rgba(170,204,244,.5)' : 'rgba(170,214,244,.7)'; g.fill();
  return c;
}
function kopukKur(spec) {
  if (!spec) return null;
  var cv = document.createElement('canvas');
  cv.className = 'kg-kopuk'; cv.setAttribute('aria-hidden', 'true');
  /* fixed + body: ust kutunun overflow'u kesmesin; z-index metnin ustunde kilitleme icin */
  cv.style.cssText = 'position:fixed;pointer-events:none;z-index:6;display:none;overflow:visible;left:0;top:0';
  document.body.appendChild(cv);
  return { cv: cv, g: cv.getContext('2d'), spec: spec, par: document.body, on: false, W: 0, H: 0, b: null, spr: null, koyu: null };
}
function kopukUret(K, W, H) {
  var px = KOP_TAS / (1 + 2 * KOP_TAS);
  var ax = W * px, ay = H * px, pw = W - 2 * ax, ph = H - 2 * ay; /* kâğıt dikdörtgeni, tuval içinde */
  var area = W * H, cell = Math.max(9, Math.sqrt(area / 2300)), b = [], i, n = 0;
  function ekle(x, y, r, kat) {
    var dx = (x / W - .5) * 2, dy = (y / H - .5) * 2, dn = Math.min(1.4, Math.sqrt(dx * dx + dy * dy));
    var rn = kopukRnd(n * 1.7 + 5), rn2 = kopukRnd(n * 3.1 + 9), rn3 = kopukRnd(n * 5.3 + 2);
    var nz = kopukGurultu(x / 70, y / 70) * .65 + kopukGurultu(x / 23 + 9, y / 23) * .35; /* küme: yarıklar bir yerde birleşir */
    var tin = 400 + (1 - Math.min(1, dn)) * 250 + rn * 60 + (kat === 2 ? 40 : 0);
    var ic = x > ax && x < W - ax && y > ay && y < H - ay;
    var tp = 900 + nz * 520 + rn2 * 120;           /* patlama */
    var kal = rn3 < (ic ? .07 : .55 + .35 * Math.min(1, dn - .5));  /* kalanlar kenara akar */
    if (kal) tp = ic ? 1500 + rn2 * 600 : 1700 + rn2 * 1250;
    if (kat === 2) tp += 120;
    b[n++] = {
      x: x, y: y, r: r, tin: tin, tp: tp, kal: kal, dn: dn, ph: rn * 40, w: .8 + rn2 * 1.4, v: (rn3 * 3) | 0,
      yuk: .004 + rn * .008, hr: Math.atan2(dy, dx), halka: r > 5 && rn2 > .55
    };
  }
  /* Yoğun tabaka kaldırıldı: yalnız kenar köpüğü (aşağıda). Metni örten sabun balonu yok. */
  /* Ortayi orter: yazi degisimini kilitler (soft kopuk, sabun balonu degil) */
  var cell = Math.max(14, Math.sqrt(area / 900));
  for (var gy = ay * 0.15; gy < H - ay * 0.15; gy += cell) {
    for (var gx = ax * 0.15; gx < W - ax * 0.15; gx += cell) {
      var qx = gx + (kopukRnd(gx * .37 + gy * .11) - .5) * cell * 0.9;
      var qy = gy + (kopukRnd(gy * .53 + gx * .07) - .5) * cell * 0.9;
      var rr = cell * (0.55 + 0.45 * kopukRnd(qx + qy * 2.1));
      ekle(qx, qy, Math.min(22, rr), 1);
    }
  }
  /* Kenar bandi: cizgiyi asan kopuk, kesilmesin diye tasma alanina da yaz */
  var m2 = Math.min(180, Math.floor(area / 900));
  for (i = 0; i < m2; i++) {
    var side = kopukRnd(i * 1.1 + 2), u = kopukRnd(i * 3.3);
    var qx, qy;
    if (side < .25) { qx = u * W; qy = ay * (0.05 + 1.2 * kopukRnd(i)); }
    else if (side < .5) { qx = W - ax * (0.05 + 1.2 * kopukRnd(i)); qy = u * H; }
    else if (side < .75) { qx = u * W; qy = H - ay * (0.05 + 1.2 * kopukRnd(i)); }
    else { qx = ax * (0.05 + 1.2 * kopukRnd(i)); qy = u * H; }
    var rr = 6 + 14 * Math.pow(kopukRnd(i * 4.1 + 1.2), 1.3);
    ekle(qx, qy, rr, 2);
  }
/* kenar çevresi: kâğıdın dışında bol kümelenme */
  var m3 = Math.min(500, Math.floor(area / 600));
  for (i = 0; i < m3; i++) {
    var side = kopukRnd(i * 1.3 + 4), tx, ty;
    if (side < .5) { tx = kopukRnd(i * 2.9 + 1) * W; ty = (kopukRnd(i * 8.3) < .5 ? kopukRnd(i * 3.3) * ay : H - kopukRnd(i * 3.3) * ay); }
    else { ty = kopukRnd(i * 2.9 + 1) * H; tx = (kopukRnd(i * 8.3) < .5 ? kopukRnd(i * 3.3) * ax : W - kopukRnd(i * 3.3) * ax); }
    ekle(tx, ty, 3 + 11 * Math.pow(kopukRnd(i * 5.7), 1.4), 2);
    b[n - 1].kal = true; b[n - 1].tp = 1900 + kopukRnd(i * 7.7) * 1000; b[n - 1].tin = 420 + kopukRnd(i * 3.7) * 300;
  }
  /* karıştır: sabit çizim sırası */
  for (i = n - 1; i > 0; i--) { var j = Math.floor(kopukRnd(i * 1.91 + 17) * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; }
  return b;
}
function kopukOlc(K) {
  var sp = K.spec, r = sp.getBoundingClientRect();
  var W0 = r.width, H0 = r.height;
  var gw = Math.round(W0 * (1 + 2 * KOP_TAS)), gh = Math.round(H0 * (1 + 2 * KOP_TAS));
  var cs = K.cv.style;
  cs.left = (r.left - W0 * KOP_TAS).toFixed(1) + 'px';
  cs.top = (r.top - H0 * KOP_TAS).toFixed(1) + 'px';
  cs.width = gw + 'px'; cs.height = gh + 'px';
  if (gw === K.W && gh === K.H && K.b) return;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  K.dpr = dpr; K.W = gw; K.H = gh;
  K.cv.width = Math.max(1, Math.round(gw * dpr)); K.cv.height = Math.max(1, Math.round(gh * dpr));
  K.b = kopukUret(K, gw, gh);
}
function kopukSifirla(K) {
  if (!K) return;
  if (K.on) { K.on = false; K.cv.style.display = 'none'; K.g.setTransform(1, 0, 0, 1, 0, 0); K.g.clearRect(0, 0, K.cv.width, K.cv.height); }
}
function kopukCiz(K, a, vt) {
  if (!K) return;
  if (a < 400 || a > 3100) { kopukSifirla(K); return; }
  var koyu = kopukKoyu();
  if (!K.on) { K.on = true; K.cv.style.display = 'block'; }
  kopukOlc(K);
  if (K.koyu !== koyu || !K.spr) { K.koyu = koyu; K.spr = [0, 1, 2].map(function (v) { return kopukSprite(koyu, v); }); }
  var g = K.g, b = K.b, W = K.W, H = K.H, n = b.length, i, o, k = K.dpr;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, K.cv.width, K.cv.height);
  g.setTransform(k, 0, 0, k, 0, 0);
  var halkalar = [];
  for (i = 0; i < n; i++) {
    o = b[i];
    if (a < o.tin) continue;
    var u = eOut(seg(a, o.tin, o.tin + 160)), r = o.r * (.3 + .7 * u), al = 1, x = o.x, y = o.y;
    var son = o.kal && o.tp > 1700;
    /* yavaş yükselme ve salınım */
    var yas = a - o.tin;
    x += Math.sin(a * .0032 * o.w + o.ph) * 1.5;
    y += -yas * o.yuk * .6 + Math.cos(a * .0027 * o.w + o.ph) * 1.1;
    if (a > o.tp - 280 && !son) r *= 1 + .38 * seg(a, o.tp - 280, o.tp);  /* kabarır */
    if (son) {
      /* kenarlara akıp dağılır; sönmeden önce küçülür */
      var ak = seg(a, 1650, o.tp);
      var hiz = (o.dn > .8 ? 44 : 70) * ak * ak * (.6 + o.w * .4);
      x += Math.cos(o.hr) * hiz; y += Math.sin(o.hr) * hiz;
      if (a > o.tp) { al = 1 - seg(a, o.tp, o.tp + 260); if (al <= 0) continue; }
      r *= 1 - .45 * ak;
    } else if (a > o.tp) {
      if (a > o.tp + 230) continue;
      if (o.halka) halkalar.push(x, y, o.r * (1.3 + 1.1 * seg(a, o.tp, o.tp + 230)), .8 * (1 - seg(a, o.tp, o.tp + 230)));
      continue;
    }
    if (r < .6) continue;
    g.globalAlpha = al;
    g.drawImage(K.spr[o.v], x - r, y - r, r * 2, r * 2);
  }
  /* patlayanların bıraktığı ince halkalar */
  g.lineWidth = 1; g.strokeStyle = koyu ? 'rgb(150,190,238)' : 'rgb(170,214,244)';
  for (i = 0; i < halkalar.length; i += 4) {
    g.globalAlpha = halkalar[i + 3]; g.beginPath(); g.arc(halkalar[i], halkalar[i + 1], halkalar[i + 2], 0, 6.2832); g.stroke();
  }
  g.globalAlpha = 1;
}

/* ---------- ana ---------- */
export function initKagit(opts) {
  opts = opts || {};
  var su = opts.su || null, reduced = !!opts.reduced;
  var d = document, root = d.documentElement;
  var $ = function (s, r) { return (r || d).querySelector(s); };

  var heroBaslik = $('#hero-baslik');
  /* başlık sabit kalır: üstü çizili eski satır ve altında "Düştü." (değişim gösterilmez) */
  var heroEski = null;
  var heroYeni = heroBaslik && $('.yeni', heroBaslik);
  var spec = $('.spec');
  var eski = spec && $('.spec-eski', spec), yeni = spec && $('.spec-yeni', spec), not = spec && $('.spec-not', spec);
  var sayac = spec && $('.spec-sayac', spec), ticks = spec && $('.ticks', spec);
  var live = $('#spec-canli');

  /* ticks bir kez kurulur */
  if (ticks) ticks.innerHTML = P.map(function (_, j) { return '<i' + (j === 0 ? ' class="on"' : '') + '></i>'; }).join('');
  var tk = ticks ? Array.from(ticks.querySelectorAll('i')) : [];
  function tuslar(fn) {
    if (!spec) return;
    [].forEach.call(spec.querySelectorAll('[data-yon]'), function (b) {
      b.addEventListener('click', function () {
        var r = fn(b.getAttribute('data-yon'));
        if (b.getAttribute('data-yon') === 'kal') {
          b.setAttribute('aria-pressed', r ? 'true' : 'false');
          b.setAttribute('aria-label', r ? 'Akışı sürdür' : 'Bu örnekte kal');
        }
      });
    });
  }
  function sayacYaz(k) {
    if (sayac) sayac.textContent = pad(k + 1) + ' / ' + pad(P.length);
    tk.forEach(function (x, j) { x.classList.toggle('on', j <= k); });
  }
  function liveYaz(k, tam) {
    if (!live) return;
    var p = P[k];
    live.textContent = tam ? 'Yapay zekâ yazdı: ' + p[0] + ' Türkçesi: ' + p[1] + ' ' + p[2] : 'Yapay zekâ yazdı: ' + p[0];
  }

  /* ---- reduced-motion: tek durgun kare ---- */
  if (reduced) {
    root.classList.add('kg-azalt');
    if (heroYeni) heroYeni.style.opacity = '';
    if (spec) {
      var p0 = P[0];
      if (eski) {
        eski.textContent = p0[0];
        eski.style.textDecorationLine = 'line-through';
        eski.style.textDecorationColor = KIREMIT;
        eski.style.textDecorationThickness = '0.09em';
      }
      if (yeni) { yeni.textContent = p0[1]; yeni.style.opacity = ''; }
      if (not) { not.textContent = p0[2]; not.style.opacity = ''; }
      sayacYaz(0);
      liveYaz(0, true);
      var rk = 0;
      tuslar(function (y) {
        if (y === 'kal') return false;
        rk = (rk + (y === 'sonraki' ? 1 : -1) + P.length) % P.length;
        var q = P[rk];
        if (eski) eski.textContent = q[0];
        if (yeni) yeni.textContent = q[1];
        if (not) not.textContent = q[2];
        sayacYaz(rk); liveYaz(rk, true);
      });
    }
    return { seek: function () {}, destroy: function () {} };
  }

  kur();
  root.classList.add('kg-js');
  if (heroBaslik && heroEski && heroYeni) heroBaslik.classList.add('kg-ust');
  if (eski) eski.style.textDecorationLine = 'none';
  function sabitle() {
    if (!spec) return;
    [[eski, 0], [yeni, 1], [not, 2]].forEach(function (c) {
      var el = c[0];
      if (!el) return;
      el.style.minHeight = '';
      var cl = el.cloneNode(false), m = 0;
      cl.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;width:' + el.offsetWidth + 'px;minHeight:0';
      cl.setAttribute('aria-hidden', 'true');
      el.parentNode.appendChild(cl);
      P.forEach(function (p) { cl.textContent = p[c[1]]; m = Math.max(m, cl.offsetHeight); });
      cl.remove();
      if (m) el.style.minHeight = m + 'px';
    });
  }
  sabitle();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { sabitle(); medir(); });
  var F = {
    d: d.getElementById('kg-su-d'), b: d.getElementById('kg-su-b'),
    m: d.getElementById('kg-su-m'), t: d.getElementById('kg-su-t')
  };

  /* ---- kâğıtlar, gölgeler, salınım ---- */
  var sheets = [];
  var seen = new Set();
  d.querySelectorAll('.kagit, .spec').forEach(function (el, i) {
    if (seen.has(el)) return;
    seen.add(el);
    var g = null, n = el.nextElementSibling, pv = el.previousElementSibling;
    if (n && n.classList.contains('golge')) g = n; else if (pv && pv.classList.contains('golge')) g = pv;
    var ph = i * 1.9 + .7;
    sheets.push({
      el: el, g: g, s: 0, vis: true, f: 1, par: 0, cx: 0, cy: 0,
      rest: { dx: 24, dy: 26, b: 12 },
      ph: ph, ax: Math.cos(ph * 2.3), ay: Math.sin(ph * 2.3),
      w1: .62 + (i % 3) * .06, w2: .47 + (i % 4) * .05
    });
  });
  sheets.forEach(function (sh) {
    var y = sh.el.parentNode;
    if (y && y.classList.contains('yaprak')) { y.style.perspective = '1200px'; y.style.transformStyle = 'flat'; }
    if (sh.g) sh.g.style.transform = 'none';
  });
  var Kop = (spec && !reduced) ? kopukKur(spec) : null;
  if (!reduced) { if (yeni) yeni.style.opacity = '0'; if (not) not.style.opacity = '0'; }
  var specSh = sheets.filter(function (x) { return x.el === spec; })[0] || null;

  function golge(sh, s) {
    var g = sh.g;
    if (!g) return;
    var r = sh.rest;
    g.style.translate = lerp(r.dx, 3, s).toFixed(1) + 'px ' + (lerp(r.dy, 4, s) + sh.par).toFixed(1) + 'px';
    g.style.filter = 'blur(' + lerp(r.b, 1.4, s).toFixed(1) + 'px)';
  }
  function medir() {
    var vw = innerWidth, vh = innerHeight;
    sheets.forEach(function (sh) {
      if (sh.s > 0) return;
      var r = sh.el.getBoundingClientRect();
      sh.cx = r.left + r.width / 2; sh.cy = r.top + r.height / 2;
      sh.f = clamp(1.25 - 1.6 * (r.width * r.height) / (vw * vh), .1, 1);
      sh.par = -.12 * (sh.cy - vh / 2);
      var dp = .5;
      try { if (su && su.depthAt) { var v = su.depthAt(sh.cx, sh.cy); if (isFinite(v)) dp = clamp(v); } } catch (e) { }
      sh.rest = { dx: 22 + 6 * dp, dy: 24 + 6 * dp, b: 7 + 16 * dp };
      golge(sh, 0);
    });
  }
  medir();

  function suRenk() {
    var v = getComputedStyle(root).getPropertyValue('--su-rgb').trim().split(/[\s,]+/).map(Number);
    if (v.length === 3 && v.every(isFinite)) return v;
    return root.dataset.theme === 'dark' ? [18, 52, 86] : [38, 142, 140];
  }
  var renk = suRenk();
  function batir(sh, s, vt) {
    if (!sh) return;
    var on = s > .0005;
    if (!on && sh.s === 0) return;
    if (on && sh.s === 0) renk = suRenk();
    sh.s = on ? s : 0;
    var el = sh.el;
    if (on) {
      el.style.translate = '0 0 ' + (-DERINLIK * s).toFixed(2) + 'px';
      el.style.filter = 'url(#kg-su)';
      var k = .55 * s;
      if (F.d) F.d.setAttribute('scale', (10 * s).toFixed(2));
      if (F.b) F.b.setAttribute('stdDeviation', (.9 * s).toFixed(2));
      if (F.t) F.t.setAttribute('baseFrequency', (.010 + .002 * Math.sin(vt / 700)).toFixed(4) + ' ' + (.015 + .003 * Math.cos(vt / 900)).toFixed(4));
      if (F.m) F.m.setAttribute('values',
        (1 - k).toFixed(3) + ' 0 0 0 ' + (k * renk[0] / 255).toFixed(3) + ' ' +
        '0 ' + (1 - k).toFixed(3) + ' 0 0 ' + (k * renk[1] / 255).toFixed(3) + ' ' +
        '0 0 ' + (1 - k).toFixed(3) + ' 0 ' + (k * renk[2] / 255).toFixed(3) + ' 0 0 0 1 0');
    } else {
      el.style.translate = '';
      el.style.filter = '';
    }
    golge(sh, sh.s);
  }
  function sallan(vt) {
    sheets.forEach(function (sh) {
      if (!sh.vis) return;
      var a = .5 * sh.f * Math.sin(vt * .001 * sh.w1 + sh.ph);
      var sc = 1 + .005 * sh.f * Math.sin(vt * .001 * sh.w2 + sh.ph * 1.7);
      var rot = sh.ax.toFixed(3) + ' ' + sh.ay.toFixed(3) + ' 0 ' + a.toFixed(4) + 'deg';
      sh.el.style.rotate = rot; sh.el.style.scale = sc.toFixed(5);
      if (sh.g) { sh.g.style.rotate = rot; sh.g.style.scale = (sc / (1 + DERINLIK * sh.s / 1200)).toFixed(5); }
    });
  }

  /* ---- sahneler ---- */
  var H = { t: 0, dur: 2600, g: 0, done: !heroEski || !heroYeni, manual: false, seen: true };
  var He = null;
  if (heroEski && heroYeni) {
    He = harfle(heroEski, heroEski.textContent.trim());
    He.box = heroEski; /* mask/filtre CSS ::after çizgisini de kapsasın */
    if (!reduced) { heroBaslik.style.position = 'relative'; H.mur = document.createElement('div'); H.mur.className = 'kg-kop'; H.mur.setAttribute('aria-hidden', 'true'); heroBaslik.appendChild(H.mur); }
    heroYeni.style.opacity = '0';
    H.ready = false;
    var an = [];
    try { an = heroEski.getAnimations({ subtree: true }).filter(function (a) { return a.playState !== 'finished'; }); } catch (e) { }
    Promise.all(an.map(function (a) { return a.finished.catch(function () { }); })).then(function () { H.t = 1300; H.ready = true; });
  } else { H.ready = true;
  }
  function renderHero(t) {
    if (!He) return;
    if (t >= 1300 && !H.g) { geoY(He); H.gy = geoEl(heroYeni); H.g = 1; }
    if (t >= 1300 && !H.k) { H.k = 1; if (su) { var r = heroBaslik.getBoundingClientRect(); su.ripple(r.left + r.width * .3, r.top + r.height / 2, 1); su.foam(r); su.bubbles(r.left + r.width * .3, r.top + r.height / 2, { count: 10, radius: 70 }); } }
    if (H.mur) H.mur.style.opacity = (t < 1300 ? 0 : t < 1550 ? .85 * seg(t, 1300, 1480) : .85 * (1 - seg(t, 1550, 1950))).toFixed(3);
    coz(He, t >= 1500 ? 1 : 0);
    belir(heroYeni, H.gy, t >= 1500 ? 1 : 0);
  }
  renderHero(0);

  var T0 = 1500, DS = 800, D = T0 + DS;
  var C = {
    k: 0, t: 0, dur: D + 3000 + 4300, hold: false, round: 0, first: true, started: false, manual: false,
    sw: false, g: 0, gy: null, seen: true, ev: []
  };
  var Ce = null, curRect = null;
  function merkez() {
    var r = (spec || d.body).getBoundingClientRect();
    curRect = r;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r };
  }
  function kurEv() {
    C.ev = [
      { t: D + 100, f: function () { var m = merkez(); if (su) { su.ripple(m.x, m.y, 1); su.foam(m.r); } } },
      { t: D + 450, f: function () { var m = merkez(); if (su) { var r = m.r, e = 10; su.foam({ left: r.left - e, top: r.top - e, width: r.width + 2 * e, height: r.height + 2 * e }); } } },
      { t: D + 900, f: function () { var m = merkez(); if (su) { var r = m.r, e = 22; su.foam({ left: r.left - e, top: r.top - e, width: r.width + 2 * e, height: r.height + 2 * e }); } } },
      { t: D + 1500, f: function () { var m = merkez(); if (su) { var r = m.r, e = 34; su.foam({ left: r.left - e, top: r.top - e, width: r.width + 2 * e, height: r.height + 2 * e }); } } },
      { t: D + 300, f: function () { var m = merkez(); if (su) {
        /* hava kâğıdın kenarlarından kaçar: kabarcıklar çevrede, kâğıdın dışında */
        var r = m.r, pts = [[r.left, r.top + r.height * .3], [r.left, r.top + r.height * .75], [r.right, r.top + r.height * .2],
          [r.right, r.top + r.height * .6], [r.left + r.width * .3, r.bottom], [r.left + r.width * .7, r.bottom], [r.left + r.width * .5, r.top], [r.right, r.bottom - 6]];
        pts.forEach(function (q, i) { su.bubbles(q[0] + (q[0] <= r.left ? -14 : q[0] >= r.right ? 14 : 0), q[1] + (q[1] >= r.bottom ? 14 : q[1] <= r.top ? -14 : 0), { count: i % 2 ? 4 : 6, radius: 46 }); });
      } } },
      { t: D + 700, f: function () { var m = merkez(); if (su) { var r = m.r; su.bubbles(r.left + r.width / 2, r.top + r.height / 2, { count: 16, radius: Math.max(r.width, r.height) * .75 }); } } },
      { t: D + 1600, f: function () { var m = merkez(); if (su) { var r = m.r; su.bubbles(r.left + r.width / 2, r.top + r.height / 2, { count: 14, radius: Math.max(r.width, r.height) * .85 }); } } },
      { t: D + 850, f: function () { liveYaz(C.k, true); } },
      { t: D + 1900, f: function () { var m = merkez(); if (su) su.ripple(m.x, m.y, .45); } },
      { t: D + 2800, f: function () { var m = merkez(); if (su) su.ripple(m.x, m.y, .3); } }
    ];
  }
  function begin(k) {
    C.k = k; C.t = 0; C.sw = false; C.g = 0; C.gy = null; C.started = true;
    C.first = (k === 0 && C.round === 0);
    kurEv();
    kopukSifirla(Kop);
    var p = P[k];
    sayacYaz(k);
    if (eski) { Ce = harfle(eski, p[0]); eski.style.opacity = ''; }
    if (C.first) {
      if (yeni) { yeni.textContent = p[1]; yeni.style.opacity = '0'; mask(yeni, ''); }
      if (not) { not.textContent = p[2]; not.style.opacity = '0'; }
      C.sw = true;
    }
    liveYaz(k, false);
  }
  function renderKart(t, vt) {
    if (!spec || !Ce) return;
    var k = C.k, p = P[k], a = t - D;
    if (!C.first) {
      if (t < 400) {
        var f = (1 - seg(t, 0, 400)).toFixed(3);
        if (yeni) yeni.style.opacity = f;
        if (not) not.style.opacity = f;
      } else if (!C.sw) {
        C.sw = true;
        if (yeni) { yeni.textContent = p[1]; yeni.style.opacity = '0'; mask(yeni, ''); }
        if (not) { not.textContent = p[2]; not.style.opacity = '0'; }
      }
    }
    yaz(Ce, C.first ? 1 : seg(t, 400, 1100));
    if (t >= T0 && !C.g) { geoY(Ce); C.gy = yeni ? geoEl(yeni) : null; C.g = 1; }
    cizgi(Ce, seg(t, T0, D));
    var s = a < 0 ? 0 : a < 1400 ? eIO(a / 1400) : a < 1800 ? 1 : a < 3000 ? 1 - eOut((a - 1800) / 1200) : 0;
    batir(specSh, s, vt);
    coz(Ce, a >= 850 ? 1 : 0);
    kopukCiz(Kop, a, vt);
    if (C.sw) {
      var bp = a >= 850 ? 1 : 0;
      if (yeni) belir(yeni, C.gy, bp);
      if (not) not.style.opacity = bp <= 0 ? '0' : bp >= 1 ? '' : eIO(bp).toFixed(3);
    }
  }
  function olaylar(S, t) {
    S.ev.forEach(function (e) { if (!e.d && t >= e.t) { e.d = 1; e.f(); } });
  }

  /* ---- motor: tek rAF, sanal zaman; gizliyken durur ---- */
  var vt = 0, last = 0, raf = 0, ticking = true;
  function adim(ts) {
    raf = 0;
    if (d.hidden || !ticking) { last = 0; return; }
    var dt = last ? Math.min(ts - last, 100) : 16;
    last = ts; vt += dt;
    if (!H.done && !H.manual && H.seen && H.ready) {
      H.t = Math.min(H.t + dt, H.dur);
      renderHero(H.t);
      if (H.t >= H.dur) H.done = true;
    }
    if (H.done && spec && C.seen && !C.manual) {
      if (!C.started) begin(0);
      C.t = Math.min(C.t + dt, C.dur);
      olaylar(C, C.t);
      renderKart(C.t, vt);
      if (C.t >= C.dur && !C.hold) {
        batir(specSh, 0, vt);
        var nk = (C.k + 1) % P.length;
        if (nk === 0) C.round++;
        begin(nk);
        renderKart(0, vt);
      }
    }
    sallan(vt);
    if (++frame % 45 === 0) medir();
    raf = requestAnimationFrame(adim);
  }
  var frame = 0;
  function basla() { if (!raf && !d.hidden && ticking) { last = 0; raf = requestAnimationFrame(adim); } }
  function onVis() {
    if (d.hidden) { if (raf) { cancelAnimationFrame(raf); raf = 0; } last = 0; } else basla();
  }
  d.addEventListener('visibilitychange', onVis);

  var scrollBekle = 0;
  function onScroll() { if (scrollBekle) return; scrollBekle = requestAnimationFrame(function () { scrollBekle = 0; medir(); }); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  /* görünürlük: ilk görünümde başla, ekran dışında dur */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.target === heroBaslik) H.seen = e.isIntersecting;
        if (e.target === spec) C.seen = e.isIntersecting;
        sheets.forEach(function (sh) { if (sh.el === e.target) sh.vis = e.isIntersecting; });
      });
    });
    if (heroBaslik) io.observe(heroBaslik);
    if (spec) io.observe(spec);
    sheets.forEach(function (sh) { if (sh.el !== spec) io.observe(sh.el); });
  }

  function git(k) {
    if (!spec) return;
    H.done = true; if (He) renderHero(H.dur);
    batir(specSh, 0, vt); kopukSifirla(Kop);
    C.round = Math.max(C.round, 1); C.manual = false;
    begin((k + P.length) % P.length);
    renderKart(0, vt); basla();
  }
  tuslar(function (y) {
    if (y === 'kal') { C.hold = !C.hold; return C.hold; }
    git(C.k + (y === 'sonraki' ? 1 : -1));
  });
  basla();

  return {
    /* test için: kartı belirli örnek ve ms'ye sar (otomatik akış durur) */
    seek: function (k, t) {
      H.done = true; H.manual = true; H.t = H.dur; H.ready = true;
      if (He) renderHero(H.dur);
      C.manual = true;
      if (!C.started || C.k !== k) begin(k);
      C.ev.forEach(function (e) { if (e.t > t) e.d = 0; });
      C.t = t;
      olaylar(C, t);
      renderKart(t, vt);
    },
    seekHero: function (t) { H.manual = true; H.ready = true; if (He) renderHero(t); },
    setSu: function (s) { su = s || null; medir(); },
    destroy: function () {
      ticking = false; if (raf) cancelAnimationFrame(raf);
      d.removeEventListener('visibilitychange', onVis);
      removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll);
      if (io) io.disconnect();
    }
  };
}
