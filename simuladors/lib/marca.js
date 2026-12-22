/* Logo de Juan Míguez a totes les unitats i simuladors. El carrega pantalla-completa.js.
   Està quiet i la femella bota només en passar-hi el ratolí o tocar-lo.
   Fitxer generat: es fa amb fes_marca.py a partir del logo de les portades. */
(function () {
  if (window.__marca) return;
  window.__marca = true;
  /* On va: 'cap' (a dalt, a la fila d'«Inici») o 'peu' (damunt de la llicència) */
  const LLOC = 'cap';
  /* Un simulador obert dins d'una altra pàgina d'aquesta web no repeteix el logo */
  try { if (window.self !== window.top && window.parent.location.origin === location.origin) return; } catch (e) {}
  const HTML = `<span class="logo-jm" role="img" aria-label="Juan Míguez, Tecnologia"><svg viewBox="0 0 116 88" aria-hidden="true"><path class="j" d="M27 35V64C27 74 21 80 11 80H6"/><path class="m" d="M44 88V35L64 35C74 35 79 37 82 41.5C85 37 90 35 97 35C110 35 116 42 116 54V88H100V56C100 51.5 98 49.5 94 49.5S88 51.5 88 56V88H72V56C72 51.5 70 49.5 66 49.5S60 51.5 60 56V88Z"/><g class="cua"><path d="M13.00 0.00L6.50 11.26L-6.50 11.26L-13.00 0.00L-6.50 -11.26L6.50 -11.26ZM-5.6 0a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z"/><path d="M13.00 0.00L6.50 11.26L-6.50 11.26L-13.00 0.00L-6.50 -11.26L6.50 -11.26ZM-5.6 0a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z"/></g><g class="femella" transform="translate(27 18.74)"><circle class="agafa" r="19"/><path d="M13.00 0.00L6.50 11.26L-6.50 11.26L-13.00 0.00L-6.50 -11.26L6.50 -11.26ZM-5.6 0a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z"/></g></svg><span aria-hidden="true"><b>Juan Míguez</b><em>Tecnologia</em></span></span>`;
  const CSS = `.logo-jm{--h:62px;position:relative;left:calc(var(--h)*.13);top:calc(var(--h)*-.078);display:inline-flex;align-items:flex-end;gap:calc(var(--h)*.2);margin:0;padding:0;border:0;background:none;color:#000;text-align:left;font:inherit;font-weight:300;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}.logo-jm svg{position:relative;z-index:1;display:block;height:var(--h);width:auto;flex:none;overflow:visible;pointer-events:none}.logo-jm .j{fill:none;stroke:currentColor;stroke-width:16}.logo-jm .m{fill:currentColor}.logo-jm .femella path,.logo-jm .cua path{fill:#cc0000;fill-rule:evenodd}.logo-jm .agafa{fill:transparent;pointer-events:auto;touch-action:none;cursor:grab}.logo-jm .agafa:active{cursor:grabbing}.logo-jm .cua path{opacity:0}.logo-jm span{display:flex;flex-direction:column;gap:calc(var(--h)*.081);line-height:1;letter-spacing:-.02em;white-space:nowrap;margin-bottom:calc(var(--h)*-.039)}.logo-jm b,.logo-jm em{position:relative}.logo-jm b{display:block;font-size:calc(var(--h)*.335)}.logo-jm em{font-style:normal;font-size:calc(var(--h)*.27);letter-spacing:-.01em}.logo-jm b i{display:inline-block;font-style:normal;white-space:pre;transform-origin:50% 85%}
.logo-jm{--h:46px;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:16px;flex:none;cursor:default}
.logo-jm b{font-weight:700}
@media(min-width:701px){.pc-fila:has(>.logo-jm):not(.logo-dalt),.pc-sola:has(>.logo-jm):not(.logo-dalt){display:grid;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr)}.pc-fila>:first-child{justify-self:start}.pc-fila>.logo-jm,.pc-sola>.logo-jm{grid-column:2}.pc-fila>.pc-barra,.pc-sola>.pc-barra{grid-column:3;flex-wrap:nowrap}}
.logo-dalt{flex-wrap:wrap}.logo-dalt>.logo-jm{order:-1;flex:1 0 100%;justify-content:center;margin:0 0 6px}
.marca-peu{box-sizing:border-box;width:100%;max-width:1180px;margin:0 auto;padding:26px clamp(18px,3vw,40px) 0}
.marca-peu+.llic-peu{padding-top:14px}
@media(max-width:700px){.logo-jm{--h:42px}.pc-fila:has(>.logo-jm),.pc-sola:has(>.logo-jm){flex-wrap:wrap}.pc-fila>.logo-jm,.pc-sola>.logo-jm{order:-1;flex:1 0 100%;justify-content:center;margin:0 0 6px}}
@media print{.logo-jm{--h:34px;print-color-adjust:exact;-webkit-print-color-adjust:exact}}`;
  function anima(el) {
  const quiet = matchMedia("(prefers-reduced-motion:reduce)");
  const q = s => el.querySelector(s), svg = q("svg"), llenc = document.createElement("canvas").getContext("2d");
  const base = n => { const m = document.createElement("i"); m.style.cssText = "display:inline-block;width:0;height:0"; n.append(m); const y = m.getBoundingClientRect().bottom; m.remove(); return y; };
  const alt = (n, l) => { const e = getComputedStyle(n); llenc.font = `${e.fontWeight} 400px ${e.fontFamily}`; return llenc.measureText(l).actualBoundingBoxAscent / 400 * parseFloat(e.fontSize); };
  /* Alinea el text amb les lletres sigui quina sigui la tipografia: el nom a dalt i «Tecnologia» a baix */
  const alinea = () => { const r = svg.getBoundingClientRect(), b = q("b"), t = q("em"); if (!r.height) return; b.style.top = t.style.top = "0px";
    b.style.top = r.top + r.height * 35 / 88 - (base(b) - alt(b, "M")) + "px"; t.style.top = r.bottom - base(t) + "px"; };
  alinea(); addEventListener("resize", alinea); document.fonts?.ready.then(alinea);
  if (quiet.matches) return;
  const  peca = q(".femella"), agafa = q(".agafa"), cua = [...q(".cua").children], nom = q("b"), R = 13, H = R * Math.cos(Math.PI / 6);
  /* Superfícies on bota la femella: j, dos arcs de la m i les lletres del nom.
     x i dalt en unitats del dibuix; s és quant cedeix en rebre el cop */
  nom.innerHTML = [...nom.textContent].map(l => `<i>${l}</i>`).join("");
  const dins = [...nom.children], S = [[27, 30], [62, 35], [98, 35]].map(([x, dalt]) => ({ x, dalt, s: 0, v: 0 }));
  let fi = 116;
  const mesura = () => {
    const r = svg.getBoundingClientRect(), k = 116 / r.width, y = base(nom) - r.top;
    S.length = 3;
    dins.forEach(n => { if (n.textContent === " ") return; const c0 = n.getBoundingClientRect(); S.push({ n, x: (c0.left + c0.width / 2 - r.left) * k, dalt: (y - alt(nom, n.textContent)) * k, s: 0, v: 0 }); });
    fi = S[S.length - 1].x + 4;
  };
  const prop = x => S.reduce((m, s, i) => Math.abs(s.x - x) < Math.abs(S[m].x - x) ? i : m, 0);
  const P = { x: 98, y: -60, vx: 0, vy: 0, a: 0, va: 0 }, rastre = [];
  let en = -1, ruta = [2, 1, 0], bot = null, ma = null, lliure = false, id = 0, abans = 0;

  const forma = () => {
    const [j, a, b] = S.map(s => s.s);
    q(".j").setAttribute("d", `M27 ${35 + j}V64C27 ${74 + j * .4} 21 80.5 11 ${80.5 - j * .5}L6 ${80.5 - j * .9}`);
    const buit = (x, s) => `V56C${x} ${51.5 + s * .6} ${x - 2} ${49.5 + s * .7} ${x - 6} ${49.5 + s * .7}S${x - 12} ${51.5 + s * .6} ${x - 12} 56V88`;
    q(".m").setAttribute("d", `M44 88V${35 + a * .5}L64 ${35 + a}C74 ${35 + a} 79 ${37 + a * .6} 82 ${41.5 + (a + b) * .2}C85 ${37 + b * .6} 90 ${35 + b} 97 ${35 + b}C110 ${35 + b} 116 ${42 + b * .6} 116 54V88H100${buit(100, b)}H72${buit(72, a)}Z`);
    for (let i = 3; i < S.length; i++) S[i].n.style.transform = S[i].s ? `scaleY(${1 - S[i].s * .035})` : "";
    peca.setAttribute("transform", `translate(${P.x} ${P.y}) rotate(${P.a})`);
    cua.forEach((c, i) => { const t = rastre[i ? 2 : 4], d = t ? Math.hypot(t[0] - P.x, t[1] - P.y) : 0; c.style.opacity = d > 5 ? (i ? .28 : .14) : 0; if (t) c.setAttribute("transform", `translate(${t[0]} ${t[1]}) rotate(${t[2]})`); });
  };
  const salta = i => { const s = S[i], d = Math.abs(s.x - P.x), h = Math.min(20, 9 + d * .16);
    /* Alçada del bot mesurada des del punt més alt; el temps surt de la gravetat */
    const y0 = P.y, y1 = s.dalt - H, cim = Math.min(y0, y1) - h, g = 900, t1 = Math.sqrt(2 * (y0 - cim) / g), t2 = Math.sqrt(2 * (y1 - cim) / g);
    bot = { i, g, T: t1 + t2, t: 0, x0: P.x, y0, vy: -g * t1, a0: P.a };
    /* Gira cap on va i cau sempre plana: múltiples de 60 graus */
    bot.a1 = (Math.round(P.a / 60) + Math.sign(s.x - P.x) * Math.max(1, Math.round(d / 22))) * 60; en = -1; };
  /* Distància del centre al punt més baix segons com està girada */
  const peu = a => R * Math.cos((30 - Math.abs(((a % 60) + 90) % 60 - 30)) * Math.PI / 180);
  /* En rebre el cop, la lletra sencera es pinta d'un color i torna a poc a poc al negre */
  const COLORS = ["#cc0000", "#f1c232", "#ea9999"], pintades = new Map();
  let torn = 0;
  const cop = (i, f) => { S[i].v += f; const n = S[i].n || q(i ? ".m" : ".j"), c = COLORS[torn++ % COLORS.length];
    pintades.get(n)?.cancel(); pintades.set(n, n.animate([{ color: c }, { color: c, offset: .6 }, { color: "#000" }], 2200)); };
  const pas = dt => {
    let viu = false;
    if (ma) { P.a += (ma.x - P.x) * dt * 60; P.x += (ma.x - P.x) * Math.min(1, dt * 28); P.y += (ma.y - P.y) * Math.min(1, dt * 28); viu = true; }
    else if (lliure) {
      P.vy += 1100 * dt; P.x += P.vx * dt; P.y += P.vy * dt; P.a += P.va * dt; viu = true;
      if (P.x < R || P.x > fi) { P.x = Math.max(R, Math.min(fi, P.x)); P.vx *= -.7; P.va *= -.7; }
      const i = prop(P.x), t = S[i].dalt - peu(P.a);
      if (P.vy > 0 && P.y >= t) { P.y = t; cop(i, Math.min(150, P.vy * .32)); P.vy *= -.55; P.vx *= .84; P.va = P.vx / R * 57; if (P.vy > -95) { lliure = false; ruta = i ? [0] : []; if (!i) salta(0); } }
    } else {
      if (!bot && ruta.length) salta(ruta.shift());
      if (bot) { bot.t = Math.min(bot.T, bot.t + dt); const u = bot.t / bot.T, x = bot.x0 + (S[bot.i].x - bot.x0) * u; P.a = bot.a0 + (bot.a1 - bot.a0) * u; P.x = x; P.y = bot.y0 + bot.vy * bot.t + bot.g * bot.t * bot.t / 2;
        if (u >= 1) { en = bot.i; bot = null; cop(en, 70); } viu = true; }
      else if (en >= 0) { P.x = S[en].x; P.y = S[en].dalt - H + S[en].s * (en < 3 ? 1 : .6); }
    }
    S.forEach(s => { if (!s.s && !s.v) return; s.v += (-520 * s.s - 13 * s.v) * dt; s.s = Math.max(-5, Math.min(9, s.s + s.v * dt)); if (Math.abs(s.s) + Math.abs(s.v) < .05) s.s = s.v = 0; else viu = true; });
    rastre.unshift([P.x, P.y, P.a]); rastre.length = Math.min(rastre.length, 6); if (rastre.some(t => Math.hypot(t[0] - P.x, t[1] - P.y) > 1)) viu = true;
    forma(); return viu || ruta.length > 0;
  };
  /* Bucle: s'atura sol quan res no es mou */
  const f = t => { const dt = Math.max(.001, Math.min(.03, (t - abans) / 1000)); abans = t; id = pas(dt) ? requestAnimationFrame(f) : 0; };
  const va = () => { if (!id) { abans = performance.now(); id = requestAnimationFrame(f); } };
  const ves = l => { ruta = l; va(); };
  const punt = e => { const r = svg.getBoundingClientRect(), k = 116 / r.width; return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k }; };

  /* Amb el ratolí, la femella va a la lletra que hi ha davall */
  el.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || ma || lliure) return; const p = punt(e); if (Math.hypot(p.x - P.x, p.y - P.y) < 19 && !bot) return; const i = prop(p.x), ara = ruta.length ? ruta[ruta.length - 1] : bot ? bot.i : en; if (i !== ara) ves([i]); });
  el.addEventListener("pointerleave", () => { if (!ma && !lliure && (en || bot || ruta.length)) ves([0]); });
  /* Agafar i llançar */
  let llançada = false;
  agafa.addEventListener("pointerdown", e => { e.preventDefault(); ma = { ...punt(e), t: e.timeStamp, x0: e.clientX, y0: e.clientY }; P.vx = P.vy = 0; bot = null; ruta = []; lliure = llançada = false; agafa.setPointerCapture(e.pointerId); va(); });
  agafa.addEventListener("pointermove", e => { if (!ma) return; const p = punt(e), dt = Math.max(.006, (e.timeStamp - ma.t) / 1000), lim = v => Math.max(-700, Math.min(700, v));
    P.vx = P.vx * .4 + lim((p.x - ma.x) / dt) * .6; P.vy = P.vy * .4 + lim((p.y - ma.y) / dt) * .6; ma = { ...ma, ...p, t: e.timeStamp }; if (Math.hypot(e.clientX - ma.x0, e.clientY - ma.y0) > 5) llançada = true; });
  const deixa = e => { if (!ma) return; if (e.timeStamp - ma.t > 90) P.vx = P.vy = 0; ma = null; if (llançada) { lliure = true; P.va = P.vx * 1.6; } else ruta = [0]; va(); };
  agafa.addEventListener("pointerup", deixa); agafa.addEventListener("pointercancel", deixa);
  /* Tocar el logo: volta sencera pel nom i cap a casa */
  el.addEventListener("click", () => { if (llançada) { llançada = false; return; } lliure = false; const n = S.length - 1; ves([1, 2, 3, 5, 7, 9, n, 8, 4, 2, 1, 0].filter(i => i <= n)); });

  mesura(); addEventListener("resize", mesura); document.fonts?.ready.then(mesura);
  P.x = 27; P.y = S[0].dalt - H; en = 0; ruta = []; forma();
}
  function posa() {
    const css = document.createElement('style');
    css.textContent = CSS;
    document.head.append(css);
    const t = document.createElement('template');
    t.innerHTML = HTML;
    const logo = t.content.firstChild, barra = document.querySelector('.pc-barra');
    if (LLOC === 'cap' && barra) barra.before(logo);
    else {
      const peu = document.createElement('div'), ll = document.querySelector('.llic-peu');
      peu.className = 'marca-peu';
      peu.append(logo);
      ll ? ll.before(peu) : document.body.append(peu);
    }
    /* Si els botons no deixen lloc per tenir-lo al mig, el logo va sol en una fila a dalt */
    const fila = logo.closest('.pc-fila,.pc-sola');
    const centra = () => {
      fila.classList.remove('logo-dalt');
      const f = fila.getBoundingClientRect(), l = logo.getBoundingClientRect();
      const desv = (l.left + l.right - f.left - f.right) / 2 - parseFloat(getComputedStyle(logo).left);
      fila.classList.toggle('logo-dalt', Math.abs(desv) > 2);
    };
    if (fila) { centra(); addEventListener('resize', centra); document.fonts?.ready.then(centra); }
    anima(logo);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', posa); else posa();
})();
