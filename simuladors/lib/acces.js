/* Adaptacions d'accés de les unitats interactives: mateix contingut i mateixa exigència, però més fàcil de llegir.
   Ús, al final del <body>: <script src="../lib/acces.js"></script>
   Els ajustos es desen només en aquest navegador. L'enllaç amb ?acces=1 obre la unitat amb els suports ja activats. */
(() => {
  const CLAU = 's4-acces', D = document, N = {mida: 0, espai: false, clau: false, guia: false, dades: false, demana: false};
  let E = {...N};
  try { Object.assign(E, JSON.parse(localStorage.getItem(CLAU)) || {}); } catch (e) { /* sense emmagatzematge */ }
  if (new URLSearchParams(location.search).get('acces') === '1') Object.assign(E, {mida: Math.max(1, E.mida), espai: true, clau: true});

  const css = D.createElement('style');
  css.textContent = `
#acB{position:fixed;right:14px;bottom:14px;z-index:60;width:56px;height:56px;border:2px solid #900;border-radius:50%;background:#fff;color:#900;font:700 22px "Helvetica Neue",Arial,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.3);cursor:pointer;transition:background .2s,color .2s,border-color .2s}
#acB:hover,#acB[aria-expanded=true]{background:#ae3232;color:#fff;border-color:#fff}
#acP{position:fixed;right:14px;bottom:82px;z-index:60;width:min(336px,calc(100vw - 28px));max-height:calc(100dvh - 100px);overflow:auto;background:#fff;color:#000;box-shadow:0 8px 34px rgba(0,0,0,.34);font:300 15px/1.25 "Helvetica Neue",Helvetica,Arial,sans-serif;transform-origin:100% 100%;animation:acO .28s cubic-bezier(.22,.9,.3,1)}
@keyframes acO{from{opacity:0;transform:translateY(18px) scale(.95)}}
#acP[hidden]{display:none}#acP *{box-sizing:border-box}#acP b{font-weight:700}
#acP header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 10px 9px 16px;background:#ae3232;color:#fff}#acP h2{margin:0;font-size:18px;line-height:1.12;font-weight:300;color:#fff}
#acP button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer}#acP button:focus-visible{outline:3px solid #0b5394;outline-offset:2px}
#acP svg{display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#acP .x{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%}#acP .x:hover{background:#fff;color:#900}#acP .x svg{width:17px;height:17px}
#acP .cos{padding:11px 16px 5px}#acP h3{margin:0 0 5px;font-size:14px;font-weight:700;color:#900}
#acP .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:0 0 12px}
#acP .g3 button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:66px;padding:6px 4px;background:#f3f3f3;font-size:13.500px;line-height:1.12;text-align:center;transition:background .2s,color .2s}
#acP .g3 button:hover{background:#fbe4e4}#acP .g3 button[aria-pressed=true],#acP .g3 button[aria-pressed=true]:hover{background:#ae3232;color:#fff;font-weight:700}
#acP .g3 i{display:grid;place-items:center;height:32px;margin-bottom:-2px;font-style:normal;font-weight:700;line-height:1;font-size:17px}#acP .g3 button:nth-child(2) i{font-size:24px}#acP .g3 button:nth-child(3) i{font-size:32px}
#acP .ops button{min-height:82px}#acP .ops button>span{display:grid;place-items:center;min-height:2.3em}#acP .ops svg{width:40px;height:32px;stroke-width:3.500}#acP .ops .m{stroke:#e0a800}#acP .ops [aria-pressed=true] .m{stroke:#ffd966}
#acP .ops button::after{content:"";position:absolute;right:6px;top:6px;width:17px;height:17px;border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 17 17'%3E%3Cpath d='M4.500 8.800l2.700 2.700 5.300-5.800' fill='none' stroke='%23900' stroke-width='2.400' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");transform:scale(0);transition:transform .22s}#acP .ops [aria-pressed=true]::after{transform:none}
#acP .veu{display:grid;grid-template-columns:50px minmax(0,1fr);align-items:center;gap:8px 12px;margin:0 -16px;padding:10px 16px;background:#fbe4e4}
#acP .veu>[data-veu]{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:#ae3232;color:#fff}#acP .veu>[data-veu]:hover{background:#900}
#acP [data-veu] svg{width:31px;height:31px}#acP [data-veu] .cx,#acP [data-veu] .stop{fill:currentColor}#acP [data-veu] .stop{display:none;width:26px;height:26px}#acP.llegint [data-veu] .stop{display:block}#acP.llegint [data-veu] .alt{display:none}
#acP .alt .o{animation:acV 2.1s ease-in-out infinite}#acP .alt .o2{animation-delay:.28s}@keyframes acV{0%,100%{opacity:.25}45%,65%{opacity:1}}
#acP .veu div{font-size:13.500px}#acP .veu div b{display:block;font-size:16px;line-height:1.15;color:#900}
#acP .pas2{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px}#acP .pas2 button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:36px;background:#fff;color:#900;font-size:14px}#acP .pas2 button:hover{background:#ae3232;color:#fff}#acP .pas2 svg{width:20px;height:20px}
#acP p{margin:2px 0 0;line-height:1.2}
#acP .zero{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:38px;margin:2px 0 0;color:#900}#acP .zero:hover{text-decoration:underline;text-underline-offset:3px}#acP .zero svg{width:18px;height:18px}
#acP .exe{margin:0 0 12px}#acP .exe[hidden],#acP .exe [hidden]{display:none!important}#acP .exe div{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:7px}#acP .exe button{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 9px;background:#f3f3f3;font-size:13.500px;line-height:1.15;text-align:left}#acP .exe button:hover{background:#fbe4e4}#acP .exe i{flex:none;width:20px;height:20px;border:2px solid #8a6d00;background:#ffe599 center/15px no-repeat}#acP .exe [data-on=demana] i{border-color:#1f4e9e;background-color:#cfe2f3}#acP .exe [aria-pressed=true],#acP .exe [aria-pressed=true]:hover{background:#ae3232;color:#fff;font-weight:700}#acP .exe [aria-pressed=true] i{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8l3.500 4L13 4' fill='none' stroke='%23000' stroke-width='3'/%3E%3C/svg%3E")}
body.ac-dades .vista .dd{padding:1px 4px;background:#ffe599;-webkit-box-decoration-break:clone;box-decoration-break:clone}body.ac-demana .vista .qd1{padding:1px 3px;background:#cfe2f3;border-bottom:2px solid #1f4e9e;-webkit-box-decoration-break:clone;box-decoration-break:clone}
@media(prefers-reduced-motion:reduce){#acP,#acP *,#acB{animation:none;transition:none}}
body.ac-m1 .vista{zoom:1.2}body.ac-m2 .vista{zoom:1.4}
body.ac-espai .vista :is(p,li,td,figcaption){line-height:1.85!important;letter-spacing:.02em;word-spacing:.08em}
body.ac-clau .vista :is(p,li,td) b:not(.kl b,.res){background:#ffe680;color:#000;box-shadow:0 0 0 2px #ffe680}
body.ac-guia .vista .ac-bloc:not(.ac-ara){opacity:.35}
.vista .ac-ara{outline:4px solid #c00;outline-offset:4px}
@media(max-width:700px){body:is(.ac-m1,.ac-m2) .vista .taula{display:block;overflow-x:auto}}
@media print{#acB,#acP{display:none!important}body[class*=ac-] .vista{zoom:1}}`;
  D.head.append(css);

  const b = D.createElement('button'), p = D.createElement('div');
  b.id = 'acB'; b.type = 'button'; b.textContent = 'Aa';
  b.setAttribute('aria-label', "Adaptacions d'accés"); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'acP');
  p.id = 'acP'; p.hidden = true; p.setAttribute('role', 'region'); p.setAttribute('aria-label', "Adaptacions d'accés");
  const ic = (d, c = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"${c ? ` class="${c}"` : ''}><path d="${d}"/></svg>`;
  p.innerHTML = `<header><h2>Posa-ho<br><b>a la teva manera</b></h2><button type="button" class="x" data-tanca aria-label="Tanca">${ic('M4 4l16 16M20 4 4 20')}</button></header>
<div class="cos"><h3>Mida de la lletra</h3>
<div class="g3" role="group" aria-label="Mida de la lletra"><button type="button" data-mida="0"><i aria-hidden="true">A</i>Normal</button><button type="button" data-mida="1"><i aria-hidden="true">A</i>Gran</button><button type="button" data-mida="2"><i aria-hidden="true">A</i>Molt gran</button></div>
<h3>Ajudes per llegir</h3>
<div class="g3 ops"><button type="button" data-on="espai"><svg viewBox="0 0 58 46" aria-hidden="true"><path d="M20 9h33M20 23h33M20 37h33M8 7v32M3.500 12 8 7l4.500 5M3.500 34 8 39l4.500-5"/></svg><span>Més espai entre línies</span></button>
<button type="button" data-on="clau"><svg viewBox="0 0 58 46" aria-hidden="true"><path class="m" stroke-width="11" d="M24 23h22"/><path d="M6 9h46M6 23h8M24 23h22M6 37h34"/></svg><span>Paraules clau</span></button>
<button type="button" data-on="guia"><svg viewBox="0 0 58 46" aria-hidden="true"><path opacity=".3" d="M10 5h38M10 41h38"/><path d="M4 13.500h50v19H4zM12 20h34M12 26h24"/></svg><span>Guia de lectura</span></button></div>
<div class="exe" hidden><h3>Ajudes per als exercicis</h3><div role="group" aria-label="Ajudes per als exercicis"><button type="button" data-on="dades"><i aria-hidden="true"></i>Destaca les dades</button><button type="button" data-on="demana"><i aria-hidden="true"></i>Destaca què es demana</button></div></div>
<div class="veu"><button type="button" data-veu aria-label="Llegeix en veu alta"><svg class="alt" viewBox="0 0 24 24" aria-hidden="true"><path class="cx" d="M3 9.500h3.500L11.500 5v14l-5-4.500H3z"/><path class="o" d="M14.800 9a4.200 4.200 0 0 1 0 6"/><path class="o o2" d="M17.600 6.200a8.200 8.200 0 0 1 0 11.600"/></svg><svg class="stop" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10H7z"/></svg></button><div><b data-tv>Escolta el text</b><p role="status">Pots tocar un paràgraf per començar des d'allà.</p></div>
<div class="pas2"><button type="button" data-mou="-1" aria-label="Paràgraf anterior">${ic('M6 15l6-6 6 6')}Anterior</button><button type="button" data-mou="1" aria-label="Paràgraf següent">${ic('M6 9l6 6 6-6')}Següent</button></div></div>
<button type="button" class="zero" data-zero>${ic('M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500')}Torna a la vista normal</button></div>`;
  D.body.append(p, b);
  const Q = s => p.querySelector(s), avis = t => { Q('p').textContent = t; };

  function pinta() {
    const c = D.body.classList;
    c.toggle('ac-m1', E.mida === 1); c.toggle('ac-m2', E.mida === 2);
    ['espai', 'clau', 'guia', 'dades', 'demana'].forEach(k => c.toggle('ac-' + k, E[k]));
    p.querySelectorAll('[data-mida]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.mida === E.mida));
    p.querySelectorAll('[data-on]').forEach(x => x.setAttribute('aria-pressed', E[x.dataset.on]));
    try { localStorage.setItem(CLAU, JSON.stringify(E)); } catch (e) { /* sense emmagatzematge */ }
  }

  /* L'apartat dels exercicis només surt a les pantalles que en tenen (.dd: dades, .qd1: què es demana) */
  function exercicis() {
    const v = D.querySelector('.vista:not([hidden])'), hi = s => !!(v && v.querySelector(s)), a = hi('.dd'), q = hi('.qd1');
    Q('.exe').hidden = !a && !q; Q('[data-on=dades]').hidden = !a; Q('[data-on=demana]').hidden = !q;
  }

  let ara = null, torn = 0, llegint = false;
  function blocs() {
    const v = D.querySelector('.vista:not([hidden])'); if (!v) return [];
    const tots = [...v.querySelectorAll('h2,h3,h4,p,li,td,figcaption')].filter(e => e.offsetParent && e.textContent.trim() && !e.closest('.tind,.segapt,.passos,.pan'));
    const l = tots.filter(e => !tots.some(o => o !== e && e.contains(o)));
    l.forEach(e => e.classList.add('ac-bloc'));
    return l;
  }
  function marca(e) { if (ara) ara.classList.remove('ac-ara'); ara = e; if (e) { e.classList.add('ac-ara'); e.scrollIntoView({block: 'center'}); } }
  function atura() { torn++; llegint = false; if (window.speechSynthesis) speechSynthesis.cancel(); p.classList.remove('llegint'); Q('[data-veu]').setAttribute('aria-label', 'Llegeix en veu alta'); Q('[data-tv]').textContent = 'Escolta el text'; }
  function mou(d) { const l = blocs(), i = l.indexOf(ara); marca(l[Math.min(l.length - 1, Math.max(0, i < 0 ? 0 : i + d))]); }
  function llegeix(e) {
    const veus = window.speechSynthesis ? speechSynthesis.getVoices() : [], veu = veus.find(v => v.lang.toLowerCase().startsWith('ca'));
    if (!veu) { atura(); avis('Aquest dispositiu no té cap veu en català.'); return; }
    if (!e) { atura(); return; }
    marca(e); const t = ++torn, u = new SpeechSynthesisUtterance(e.innerText); u.voice = veu; u.lang = veu.lang; u.rate = .9;
    u.onend = () => { if (t !== torn) return; const l = blocs(); llegeix(l[l.indexOf(e) + 1]); };
    llegint = true; p.classList.add('llegint'); Q('[data-veu]').setAttribute('aria-label', 'Atura la lectura'); Q('[data-tv]').textContent = 'Atura la lectura'; speechSynthesis.speak(u);
  }
  b.onclick = () => { exercicis(); p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); };
  D.addEventListener('click', e => { if (!p.hidden && !e.target.closest('#acP,#acB')) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); } });
  D.addEventListener('keydown', e => { if (e.key === 'Escape' && !p.hidden) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); b.focus(); } });
  p.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return; const d = x.dataset;
    if ('tanca' in d) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); b.focus(); return; }
    if (d.mida) E.mida = +d.mida;
    else if (d.on) { E[d.on] = !E[d.on]; if (d.on === 'guia') { if (E.guia) mou(0); else { atura(); marca(null); } } }
    else if (d.mou) { E.guia = true; mou(+d.mou); }
    else if ('veu' in d) { if (llegint) atura(); else { const l = blocs(); llegeix(l.includes(ara) ? ara : l[0]); } }
    else if ('zero' in d) { atura(); marca(null); E = {...N}; }
    pinta();
  });
  D.addEventListener('click', e => { if ((E.guia || llegint) && !e.target.closest('#acP,#acB,a,button,input,select,label')) { const l = blocs(), x = l.find(y => y.contains(e.target)); if (x) { if (llegint) { speechSynthesis.cancel(); llegeix(x); } else marca(x); } } });
  addEventListener('hashchange', () => { setTimeout(exercicis, 0); atura(); marca(null); if (E.guia) setTimeout(() => mou(0), 50); });
  if (window.speechSynthesis) speechSynthesis.getVoices();
  pinta();
})();
