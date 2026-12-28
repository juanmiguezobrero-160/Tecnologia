/* Adaptacions d'accés de les unitats interactives: mateix contingut i mateixa exigència, però més fàcil de llegir.
   Ús, al final del <body>: <script src="../lib/acces.js"></script>
   Els ajustos es desen només en aquest navegador. L'enllaç amb ?acces=1 obre la unitat amb els suports ja activats. */
(() => {
  const CLAU = 's4-acces', D = document, N = {mida: 0, espai: false, clau: false, guia: false};
  let E = {...N};
  try { Object.assign(E, JSON.parse(localStorage.getItem(CLAU)) || {}); } catch (e) { /* sense emmagatzematge */ }
  if (new URLSearchParams(location.search).get('acces') === '1') Object.assign(E, {mida: Math.max(1, E.mida), espai: true, clau: true});

  const css = D.createElement('style');
  css.textContent = `
#acB{position:fixed;right:14px;bottom:14px;z-index:60;width:56px;height:56px;border:2px solid #000;border-radius:50%;background:#900;color:#fff;font:700 22px "Helvetica Neue",Arial,sans-serif;box-shadow:2px 2px 0 #000;cursor:pointer}
#acP{position:fixed;right:14px;bottom:80px;z-index:60;width:min(320px,calc(100vw - 28px));max-height:calc(100dvh - 100px);overflow:auto;background:#fff;color:#000;border:2px solid #000;box-shadow:4px 4px 0 #000;padding:14px;font:400 16px/1.35 "Helvetica Neue",Arial,sans-serif}
#acP[hidden]{display:none}#acP h2{margin:0 0 10px;font-size:18px;color:#900}
#acP button{min-height:44px;border:2px solid #000;background:#fff;color:#000;font:700 15px "Helvetica Neue",Arial,sans-serif;cursor:pointer;padding:6px 10px}
#acP button[aria-pressed=true]{background:#900;color:#fff}
#acP .f{display:flex;gap:6px;margin:0 0 8px}#acP .f>button{flex:1}#acP .t{display:block;width:100%;margin:0 0 8px;text-align:left}
#acP p{margin:4px 0 10px;font-size:15px}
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
  p.innerHTML = `<h2>Llegeix-ho a la teva manera</h2>
<div class="f" role="group" aria-label="Mida de la lletra"><button type="button" data-mida="0">Normal</button><button type="button" data-mida="1">Gran</button><button type="button" data-mida="2">Molt gran</button></div>
<button type="button" class="t" data-on="espai">Més espai entre línies</button>
<button type="button" class="t" data-on="clau">Paraules clau destacades</button>
<button type="button" class="t" data-on="guia">Guia de lectura</button>
<div class="f"><button type="button" data-mou="-1">▲ Anterior</button><button type="button" data-mou="1">▼ Següent</button></div>
<button type="button" class="t" data-veu>🔊 Llegeix en veu alta</button>
<p role="status">Toca un paràgraf per començar des d'allà.</p>
<button type="button" class="t" data-zero>Torna a la vista normal</button>`;
  D.body.append(p, b);
  const Q = s => p.querySelector(s), avis = t => { Q('p').textContent = t; };

  function pinta() {
    const c = D.body.classList;
    c.toggle('ac-m1', E.mida === 1); c.toggle('ac-m2', E.mida === 2);
    ['espai', 'clau', 'guia'].forEach(k => c.toggle('ac-' + k, E[k]));
    p.querySelectorAll('[data-mida]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.mida === E.mida));
    p.querySelectorAll('[data-on]').forEach(x => x.setAttribute('aria-pressed', E[x.dataset.on]));
    try { localStorage.setItem(CLAU, JSON.stringify(E)); } catch (e) { /* sense emmagatzematge */ }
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
  function atura() { torn++; llegint = false; if (window.speechSynthesis) speechSynthesis.cancel(); Q('[data-veu]').textContent = '🔊 Llegeix en veu alta'; }
  function mou(d) { const l = blocs(), i = l.indexOf(ara); marca(l[Math.min(l.length - 1, Math.max(0, i < 0 ? 0 : i + d))]); }
  function llegeix(e) {
    const veus = window.speechSynthesis ? speechSynthesis.getVoices() : [], veu = veus.find(v => v.lang.toLowerCase().startsWith('ca'));
    if (!veu) { atura(); avis('Aquest dispositiu no té cap veu en català.'); return; }
    if (!e) { atura(); return; }
    marca(e); const t = ++torn, u = new SpeechSynthesisUtterance(e.innerText); u.voice = veu; u.lang = veu.lang; u.rate = .9;
    u.onend = () => { if (t !== torn) return; const l = blocs(); llegeix(l[l.indexOf(e) + 1]); };
    llegint = true; Q('[data-veu]').textContent = '⏹ Atura la lectura'; speechSynthesis.speak(u);
  }
  b.onclick = () => { p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); };
  D.addEventListener('keydown', e => { if (e.key === 'Escape' && !p.hidden) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); b.focus(); } });
  p.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return; const d = x.dataset;
    if (d.mida) E.mida = +d.mida;
    else if (d.on) { E[d.on] = !E[d.on]; if (d.on === 'guia') { if (E.guia) mou(0); else { atura(); marca(null); } } }
    else if (d.mou) { E.guia = true; mou(+d.mou); }
    else if ('veu' in d) { if (llegint) atura(); else { const l = blocs(); llegeix(l.includes(ara) ? ara : l[0]); } }
    else if ('zero' in d) { atura(); marca(null); E = {...N}; }
    pinta();
  });
  D.addEventListener('click', e => { if ((E.guia || llegint) && !e.target.closest('#acP,#acB,a,button,input,select,label')) { const l = blocs(), x = l.find(y => y.contains(e.target)); if (x) { if (llegint) { speechSynthesis.cancel(); llegeix(x); } else marca(x); } } });
  addEventListener('hashchange', () => { atura(); marca(null); if (E.guia) setTimeout(() => mou(0), 50); });
  if (window.speechSynthesis) speechSynthesis.getVoices();
  pinta();
})();
