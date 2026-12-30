/* Gembird jelke: novogodišnji ukrasi za sajt. Radi kao Chrome dodatak ili kao <script> na sajtu. */
(function () {
  'use strict';
  // ===== PODEŠAVANJA =====
  var PRIKAZUJ_DO = '2027-01-14T23:59:59+01:00'; // posle ovoga se ukrasi sami gase
  var STRANA = 'obe';        // 'obe', 'leva' ili 'desna'
  var PADA = 'dijamanti';    // 'dijamanti', 'sneg', 'oba' ili 'nista'
  var BROJ = 34;             // koliko komada pada odjednom
  var NAJVECA_JELKA = 330;   // širina u pikselima na velikom ekranu
  var SIRINA_SADRZAJA = 1240;// širina srednjeg dela sajta, jelke se prave da stanu pored
  var BOGATO = true;         // zlatne perle, pokloni i zlatni prah
  var CRVENO = true;         // crvene mašne i kuglice na jelkama
  var KLIK_NA_DIJAMANTE = false; // true = poruka iskače i na klik na dijamant koji pada
  var PORUKA = 'Srećna Nova 2027. godina!';
  // =======================

  if (window.top !== window || document.getElementById('gembird-jelke')) return;
  if (Date.now() > Date.parse(PRIKAZUJ_DO)) return;

  var KLJUC = 'gembird-jelke-iskljucene';
  var mirno = matchMedia('(prefers-reduced-motion: reduce)');
  // znak iz Gembird logoa, okačen za gornji vrh (0,0)
  var ZNAK = 'M0 0L10.4 20.6L0 41.6L-10.5 20.6L0 20.6Z';

  function slucajno(seme) { // uvek ista jelka
    return function () { seme = (seme * 16807) % 2147483647; return seme / 2147483647; };
  }

  function jelka(seme, id) {
    var r = slucajno(seme), boje = ['#08271C', '#0F3D2C', '#17563F', '#23704F', '#3A9168'], s = '';
    var redova = 15, vrh = 62, dno = 318;
    for (var i = 0; i < redova; i++) { // odozdo ka vrhu
      var t = i / (redova - 1), y = dno - t * (dno - vrh), w = 10 + 104 * Math.pow(1 - t, 0.92) * (i % 2 ? 0.9 : 1);
      var grana = Math.round(5 + 9 * (1 - t)), putevi = {}, sneg = '';
      for (var g = 0; g < grana; g++) {
        var u = grana === 1 ? 0 : (g / (grana - 1)) * 2 - 1;
        var ex = 130 + u * w, ey = y + 12 + 13 * (1 - Math.abs(u)) + r() * 5, sy = y - 20;
        for (var n = 0; n < 58; n++) {
          var f = 0.12 + 0.88 * r(), x = 130 + (ex - 130) * f, yy = sy + (ey - sy) * Math.pow(f, 1.5);
          var a = Math.atan2(ey - sy, ex - 130) + (r() - 0.5) * 2, l = 9 + r() * 8;
          var b = Math.min(4, Math.floor(f * 3.2 + r() * 1.7));
          (putevi[b] = putevi[b] || []).push('M' + x.toFixed(1) + ' ' + yy.toFixed(1) + 'l' + (l * Math.cos(a)).toFixed(1) + ' ' + (l * Math.sin(a) + 2).toFixed(1));
        }
        if (r() < 0.36) sneg += '<ellipse cx="' + (130 + (ex - 130) * 0.88).toFixed(1) + '" cy="' + (ey - 5).toFixed(1) + '" rx="' + (6 + r() * 6).toFixed(1) + '" ry="' + (2.4 + r() * 1.6).toFixed(1) + '" transform="rotate(' + (u * 24).toFixed(0) + ' ' + (130 + (ex - 130) * 0.88).toFixed(1) + ' ' + (ey - 5).toFixed(1) + ')"/>';
      }
      for (var k = 0; k < 5; k++) if (putevi[k]) s += '<path d="' + putevi[k].join('') + '" stroke="' + boje[k] + '" stroke-width="1.5"/>';
      s += '<g fill="#F4FAFF">' + sneg + '</g>';
    }
    // lampice
    var L = ['#FFD66B', '#FF6B5E', '#8FD0FF', '#FFF3D1'], lampice = '';
    for (var q = 0; q < 42; q++) {
      var ly = 96 + r() * 214, lw = 100 * Math.pow((ly - 62) / 256, 0.95), lx = 130 + (r() * 2 - 1) * lw * 0.92;
      var kas = (r() * 3).toFixed(2), gde = 'cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" fill="' + L[q % 4] + '"';
      lampice += '<g class="lampa" style="animation-delay:-' + kas + 's"><circle ' + gde + ' r="6.5" opacity=".28"/><circle ' + gde + ' r="2.5"/></g>';
    }
    // okačeni dijamanti: x, y, veličina, boja
    var D = [[130, 112, .82, 'z'], [104, 158, .9, 'b'], [157, 166, .92, 'z'], [80, 214, 1, 'z'], [130, 206, 1.02, 'b'], [181, 222, 1, 'b'], [56, 272, 1.06, 'b'], [106, 266, 1.1, 'z'], [155, 270, 1.1, 'z'], [205, 278, 1.06, 'z']];
    var ukrasi = D.map(function (d, m) {
      return '<g transform="translate(' + d[0] + ' ' + d[1] + ')"><g class="ukras" style="animation-delay:-' + (m * 0.37).toFixed(2) + 's">' +
        '<path d="M0 -9V1" stroke="#F3DFA8" stroke-width="1"/><circle cy="-1" r="2" stroke="#F3DFA8" stroke-width="1"/>' +
        '<g transform="scale(' + d[2] + ')"><path d="' + ZNAK + '" transform="translate(1.6 2.4)" fill="#04160F" opacity=".45"/>' +
        '<path d="' + ZNAK + '" fill="url(#' + id + d[3] + ')" stroke="' + (d[3] === 'z' ? '#8A5E16' : '#8FA9BA') + '" stroke-width=".7" stroke-linejoin="round"/></g></g></g>';
    }).join('');
    // zlatne perle oko jelke i pokloni ispod nje
    var perle = '', pokloni = '';
    if (BOGATO) {
      [[116, 28], [158, 47], [204, 68], [252, 88]].forEach(function (k, m) {
        var l = m % 2 ? 10 : 0, put = 'M' + (130 - k[1]) + ' ' + (k[0] + l) + 'Q' + (130 + (m % 2 ? -12 : 12)) + ' ' + (k[0] + 42) + ' ' + (130 + k[1]) + ' ' + (k[0] + 10 - l);
        perle += '<path d="' + put + '" transform="translate(.8 1.6)" stroke="#04160F" stroke-opacity=".45" stroke-width="4.200" stroke-dasharray=".1 5"/><path d="' + put + '" stroke="#E0A93A" stroke-width="4.200" stroke-dasharray=".1 5"/><path d="' + put + '" transform="translate(-.7 -.8)" stroke="#FFF0BE" stroke-width="1.500" stroke-dasharray=".1 5"/>';
      });
      // x, y, širina, visina, kutija, senka, traka
      [[30, 326, 46, 36, '#B3202C', '#7E0F1B', '#F2C24F'], [184, 322, 48, 40, '#003A5D', '#00263E', '#F2C24F'], [82, 336, 36, 27, '#F2C24F', '#BC8422', '#B3202C'], [142, 339, 34, 24, '#F4F7FA', '#C3D2DD', '#003A5D']].forEach(function (k) {
        var x = k[0], y = k[1], w = k[2], h = k[3], m = x + w / 2;
        pokloni += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + k[4] + '"/><rect x="' + (x + w * 0.72) + '" y="' + y + '" width="' + w * 0.28 + '" height="' + h + '" rx="2" fill="' + k[5] + '" opacity=".55"/>' +
          '<rect x="' + (x - 2) + '" y="' + (y - 1) + '" width="' + (w + 4) + '" height="8" rx="2" fill="' + k[4] + '" stroke="' + k[5] + '" stroke-width=".8"/>' +
          '<rect x="' + (m - 3) + '" y="' + (y - 1) + '" width="6" height="' + (h + 1) + '" fill="' + k[6] + '"/>' +
          '<path transform="translate(' + m + ' ' + (y - 1) + ')" d="M0 0C-4 -9 -14 -10 -13 -3C-12 2 -5 2 0 0ZM0 0C4 -9 14 -10 13 -3C12 2 5 2 0 0Z" fill="' + k[6] + '" stroke="#04160F" stroke-opacity=".25" stroke-width=".7"/>';
      });
    }
    // crvene kuglice i mašne
    var crveno = '';
    if (CRVENO) {
      [[112, 140], [150, 142], [92, 192], [170, 200], [118, 236], [146, 240], [72, 250], [192, 256], [84, 300], [131, 306], [180, 306], [34, 306], [226, 308]].forEach(function (k) {
        crveno += '<circle cx="' + (k[0] + 1) + '" cy="' + (k[1] + 1.6) + '" r="6" fill="#04160F" opacity=".4"/><circle cx="' + k[0] + '" cy="' + k[1] + '" r="6" fill="url(#' + id + 'c)"/><circle cx="' + (k[0] - 2) + '" cy="' + (k[1] - 2.2) + '" r="1.5" fill="#fff" opacity=".8"/>';
      });
      [[130, 84, .95], [128, 178, 1], [56, 232, .8], [205, 236, .8]].forEach(function (k) {
        crveno += '<g transform="translate(' + k[0] + ' ' + k[1] + ') scale(' + k[2] + ')" stroke="#7E0F1B" stroke-width=".7" stroke-linejoin="round">' +
          '<path d="M0 0L-9 17L-4.500 15.500L-2 19L2 3ZM0 0L9 17L4.500 15.500L2 19L-2 3Z" fill="#B3202C"/>' +
          '<path d="M0 0C-5 -9 -17 -10 -16.500 -1C-16 7 -6 6 0 0ZM0 0C5 -9 17 -10 16.500 -1C16 7 6 6 0 0Z" fill="#D92B3A"/><rect x="-3.400" y="-3.400" width="6.800" height="7" rx="2" fill="#B3202C"/></g>';
      });
    }
    return '<svg viewBox="0 0 260 372" fill="none" stroke-linecap="round" aria-hidden="true"><defs>' +
      '<linearGradient id="' + id + 'z" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3C6"/><stop offset=".45" stop-color="#F2C24F"/><stop offset="1" stop-color="#B57A1C"/></linearGradient>' +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#C6D9E6"/></linearGradient>' +
      '<radialGradient id="' + id + 'c" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF8A84"/><stop offset=".4" stop-color="#D92B3A"/><stop offset="1" stop-color="#7A0D18"/></radialGradient>' +
      '<radialGradient id="' + id + 's"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".85"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="130" cy="362" rx="92" ry="9" fill="#0A2A3C" opacity=".16"/><rect x="119" y="320" width="22" height="40" rx="3" fill="#5B3B24"/><path d="M125 322V358M133 322V358" stroke="#3F2817" stroke-width="2"/>' +
      s + pokloni + perle + lampice + crveno + ukrasi +
      '<circle class="sjaj" cx="130" cy="38" r="36" fill="url(#' + id + 's)"/><path d="' + ZNAK + '" transform="translate(130 4) scale(1.6)" fill="url(#' + id + 'z)" stroke="#8A5E16" stroke-width=".6" stroke-linejoin="round"/></svg>';
  }

  function pokreni() {
    var okvir = document.createElement('div');
    okvir.id = 'gembird-jelke';
    var koren = okvir.attachShadow({ mode: 'open' }); // stil sajta i ukrasa se ne mešaju
    koren.innerHTML = '<style>' +
      ':host{all:initial}*{box-sizing:border-box}' +
      '.sloj{position:fixed;inset:0;z-index:2147482000;pointer-events:none;overflow:hidden}' +
      'canvas{position:absolute;inset:0;width:100%;height:100%}' +
      '.jelka{position:absolute;bottom:0;width:var(--s)}.leva{left:4px}.desna{right:4px}' +
      'svg{display:block;width:100%;height:auto;overflow:visible}' +
      '.ukras{animation:njisi 3.4s ease-in-out infinite}' +
      '@keyframes njisi{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}' +
      '.lampa{animation:trepni 2.6s ease-in-out infinite}@keyframes trepni{0%,100%{opacity:1}50%{opacity:.3}}' +
      '.sjaj{animation:trepni 4s ease-in-out infinite}' +
      '.poruka{position:absolute;left:0;top:0;background:#003A5D;color:#fff;font:600 16px/22px Manrope,"Segoe UI",Arial,sans-serif;padding:10px 16px;border-radius:10px;opacity:0;transition:opacity .25s;white-space:nowrap}' +
      '.poruka.vidi{opacity:1}' +
      'button{position:absolute;left:8px;bottom:8px;min-height:32px;padding:0 12px;border:1px solid #B4C4D1;border-radius:16px;background:#fff;color:#003A5D;font:600 13px/18px Manrope,"Segoe UI",Arial,sans-serif;cursor:pointer;pointer-events:auto}' +
      'button.mali{left:4px;bottom:4px;width:30px;min-height:30px;padding:0;border-radius:50%;font-size:19px;line-height:26px}' +
      'button:hover{background:#EAF0F4}button:focus-visible{outline:3px solid #F0A500;outline-offset:2px}' +
      '.ugaseno .jelka,.ugaseno canvas,.ugaseno .poruka{display:none}' +
      '@media(max-width:767px){.sloj{display:none}}' +
      '@media print{.sloj{display:none}}' +
      '@media(prefers-reduced-motion:reduce){.ukras,.lampa,.sjaj{animation:none}canvas{display:none}}' +
      '</style><div class="sloj"><canvas></canvas>' +
      (STRANA !== 'desna' ? '<div class="jelka leva">' + jelka(77, 'gl') + '</div>' : '') +
      (STRANA !== 'leva' ? '<div class="jelka desna">' + jelka(4242, 'gd') + '</div>' : '') +
      '<div class="poruka" role="status"></div><button type="button"></button></div>';
    var sloj = koren.querySelector('.sloj'), dugme = koren.querySelector('button'), poruka = koren.querySelector('.poruka');
    var platno = koren.querySelector('canvas'), c = platno.getContext('2d'), pahulje = [], iskre = [], mis = { x: -999, y: -999 }, crtam = 0, tajmer;

    function mere() {
      var v = document.documentElement.clientWidth;
      sloj.style.setProperty('--s', Math.round(Math.max(120, Math.min(NAJVECA_JELKA, (v - SIRINA_SADRZAJA) / 2))) + 'px');
      platno.width = v; platno.height = innerHeight; // širina bez klizača, da se klik i slika poklope
    }
    var BOJE = [['#F2C24F', '#A8731A'], ['#F2C24F', '#A8731A'], ['#003A5D', '#003A5D'], ['#DCE8F0', '#7F9DB1']], znak = new Path2D(ZNAK);
    function nova(gore) { var z = BOGATO && PADA === 'dijamanti' && Math.random() < 0.35; return { z: z, x: Math.random() * platno.width, y: gore ? -40 : Math.random() * innerHeight, r: 1.2 + Math.random() * 2.4, d: (PADA === 'dijamanti' && !z) || (PADA === 'oba' && Math.random() < 0.5), k: 0.34 + Math.random() * 0.42, b: BOJE[Math.floor(Math.random() * BOJE.length)], v: 0.35 + Math.random() * 0.8, f: Math.random() * 6.28 }; }
    function korak() {
      c.clearRect(0, 0, platno.width, platno.height);
      for (var i = 0; i < pahulje.length; i++) {
        var p = pahulje[i]; p.y += KLIK_NA_DIJAMANTE && Math.hypot(p.x - mis.x, p.y + 12 - mis.y) < 80 ? p.v * 0.3 : p.v; p.f += 0.012; // uspori blizu miša, da se lakše uhvati p.x += Math.sin(p.f) * 0.35;
        if (p.y > innerHeight + 40) p = pahulje[i] = nova(true);
        if (p.d) { // Gembird dijamant, lagano se njiše dok pada
          c.save(); c.translate(p.x, p.y); c.rotate(Math.sin(p.f * 1.4) * 0.38);
          if (p.vrti > 0) { c.translate(0, 20.8 * p.k); c.rotate((1 - p.vrti) * 12.566); c.translate(0, -20.8 * p.k); p.vrti -= 0.018; }
          c.scale(p.k, p.k);
          c.globalAlpha = 0.85; c.fillStyle = p.b[0]; c.fill(znak); c.lineWidth = 1; c.strokeStyle = p.b[1]; c.stroke(znak); c.restore();
          continue;
        }
        if (p.z) { c.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(p.f * 4)); c.beginPath(); c.arc(p.x, p.y, p.r * 0.7, 0, 6.3); c.fillStyle = '#E0A93A'; c.fill(); c.globalAlpha = 1; continue; } // zlatni prah
        c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); // plavičast rub, da se vidi i na beloj pozadini
        c.fillStyle = 'rgba(255,255,255,.95)'; c.fill(); c.lineWidth = 0.8; c.strokeStyle = 'rgba(110,160,195,.6)'; c.stroke();
      }
      iskre = iskre.filter(function (z) { return z.t > 0; });
      iskre.forEach(function (z) {
        z.x += Math.cos(z.a) * z.v; z.y += Math.sin(z.a) * z.v + (1 - z.t); z.t -= 0.025;
        c.globalAlpha = Math.max(0, z.t); c.fillStyle = '#E8AE36'; c.beginPath(); c.arc(z.x, z.y, 2.6, 0, 6.3); c.fill(); c.globalAlpha = 1;
      });
      crtam = requestAnimationFrame(korak);
    }
    function sneg() {
      cancelAnimationFrame(crtam); crtam = 0;
      var radi = PADA !== 'nista' && BROJ > 0 && !mirno.matches && !document.hidden && !sloj.classList.contains('ugaseno') && innerWidth > 767;
      if (radi) { while (pahulje.length < BROJ) pahulje.push(nova()); korak(); }
    }
    function stanje(iskljuceno) {
      sloj.classList.toggle('ugaseno', iskljuceno);
      dugme.textContent = iskljuceno ? 'Uključi ukrase' : '\u00D7';
      dugme.title = iskljuceno ? 'Uključi ukrase' : 'Isključi ukrase';
      dugme.setAttribute('aria-label', dugme.title);
      dugme.className = iskljuceno ? '' : 'mali';
      sneg();
    }
    var ugaseno = false;
    try { ugaseno = localStorage.getItem(KLJUC) === '1'; } catch (e) {}
    dugme.onclick = function () {
      ugaseno = !ugaseno;
      try { localStorage.setItem(KLJUC, ugaseno ? '1' : '0'); } catch (e) {}
      stanje(ugaseno);
    };
    // Šta je na tom mestu: 'jelka', dijamant koji pada ili ništa
    function pogodak(x, y) {
      if (sloj.classList.contains('ugaseno') || innerWidth <= 767) return null;
      if (KLIK_NA_DIJAMANTE && crtam) for (var i = 0; i < pahulje.length; i++) {
        var p = pahulje[i];
        if (!p.z && Math.hypot(x - p.x, y - (p.y + 20.8 * p.k)) < 36) return p;
      }
      var j = koren.querySelectorAll('.jelka');
      for (var k = 0; k < j.length; k++) {
        var o = j[k].getBoundingClientRect(), u = (x - o.left) / o.width, v = (y - o.top) / o.height;
        if (v > 0 && v < 1 && Math.abs(u - 0.5) < 0.08 + v * 0.42) return 'jelka';
      }
      return null;
    }
    // Sluša klik na celoj strani, ali ga ne zaustavlja: linkovi i dugmad ispod ukrasa rade normalno.
    document.addEventListener('pointerdown', function (e) {
      if (!e.isTrusted || e.button !== 0 || e.target === okvir) return;
      var x = e.clientX, y = e.clientY, sta = pogodak(x, y); if (!sta) return;
      if (sta !== 'jelka') sta.vrti = 1;
      if (crtam) for (var i = 0; i < 16; i++) iskre.push({ x: x, y: y, a: i / 16 * 6.28, v: 1.5 + Math.random() * 2.5, t: 1 });
      poruka.textContent = PORUKA;
      var w = poruka.offsetWidth, h = poruka.offsetHeight, gore = y - h - 22;
      poruka.style.left = Math.max(8, Math.min(innerWidth - w - 8, x - w / 2)) + 'px';
      poruka.style.top = (gore < 8 ? y + 26 : gore) + 'px';
      poruka.classList.add('vidi');
      clearTimeout(tajmer); tajmer = setTimeout(function () { poruka.classList.remove('vidi'); }, 2600);
    }, true);
    var ruka = false;
    document.addEventListener('mousemove', function (e) { // pokazivač postaje ruka iznad ukrasa
      mis.x = e.clientX; mis.y = e.clientY;
      var nad = e.target !== okvir && !!pogodak(mis.x, mis.y);
      if (nad !== ruka) { ruka = nad; document.documentElement.style.cursor = nad ? 'pointer' : ''; }
    }, { passive: true });
    addEventListener('resize', function () { mere(); sneg(); });
    document.addEventListener('visibilitychange', sneg);
    mirno.addEventListener('change', sneg);
    document.body.appendChild(okvir);
    mere(); stanje(ugaseno);
  }
  if (document.body) pokreni(); else document.addEventListener('DOMContentLoaded', pokreni);
})();
