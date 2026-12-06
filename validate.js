// Vérifie formats.json avant chaque mise à jour (la veille hebdomadaire le lance avant de pousser).
//   node validate.js
const fs = require('fs');
const KINDS = 'box big arrow circle neon type yellow stop count pause loading bars glitch notif chat call alert chart lock rewind rating poll comment versus moi loop lines views timer strike vote cine manga stamp memo mystery mute none caption band quoteme blackquote swap steps labels2 list pausegame hello letterbox cam digicam day'.split(' ');
const FAMS = 'viral montage son underdog question pop scene emotion process visuel'.split(' ');
const SOUNDS = 'whoosh whoosh2 impact impact2 glitch glitch2 shimmer riser boom braam tapestop rewind scratch shutter ping heartbeat reverse crackle typewriter pop static sub808 tick'.split(' ');
const j = JSON.parse(fs.readFileSync(__dirname + '/formats.json', 'utf8'));
const errs = [];
if (typeof j.version !== 'number') errs.push('version manquante');
const ids = new Set();
for (const h of j.hooks || []) {
  const w = (m) => errs.push(`${h.id || '?'} : ${m}`);
  if (!/^[a-z0-9-]{2,40}$/.test(h.id || '')) w('id invalide');
  if (ids.has(h.id)) w('id en double');
  ids.add(h.id);
  if (!h.name || h.name.length > 60) w('nom manquant ou trop long');
  if (!KINDS.includes(h.kind)) w(`dessin inconnu « ${h.kind} »`);
  if (!h.pool && !(Array.isArray(h.phrases) && h.phrases.length)) w('ni pool ni phrases');
  if ((h.phrases || []).some((p) => typeof p !== 'string' || p.length > 140)) w('phrase trop longue');
  if (h.fam && !FAMS.includes(h.fam)) w(`famille inconnue « ${h.fam} »`);
  for (const s of h.sfx || []) if (!SOUNDS.includes(s[0])) w(`son inconnu « ${s[0]} »`);
}
if ((j.hooks || []).length > 200) errs.push('plus de 200 hooks');
if (errs.length) {
  console.error(errs.join('\n'));
  process.exit(1);
}
console.log(`formats.json valide : ${(j.hooks || []).length} hooks, ${Object.keys(j.phrases || {}).length} groupes de phrases`);
