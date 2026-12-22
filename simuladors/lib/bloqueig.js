/* Bloqueig de pàgines des del panell de control (panell/).
   El carrega pantalla-completa.js a cada unitat i simulador; les portades el carreguen soles amb data-id.
   Identificador d'una pàgina: la seva ruta dins la web sense «.html» (p. ex. simuladors/s4/unitat-robotica).
   Portades: «index» (taller), «unitats» i «pau».
   Opcions de l'etiqueta: data-id, data-inici (on torna «Inici») i data-nomes-dades (no tapa la pàgina).

   Tapa la pàgina, però no xifra res: qui en sàpiga pot llegir el codi. No hi poseu solucions ni notes. */
(() => {
  if (window.Bloqueig) return;
  /* Adreça del servei (script de Google de panell/servei/Codi.gs). Buida: tot obert i cap consulta. */
  const SERVEI = 'https://script.google.com/macros/s/AKfycbwGZqPwq88sAoSf6uZIhtId2MBfeMOT8QL3LkXkXnwi3B2pE1vK3AerlwkoTADTJIKy/exec';

  /* Adreça completa: la còpia de la web (tecnologia-4eso) no té panell propi */
  const PANELL = 'https://juanmiguezobrero-160.github.io/Tecnologia/panell/';

  const meu = document.currentScript, op = meu.dataset, arrel = new URL('../../', meu.src);
  const id = op.id || decodeURIComponent(location.href.split(/[?#]/)[0].slice(arrel.href.length)).replace(/\.html$/, '');
  const MEM = 'web-bloqueig', SES = 'web-panell-sessio';
  const llegeix = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const escriu = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  let llista = SERVEI && Array.isArray(llegeix(MEM)) ? llegeix(MEM) : [];
  const professor = () => { const s = llegeix(SES); return !!s && s.fins > Date.now(); };
  const B = window.Bloqueig = {
    servei: SERVEI, id, SES, llegeix, escriu, professor,
    es: x => llista.includes(x),
    posa(nova) { llista = nova; escriu(MEM, nova); pinta(); document.dispatchEvent(new Event('bloqueig')); },
    /* Demana l'estat al servei. Si no respon, val l'últim que s'ha vist en aquest navegador. */
    async actualitza() {
      if (!SERVEI) return false;
      const c = new AbortController(), t = setTimeout(() => c.abort(), 10000);
      try {
        const r = await (await fetch(SERVEI, { signal: c.signal, cache: 'no-store' })).json();
        if (!Array.isArray(r.bloquejats)) return false;
        B.posa(r.bloquejats); return true;
      } catch (e) { return false; } finally { clearTimeout(t); }
    },
  };

  /* ---------- Pantalla de contingut bloquejat ---------- */
  const COLORS = { s2: ['#b45f06', '#fce5cd', '#e69138'], s3: ['#0b5394', '#c9daf8', '#3c78d8'], s4: ['#990000', '#f4cccc', '#cc0000'], b2: ['#134f5c', '#d0e0e3', '#45818e'] };
  const col = COLORS[(id.match(/\/(s2|s3|s4|b2)\//) || [])[1] || 's4'];
  let tapa = null, avis = null, amagats = [];
  function estils() {
    if (document.getElementById('bq-css')) return;
    const s = document.createElement('style'); s.id = 'bq-css';
    s.textContent = `
.bq-tapa{position:fixed;inset:0;z-index:2147483000;overflow:auto;display:grid;place-items:center;padding:20px;background:${col[1]};color:#000;font:300 18px/1.45 "Helvetica Neue",Helvetica,Arial,sans-serif}
.bq-caixa{box-sizing:border-box;width:min(560px,100%);background:#fff;border:2px solid #000;box-shadow:7px 7px 0 ${col[2]};padding:30px clamp(20px,5vw,38px) 34px}
.bq-caixa svg{display:block;width:64px;height:64px;color:${col[0]}}
.bq-caixa h1{margin:16px 0 8px;padding:0;border:0;background:none;font-size:clamp(28px,6vw,38px);line-height:1.05;letter-spacing:-.025em;font-weight:700;color:${col[0]};text-align:left}
.bq-caixa p{margin:0;font-size:18px}
.bq-botons{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.bq-botons>*{box-sizing:border-box;display:inline-flex;align-items:center;min-height:46px;padding:0 16px;border:2px solid #000;border-radius:0;background:#fff;color:#000;font:700 16px "Helvetica Neue",Helvetica,Arial,sans-serif;text-decoration:none;cursor:pointer;box-shadow:3px 3px 0 #000}
.bq-botons>:first-child{background:${col[0]};color:#fff}
.bq-botons>:active{transform:translate(3px,3px);box-shadow:none}
.bq-botons>:focus-visible{outline:3px solid #f1c232;outline-offset:2px}
.bq-caixa .bq-prof{margin-top:22px;font-size:15px}
.bq-prof a{color:#595959}
.bq-avis{position:fixed;left:12px;bottom:12px;z-index:2147483000;max-width:calc(100vw - 24px);box-sizing:border-box;background:#000;color:#fff;border:2px solid #fff;padding:9px 13px;font:700 14px/1.3 "Helvetica Neue",Helvetica,Arial,sans-serif}
@media print{.bq-avis{display:none}.bq-tapa{position:static}}`;
    document.head.append(s);
  }
  function pinta() {
    if ('nomesDades' in op || !document.body) return;
    const tancat = B.es(id), profe = professor();
    if (tancat && !profe && !tapa) {
      estils();
      tapa = document.createElement('div'); tapa.className = 'bq-tapa';
      tapa.innerHTML = `<div class="bq-caixa" role="alert"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M7 18h26v17H7zM12 18v-5a8 8 0 0116 0v5M20 24v5"/></svg>
        <h1>Encara no està obert</h1><p>El professor obrirà aquest contingut quan toqui a classe.</p>
        <div class="bq-botons"><button type="button">Torna-ho a provar</button>${op.inici ? '<a>Inici</a>' : ''}</div><p class="bq-prof"><a href="${PANELL}">Accés del professor</a></p></div>`;
      const b = tapa.querySelector('button'), a = tapa.querySelector('.bq-botons a');
      if (a) a.href = op.inici;
      b.addEventListener('click', async () => {
        b.disabled = true; b.textContent = 'Un moment…';
        const va = await B.actualitza();
        b.disabled = false; b.textContent = va ? 'Torna-ho a provar' : 'Sense connexió. Torna-ho a provar';
      });
      /* La resta de la pàgina desapareix, també per al teclat i per imprimir */
      amagats = [...document.body.children].filter(e => !/^(SCRIPT|STYLE)$/.test(e.tagName)).map(e => [e, e.style.getPropertyValue('display'), e.style.getPropertyPriority('display')]);
      amagats.forEach(([e]) => e.style.setProperty('display', 'none', 'important'));
      document.body.append(tapa);
      document.querySelectorAll('audio,video').forEach(m => m.pause());
    } else if ((!tancat || profe) && tapa) {
      tapa.remove(); tapa = null;
      amagats.forEach(([e, v, p]) => v ? e.style.setProperty('display', v, p) : e.style.removeProperty('display'));
      amagats = []; dispatchEvent(new Event('resize'));
    }
    if (tancat && profe && !avis) {
      estils();
      avis = document.createElement('div'); avis.className = 'bq-avis';
      avis.textContent = '🔒 Bloquejat per a l\'alumnat. Tu el veus perquè has entrat al panell.';
      document.body.append(avis);
    } else if (avis && !(tancat && profe)) { avis.remove(); avis = null; }
  }
  if (document.body) pinta(); else document.addEventListener('DOMContentLoaded', pinta);
  if (llista.length) document.dispatchEvent(new Event('bloqueig'));
  if (SERVEI && !('nomesDades' in op)) {
    B.actualitza();
    /* En tornar a la pestanya, com a molt una consulta per minut */
    let darrera = Date.now();
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - darrera > 60000) { darrera = Date.now(); B.actualitza(); } });
  }
  addEventListener('storage', e => { if (e.key === MEM || e.key === SES) { llista = llegeix(MEM) || []; pinta(); document.dispatchEvent(new Event('bloqueig')); } });
})();
