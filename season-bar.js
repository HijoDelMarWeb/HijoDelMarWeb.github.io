/* season-bar.js — Hijo del Mar · barra fija de SeaSon (se puede cerrar) */
(function () {
  var p = location.pathname;
  if (/^\/(en\/)?season\//.test(p) || /404\.html$/.test(p) || /carousel/.test(p)) return;
  var KEY = 'hdm_seasonbar_closed', DAYS = 7;
  try {
    var t = parseInt(localStorage.getItem(KEY) || '0', 10);
    if (t && Date.now() - t < DAYS * 864e5) return;
  } catch (e) {}

  var en = /^\/en(\/|$)/.test(p);
  var ICON = 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/72/cb/9f/72cb9ff4-647f-0a46-61a7-36e81250eaaa/AppIcon-0-0-1x_U007epad-0-1-85-220.png/100x100bb.jpg';
  var HREF = en ? '/en/season/?utm_source=hijodelmar&utm_medium=barra' : '/season/?utm_source=hijodelmar&utm_medium=barra';

  var T = en ? {
    def: ['Learn to sail before you step aboard', 'SeaSon, the sailing simulator made by a ship captain'],
    rule: ['Practise the COLREGs on your phone', 'Guided encounters, by day and by night'],
    anc: ['Learn to anchor with chain and rope', 'If the anchor drags, you will feel it. SeaSon sailing simulator'],
    btn: 'Get it free', sub: 'App Store · iPhone and iPad', close: 'Close'
  } : {
    def: ['Aprende a navegar a vela antes de subir a bordo', 'SeaSon, el simulador hecho por un capitán de barco'],
    rule: ['Practica el RIPA en tu teléfono', 'Encuentros guiados, de día y de noche'],
    anc: ['Aprende a fondear con cadena y cabo', 'Si el ancla garrea, lo sientes. Simulador de vela SeaSon'],
    btn: 'Descargar gratis', sub: 'App Store · iPhone y iPad', close: 'Cerrar'
  };
  var m = T.def;
  if (/ripa|colreg|luces|lights|boya|buoy|balizamiento|rules|reglas/i.test(p)) m = T.rule;
  else if (/fondeo|ancla|anchor/i.test(p)) m = T.anc;

  var css = document.createElement('style');
  css.textContent =
    '#sbar{position:fixed;left:0;right:0;bottom:0;z-index:1000;background:#f2c94c;color:#142c42;border-top:2px solid #142c42;' +
    'box-shadow:0 -6px 24px rgba(20,44,66,.3);transform:translateY(110%);transition:transform .45s ease;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}' +
    '#sbar.on{transform:none}' +
    '#sbar .in{max-width:960px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:9px 44px 9px 14px;position:relative}' +
    '#sbar img{width:44px;height:44px;border-radius:10px;flex-shrink:0;background:#0f2747}' +
    '#sbar .tx{flex:1;min-width:0;line-height:1.25}' +
    '#sbar .t1{font-size:14.5px;font-weight:800;color:#142c42;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#sbar .t2{font-size:12.5px;color:#3a3a2a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#sbar a.go{flex-shrink:0;background:#142c42;color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:9px 16px;border-radius:22px;text-align:center;line-height:1.1}' +
    '#sbar a.go small{display:block;font-size:10px;font-weight:600;opacity:.8;margin-top:2px}' +
    '#sbar a.go:hover{background:#0b1c2c}' +
    '#sbar button{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:34px;height:34px;border:0;background:none;color:#142c42;font-size:22px;line-height:1;cursor:pointer}' +
    '#sbar button:hover{color:#000}' +
    '.wa-fab{transition:bottom .35s}body.sbar-on .wa-fab{bottom:88px!important}' +
    'body.sbar-on{padding-bottom:68px}' +
    '@media(max-width:520px){#sbar .t2{display:none}#sbar .t1{white-space:normal;font-size:13.5px;line-height:1.2}#sbar a.go small{display:none}#sbar a.go{padding:9px 13px;font-size:13px}#sbar img{width:40px;height:40px}}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.id = 'sbar';
  bar.setAttribute('role', 'complementary');
  bar.innerHTML =
    '<div class="in"><img src="' + ICON + '" alt="SeaSon" width="44" height="44">' +
    '<div class="tx"><div class="t1"></div><div class="t2"></div></div>' +
    '<a class="go" href="' + HREF + '"><span></span><small></small></a>' +
    '<button type="button" aria-label="' + T.close + '">&times;</button></div>';
  bar.querySelector('.t1').textContent = m[0];
  bar.querySelector('.t2').textContent = m[1];
  bar.querySelector('.go span').textContent = T.btn;
  bar.querySelector('.go small').textContent = T.sub;

  bar.querySelector('button').onclick = function () {
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
    bar.classList.remove('on');
    document.body.classList.remove('sbar-on');
    setTimeout(function () { bar.remove(); }, 500);
  };
  bar.querySelector('.go').addEventListener('click', function () {
    if (window.gtag) { try { gtag('event', 'seasonbar_click', { page_path: p }); } catch (e) {} }
  });

  function show() {
    document.body.appendChild(bar);
    document.body.classList.add('sbar-on');
    setTimeout(function () { bar.classList.add('on'); }, 1200);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
