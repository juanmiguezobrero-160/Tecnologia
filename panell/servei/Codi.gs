/* Servei del panell de control (Google Apps Script).
   Desa quines pàgines estan bloquejades i comprova la contrasenya.
   La contrasenya NO va aquí: es posa a Configuració del projecte > Propietats de l'script,
   amb el nom CONTRASENYA i 10 caràcters o més. Es pot canviar allà mateix sense tornar a implementar res. */
const PROPS = PropertiesService.getScriptProperties();
const INTENTS = 10;            // intents fallits permesos cada 10 minuts
const HORES = 12, DIES = 30;   // durada de la sessió, normal i amb «Recorda'm»

function respon(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function llegeix(clau, buit) {
  try { return JSON.parse(PROPS.getProperty(clau)) || buit; } catch (e) { return buit; }
}

/* Públic: la llista de pàgines bloquejades */
function doGet() {
  return respon({ bloquejats: llegeix('BLOQUEJATS', []) });
}

function doPost(e) {
  let p;
  try { p = JSON.parse(e.postData.contents); } catch (err) { return respon({ error: 'peticio' }); }
  if (!p || typeof p !== 'object') return respon({ error: 'peticio' });
  const pany = LockService.getScriptLock();
  if (!pany.tryLock(15000)) return respon({ error: 'ocupat' });
  try {
    if (p.accio === 'entra') return respon(entra(p));
    const ara = Date.now(), sessions = llegeix('SESSIONS', {});
    if (typeof p.sessio !== 'string' || !Object.prototype.hasOwnProperty.call(sessions, p.sessio) || !(sessions[p.sessio] > ara)) return respon({ error: 'sessio' });
    if (p.accio === 'surt') {
      delete sessions[p.sessio];
      PROPS.setProperty('SESSIONS', JSON.stringify(sessions));
      return respon({ ok: true });
    }
    if (p.accio === 'desa') return respon(desa(p.canvis));
    return respon({ error: 'peticio' });
  } finally { pany.releaseLock(); }
}

function entra(p) {
  const bona = PROPS.getProperty('CONTRASENYA') || '';
  if (bona.length < 10) return { error: 'configura' };
  const memoria = CacheService.getScriptCache(), fallits = Number(memoria.get('fallits')) || 0;
  if (fallits >= INTENTS) return { error: 'espera' };
  if (p.contrasenya !== bona) {
    memoria.put('fallits', String(fallits + 1), 600);
    return { error: 'contrasenya' };
  }
  memoria.remove('fallits');
  const ara = Date.now(), fins = ara + (p.recorda ? DIES * 24 : HORES) * 3600000, sessio = Utilities.getUuid() + Utilities.getUuid();
  /* Es guarden només les sessions vives, com a molt les 20 més noves */
  const vives = Object.entries(llegeix('SESSIONS', {})).filter(s => s[1] > ara).slice(-19);
  PROPS.setProperty('SESSIONS', JSON.stringify(Object.fromEntries(vives.concat([[sessio, fins]]))));
  return { ok: true, sessio: sessio, fins: fins, bloquejats: llegeix('BLOQUEJATS', []) };
}

/* canvis: { "simuladors/s4/unitat-robotica": true (bloqueja) o false (obre), ... } */
function desa(canvis) {
  if (!canvis || typeof canvis !== 'object') return { error: 'peticio' };
  const llista = new Set(llegeix('BLOQUEJATS', []));
  Object.keys(canvis).forEach(id => {
    if (!/^[\w\/-]{1,100}$/.test(id)) return;
    if (canvis[id]) llista.add(id); else llista.delete(id);
  });
  const text = JSON.stringify([...llista]);
  if (text.length > 8500) return { error: 'ple' };  // límit de Google: 9 kB per propietat
  PROPS.setProperty('BLOQUEJATS', text);
  return { ok: true, bloquejats: [...llista] };
}
