/* Objectif 600, l'appli : logique de l'application (les contenus du livre sont dans content.js et data/). */
(() => {
'use strict';
const D = window.O600;
const SUBS = [
  {k: 'ct', n: 'Compréhension de textes', ab: 'CT'}, {k: 'calc', n: 'Calcul', ab: 'CAL'},
  {k: 'ra', n: 'Raisonnement & argumentation', ab: 'R&A'}, {k: 'cm', n: 'Conditions minimales', ab: 'CM'},
  {k: 'expr', n: 'Expression', ab: 'EXP'}, {k: 'log', n: 'Logique', ab: 'LOG'}];
const SK = SUBS.map(s => s.k);
const LET = 'ABCDE';
const CMOPT = ['(1) seule suffit, (2) seule ne suffit pas', '(2) seule suffit, (1) seule ne suffit pas',
  '(1) et (2) suffisent ensemble, aucune ne suffit seule', 'Chacune suffit seule', 'Même ensemble, elles ne suffisent pas'];
const TARGETS = [
  {v: 280, l: 'Les autres écoles', d: 'à partir de 280 points, une base solide'},
  {v: 350, l: 'ESCP, EDHEC, EM Lyon, SKEMA', d: 'autour de 350 points'},
  {v: 380, l: 'ESSEC', d: 'idéalement au-delà de 380 points'},
  {v: 440, l: 'HEC', d: 'autour de 440 points'}];
const LEVELS = [[0, 'Recrue'], [150, 'Remplaçant'], [500, 'Titulaire'], [1200, 'Cadre de l\'équipe'], [2500, 'Capitaine'], [4500, 'International'], [7500, 'Légende du club']];
const JERSEYS = [
  {id: 'o600', n: 'Objectif 600', pat: 'sash', c: ['#0a2c4b', '#e85112', '#ffffff'], p: 0},
  {id: 'eclair', k: 'd', n: 'Éclair', pat: 'stripes', c: ['#0b6b3f', '#ffffff', '#ffd400'], p: 300},
  {id: 'volcan', n: 'Volcan', pat: 'sash', c: ['#1a1a1a', '#ff3d2e', '#ff3d2e'], p: 500},
  {id: 'lagon', k: 'd', n: 'Lagon', pat: 'halves', c: ['#1fb5c9', '#ffffff', '#0d3b66'], p: 800},
  {id: 'comete', n: 'Comète', pat: 'chevron', c: ['#2b2d8f', '#ffd400', '#ffd400'], p: 1200},
  {id: 'aurore', k: 'd', n: 'Aurore', pat: 'fade', c: ['#ff7a59', '#ffd400', '#7a1f3d'], p: 1600},
  {id: 'damier', k: 'd', n: 'Damier', pat: 'checks', c: ['#c8102e', '#ffffff', '#1a1a1a'], p: 2200},
  {id: 'mur', n: 'Mur', pat: 'hoops', c: ['#9be22d', '#1a1a1a', '#1a1a1a'], p: 3000},
  {id: 'retro', k: 'd', n: 'Rétro 90', pat: 'pinstripe', c: ['#f5f0e6', '#0b6b3f', '#0b6b3f'], p: 4000}];
const TROPHIES = [
  ['kick', 'Coup d\'envoi', 'Première bonne réponse.'], ['hat', 'Coup du chapeau', 'Trois bonnes réponses d\'affilée.'],
  ['ten', 'Série de dix', 'Dix bonnes réponses d\'affilée.'], ['cent', 'Centurion', 'Cent bonnes réponses.'],
  ['poly', 'Polyvalent', 'Une bonne réponse dans les six sous-tests le même jour.'], ['week', 'Assidu', 'Sept jours d\'affilée.'],
  ['diag', 'Détection', 'Diagnostic Test terminé.'], ['clean', 'Sans-faute', '15 sur 15 dans un sous-test chronométré.'],
  ['win', 'Objectif tenu', 'Un sous-test chronométré au niveau de votre objectif.'], ['full', 'Match complet', 'Un TAGE MAGE® Blanc entier en mode concours.'],
  ['pen', 'Tireur d\'élite', 'Cinq sur cinq aux tirs au but.'], ['video', 'Leçon retenue', 'Cinq erreurs corrigées en séance vidéo.'],
  ['shop', 'Collectionneur', 'Trois maillots au vestiaire.'], ['warm', 'Bien échauffé', 'Vingt points à un échauffement.']];
const IC = {
  club: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 3 3 6l2 4 2-1v11h10V9l2 1 2-4-5-3c-1 2-7 2-8 0z"/></svg>',
  train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.500 5h-5L8 10z"/></svg>',
  match: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14"/><circle cx="12" cy="12" r="2.500"/></svg>',
  locker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 10h6M15 14v2"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 20h8"/></svg>'};
const TABS = [['club', 'Club', IC.club], ['entrainement', 'Entraînement', IC.train], ['matchs', 'Matchs', IC.match], ['vestiaire', 'Vestiaire', IC.locker], ['palmares', 'Palmarès', IC.cup]];
const MACROS = {'\\f': '\\dfrac{#1}{#2}', '\\lsf': '\\textsf{#1}', '\\Sum': '\\sum\\limits_{#1}^{#2}', '\\qqetqq': '\\qquad\\text{et :}\\qquad',
  '\\qcarq': '\\quad\\text{car :}\\quad', '\\qqcarqq': '\\qquad\\text{car :}\\qquad', '\\qavecq': '\\quad\\text{avec :}\\quad',
  '\\vcol': '\\begin{pmatrix}#1\\end{pmatrix}', '\\euro': '\\text{€}', '\\v': '', '\\s': '', '\\textsuperscript': '^{\\text{#1}}', '\\mathscr': '\\mathcal{#1}'};

/* ---------- petits outils ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const view = $('#view');
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => dstr(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dstr(d); };
const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + pad(s % 60); };
const fr = n => String(n).replace('.', ',');
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
function shuffle(a, r) { r = r || Math.random; a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const pick = (a, r) => a[Math.floor((r || Math.random)() * a.length)];
const stars = n => '<span class="stars" aria-label="Difficulté ' + n + ' sur 3">' + '★'.repeat(n) + '<s>' + '★'.repeat(3 - n) + '</s></span>';

/* ---------- index des questions ---------- */
const IDX = D.idx.map(a => ({id: a[0], s: a[1], st: a[2], t: a[3]}));
const QI = new Map(IDX.map(q => [q.id, q]));
const TESTS = new Map(D.tests.map(t => [t.id, t]));
function srcLabel(tid) {
  const t = TESTS.get(tid);
  if (!t) return '';
  if (t.g === 'blanc') return 'TAGE MAGE® Blanc n°' + t.n;
  if (t.g === 'diag') return 'Diagnostic Test';
  return 'Entraînement ' + t.n;
}

/* ---------- état sauvegardé ---------- */
const KEY = 'o600.v1';
const def = () => ({v: 1, name: '', num: '10', jersey: 'o600', owned: ['o600'], target: 350, xp: 0, cr: 0, streak: 0, lastDay: '',
  day: {d: '', ok: 0}, h: {}, recent: {}, err: [], res: [], dr: {}, tro: {}, cur: null, ok: 0, fixed: 0, daySubs: {d: '', s: []}, best: 0});
let S = def();
try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v === 1) S = Object.assign(def(), r); } catch (e) { /* stockage indisponible : on joue sans sauvegarde */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* idem */ } };
if (S.lastDay && S.lastDay !== today() && S.lastDay !== yesterday()) S.streak = 0;

/* ---------- chargement des questions ---------- */
const PACK = {}, QS = {}, PAS = {}, FIG = {};
function loadPack(k) {
  if (!PACK[k]) {
    PACK[k] = fetch('data/' + k + '.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(a => {
      for (const r of a) { if (r.id) { r.s = k; QS[r.id] = r; } else if (r.pid) PAS[r.pid] = r; else if (r.f) FIG[r.f] = r; }
    }).catch(e => { PACK[k] = null; throw e; });
  }
  return PACK[k];
}
const need = ids => Promise.all([...new Set(ids.map(id => SK[QI.get(id).s]))].map(loadPack));
function withData(ids, fn) {
  view.innerHTML = '<p class="load">Préparation des questions…</p>';
  need(ids).then(fn).catch(() => {
    document.body.classList.remove('insession');
    view.innerHTML = '<div class="card"><h3>Questions indisponibles</h3><p class="sub">Les questions n\'ont pas pu être chargées. Vérifiez la connexion, puis réessayez.</p><p style="margin-top:12px"><button class="btn" data-act="tab" data-v="club">Retour au club</button></p></div>';
  });
}
function rich(root) {
  root.querySelectorAll('i-m').forEach(el => {
    if (el.dataset.r) return;
    el.dataset.r = 1;
    if (window.katex) { try { window.katex.render(el.textContent, el, {displayMode: el.hasAttribute('d'), throwOnError: false, strict: false, macros: Object.assign({}, MACROS)}); } catch (e) { /* formule laissée en clair */ } }
  });
  root.querySelectorAll('i-f').forEach(el => {
    if (el.dataset.r) return;
    el.dataset.r = 1;
    const f = FIG[el.getAttribute('k')];
    if (!f) return;
    el.dataset.w = f.w;
    el.innerHTML = f.svg || '<img alt="Figure de la question" src="data:image/png;base64,' + f.png + '">';
    if (f.w > 300) { el.setAttribute('data-act', 'zoom'); el.title = 'Toucher pour agrandir'; }
  });
  /* les figures d'une même question gardent la même échelle */
  const groups = new Map();
  root.querySelectorAll('i-f[data-w]').forEach(el => { const p = el.parentElement; (groups.get(p) || groups.set(p, []).get(p)).push(el); });
  groups.forEach((els, p) => {
    const avail = Math.max(240, (p.clientWidth || 340) - 16), maxW = Math.max(...els.map(e => +e.dataset.w));
    const sc = Math.min(1.35, avail / maxW);
    els.forEach(e => { e.style.width = Math.round(e.dataset.w * sc + 16) + 'px'; });
  });
  root.querySelectorAll('table.tb').forEach(t => { if (!t.parentElement.classList.contains('tw')) { const w = document.createElement('div'); w.className = 'tw'; t.replaceWith(w); w.appendChild(t); } });
}

/* ---------- maillots ---------- */
let jid = 0;
function jersey(j, name, num) {
  const id = 'jc' + (++jid), [a, b, c] = j.c;
  const shape = 'M62 16 22 40 4 88l32 12 10-24v130h108V76l10 24 32-12-18-48-40-24c-8 16-68 16-76 0z';
  let pat = '';
  if (j.pat === 'stripes') for (let x = 46; x < 160; x += 36) pat += `<rect x="${x + 18}" y="0" width="18" height="220" fill="${b}"/>`;
  else if (j.pat === 'sash') pat = `<path d="M30 220 150 0h40L70 220z" fill="${b}"/>`;
  else if (j.pat === 'halves') pat = `<rect x="100" y="0" width="110" height="220" fill="${b}"/>`;
  else if (j.pat === 'chevron') pat = `<path d="M30 70l70 44 70-44v26l-70 44-70-44z" fill="${b}"/>`;
  else if (j.pat === 'fade') pat = `<rect x="0" y="0" width="200" height="220" fill="url(#${id}g)"/>`;
  else if (j.pat === 'checks') for (let y = 0; y < 220; y += 27) for (let x = 0; x < 200; x += 27) { if (((x + y) / 27) % 2) pat += `<rect x="${x}" y="${y}" width="27" height="27" fill="${b}"/>`; }
  else if (j.pat === 'hoops') for (let y = 30; y < 220; y += 44) pat += `<rect x="0" y="${y}" width="200" height="22" fill="${b}"/>`;
  else if (j.pat === 'pinstripe') for (let x = 50; x < 160; x += 13) pat += `<rect x="${x}" y="0" width="2" height="220" fill="${b}"/>`;
  const dark = j.k !== 'd';
  const ink = dark ? '#ffffff' : '#10202e', halo = dark ? '#000a' : '#fffd';
  const nm = (name || '').toUpperCase().slice(0, 12);
  return `<svg viewBox="0 0 200 212" role="img" aria-label="Maillot ${esc(j.n)}"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` +
    `<g clip-path="url(#${id})"><rect width="200" height="220" fill="${a}"/>${pat}</g><path d="${shape}" fill="none" stroke="#0004" stroke-width="2"/><path d="M62 16c8 16 68 16 76 0" fill="none" stroke="${c}" stroke-width="7"/>` +
    (nm ? `<text x="100" y="82" text-anchor="middle" font-family="Big Shoulders Display,Arial Narrow,sans-serif" font-weight="900" font-size="${nm.length > 8 ? 17 : 22}" fill="${ink}" stroke="${halo}" stroke-width="3" paint-order="stroke" letter-spacing="1">${esc(nm)}</text>` : '') +
    `<text x="100" y="${nm ? 162 : 150}" text-anchor="middle" font-family="Big Shoulders Display,Arial Narrow,sans-serif" font-weight="900" font-size="84" fill="${ink}" stroke="${halo}" stroke-width="6" paint-order="stroke">${esc(num || '')}</text></svg>`;
}
const myJersey = () => jersey(JERSEYS.find(j => j.id === S.jersey) || JERSEYS[0], S.name, S.num);

/* ---------- gains, niveaux, trophées ---------- */
const level = xp => { let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++; return i; };
function toast(html, ms) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = IC.cup + '<span>' + html + '</span>';
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), ms || 2600);
}
function gain(cr, xp) {
  const l0 = level(S.xp);
  S.cr += cr; S.xp += xp;
  if (level(S.xp) > l0) toast('Nouveau statut : ' + LEVELS[level(S.xp)][1]);
  pills();
}
function award(id) {
  if (S.tro[id]) return;
  S.tro[id] = Date.now();
  const t = TROPHIES.find(x => x[0] === id);
  toast('Trophée : ' + t[1]);
}
function pills() { $('#pStreak').textContent = S.streak; $('#pCr').textContent = S.cr; }
/* enregistre une réponse dans l'historique ; renvoie les crédits gagnés */
function record(id, ok, opt) {
  const q = QI.get(id), k = SK[q.s], h = S.h[id] || [0, 0, 0, 0];
  h[ok ? 0 : 1]++; h[2] = Date.now(); h[3] = ok ? 1 : 0;
  S.h[id] = h;
  (S.recent[k] = S.recent[k] || []).push(ok ? 1 : 0);
  if (S.recent[k].length > 20) S.recent[k].shift();
  const i = S.err.indexOf(id);
  if (!ok && i < 0) S.err.push(id);
  if (ok && i >= 0 && opt && opt.fix) { S.err.splice(i, 1); S.fixed++; if (S.fixed >= 5) award('video'); }
  if (!ok) return 0;
  S.ok++;
  award('kick');
  if (S.ok >= 100) award('cent');
  if (S.daySubs.d !== today()) S.daySubs = {d: today(), s: []};
  if (!S.daySubs.s.includes(k)) S.daySubs.s.push(k);
  if (S.daySubs.s.length === 6) award('poly');
  return 5 * (q.st + 1);
}
function form() {
  const per = SK.map(k => { const a = S.recent[k] || []; return a.length >= 5 ? Math.round(60 * a.reduce((x, y) => x + y, 0) / a.length) : null; });
  const have = per.filter(x => x !== null);
  return {per, n: have.length, score: have.length >= 3 ? Math.round(10 * have.reduce((x, y) => x + y, 0) / have.length) : null};
}

/* ---------- vues ---------- */
let tab = 'club', vest = 'fiches';
const lib = {sub: 1, st: 0, n: 10};
function nav() {
  $('#tabs').innerHTML = TABS.map(t => `<button data-act="tab" data-v="${t[0]}" class="${t[0] === tab ? 'on' : ''}"${t[0] === tab ? ' aria-current="page"' : ''}>${t[2]}<span>${t[1]}</span></button>`).join('');
}
function show(t) {
  tab = TABS.some(x => x[0] === t) ? t : 'club';
  document.body.classList.remove('insession');
  nav(); pills();
  view.innerHTML = ({club: vClub, entrainement: vTrain, matchs: vMatch, vestiaire: vVest, palmares: vPalm})[tab]();
  rich(view);
  window.scrollTo(0, 0);
  if (location.hash !== '#' + tab) { try { history.replaceState(null, '', '#' + tab); } catch (e) { /* cadre sans historique */ } }
}
function gaugeHTML(score) {
  const pos = v => (100 * v / 600).toFixed(1) + '%';
  return '<div class="gauge" aria-hidden="true"><div class="track"></div>' + (score ? `<div class="fill" style="width:${pos(score)}"></div>` : '') +
    TARGETS.map(t => `<i class="tk${t.v === S.target ? ' aim' : ''}" style="left:${pos(t.v)}"></i>` + (t.v === S.target ? `<span class="tl aim" style="left:${pos(t.v)}">${t.v}</span>` : '')).join('') + '<span class="tl" style="left:0;transform:none">0</span><span class="tl" style="left:auto;right:0;transform:none">600</span></div>';
}
function vClub() {
  const f = form(), lv = level(S.xp), nx = LEVELS[lv + 1], base = LEVELS[lv][0];
  const tg = TARGETS.find(t => t.v === S.target) || TARGETS[1];
  const dayDone = S.day.d === today();
  const diagDone = S.res.some(r => r.kind === 'diag');
  let h = '<div class="stack"><section class="pitch"><div class="fj"><div class="jersey">' + myJersey() + '</div><div>' +
    `<div class="name">${S.name ? esc(S.name) : 'Votre fiche joueur'}</div><div class="lvl">${LEVELS[lv][1]}${nx ? ' · ' + (nx[0] - S.xp) + ' points avant « ' + nx[1] + ' »' : ''}</div>` +
    `<div class="bar"><i style="width:${nx ? Math.round(100 * (S.xp - base) / (nx[0] - base)) : 100}%"></i></div>` +
    '<p style="margin:10px 0 0"><button class="linkw" data-act="profile">' + (S.name ? 'Modifier le flocage et l\'objectif' : 'Floquer mon maillot et choisir mon objectif') + '</button></p></div></div>' +
    `<div class="score"><span class="big num">${f.score === null ? '---' : f.score}</span><span class="of">/ 600</span><span class="cap">Score de forme<br>${f.score !== null ? 'sur ' + f.n + ' sous-tests' : 'dès 3 sous-tests joués'}</span></div>` +
    gaugeHTML(f.score) +
    '<div class="stats">' + SUBS.map((s, i) => `<div class="stat">${s.ab}<b>${f.per[i] === null ? '–' : f.per[i]}</b><div class="bar"><i style="width:${f.per[i] === null ? 0 : Math.round(100 * f.per[i] / 60)}%"></i></div></div>`).join('') + '</div>' +
    `<p style="margin:12px 0 0;font-size:13.5px;color:#cfe0ef">Objectif : ${tg.v} points (${esc(tg.l)}).</p></section>`;
  if (S.cur) h += '<section class="card"><span class="tag o">En cours</span><h3 style="margin-top:8px">' + esc(S.cur.cfg.title) + '</h3><p class="sub">Vous avez quitté cette épreuve avant la fin. Le chronomètre reprend là où il s\'était arrêté.</p><p class="row" style="margin:12px 0 0"><button class="btn" data-act="resume">Reprendre</button><button class="btn ghost" data-act="dropcur">Abandonner</button></p></section>';
  h += '<section class="card"><span class="tag">Match du jour</span><h3 style="margin-top:8px">' + (dayDone ? 'Joué : ' + S.day.ok + ' sur 6' : 'Six questions, un sous-test à chaque fois') + '</h3><p class="sub">' +
    (dayDone ? 'Revenez demain pour entretenir votre série de ' + S.streak + ' jour' + (S.streak > 1 ? 's' : '') + '.' : 'Calcul, raisonnement, conditions minimales, expression, logique. Corrigé du livre après chaque réponse, 50 crédits à la clé.') + '</p>' +
    (dayDone ? '' : '<p style="margin:12px 0 0"><button class="btn wide" data-act="daily">Jouer le match du jour</button></p>') + '</section>';
  if (!diagDone) h += '<section class="card"><span class="tag">Pour commencer</span><h3 style="margin-top:8px">Diagnostic Test</h3><p class="sub">30 questions en 40 minutes, cinq par sous-test, pour situer votre niveau de départ.</p><p style="margin:12px 0 0"><button class="btn ghost wide" data-act="diag">Passer le Diagnostic Test</button></p></section>';
  if (S.err.length) h += `<section class="card"><span class="tag">Séance vidéo</span><h3 style="margin-top:8px">${S.err.length} question${S.err.length > 1 ? 's' : ''} à revoir</h3><p class="sub">Rejouez vos erreurs : une question sort de la liste dès que vous y répondez juste.</p><p style="margin:12px 0 0"><button class="btn ghost wide" data-act="video">Revoir mes erreurs</button></p></section>`;
  return h + '</div>';
}
function vTrain() {
  const chips = (key, arr) => '<div class="chips">' + arr.map(a => `<button class="chip${lib[key] === a[0] ? ' on' : ''}" data-act="lib" data-k="${key}" data-v="${a[0]}" aria-pressed="${lib[key] === a[0]}">${a[1]}</button>`).join('') + '</div>';
  const cnt = IDX.filter(q => (lib.sub < 0 ? q.s !== 0 : q.s === lib.sub) && (!lib.st || q.st === lib.st)).length;
  return '<div class="stack"><section class="card stack"><div><h2>Séance libre</h2><p class="sub">Le corrigé du livre s\'affiche après chaque réponse.</p></div>' +
    '<div><p class="lbl" style="margin-bottom:6px">Sous-test</p>' + chips('sub', SUBS.map((s, i) => [i, s.n]).concat([[-1, 'Mélange (hors compréhension)']])) + '</div>' +
    '<div><p class="lbl" style="margin-bottom:6px">Difficulté</p>' + chips('st', [[0, 'Toutes'], [1, '★'], [2, '★★'], [3, '★★★']]) + '</div>' +
    '<div><p class="lbl" style="margin-bottom:6px">Nombre de questions</p>' + chips('n', [[5, '5'], [10, '10'], [15, '15']]) + '</div>' +
    `<button class="btn wide" data-act="startlib"${cnt ? '' : ' disabled'}>Commencer</button><p class="note" style="margin:0">${cnt} question${cnt > 1 ? 's' : ''} disponible${cnt > 1 ? 's' : ''}. Les questions jamais vues sortent en premier.</p></section>` +
    '<section class="stack"><div><h2>Échauffements</h2><p class="sub">Soixante secondes sur un automatisme du cours. Record à battre.</p></div><div class="drill">' +
    DRILLS.map(d => `<button data-act="drill" data-v="${d.id}"><b>${d.n}</b><small>${d.d}</small><span class="best">${S.dr[d.id] ? 'Record : ' + S.dr[d.id] : 'À découvrir'}</span></button>`).join('') + '</div></section></div>';
}
let msrc = 'b1';
function vMatch() {
  const groups = [['b1', 'Blanc n°1'], ['b3', 'Blanc n°3'], ['b5', 'Blanc n°5'], ['e1', 'Entraînement 1'], ['e2', 'Entraînement 2'], ['e3', 'Entraînement 3'], ['e4', 'Entraînement 4']];
  const list = SK.map(k => TESTS.get(msrc + '-' + k)).filter(Boolean);
  const last = id => { const r = S.res.filter(x => x.ref === id).pop(); return r ? r.ok + ' sur ' + r.n : ''; };
  let h = '<div class="stack"><section class="card stack"><div><h2>Sous-test chronométré</h2><p class="sub">15 questions, 20 minutes, corrigés à la fin : les conditions du test.</p></div>' +
    '<div class="chips">' + groups.map(g => `<button class="chip${msrc === g[0] ? ' on' : ''}" data-act="msrc" data-v="${g[0]}" aria-pressed="${msrc === g[0]}">${g[1]}</button>`).join('') + '</div><div class="list">' +
    list.map(t => `<button class="item" data-act="match" data-v="${t.id}"><span><b>${SUBS[SK.indexOf(t.s)].n}</b><small>${t.q.length} questions${last(t.id) ? ' · dernier résultat : ' + last(t.id) : ''}</small></span><span class="go">Jouer</span></button>`).join('') + '</div>' +
    '<p class="note" style="margin:0">Les TAGE MAGE® Blancs n°8 et n°10 arrivent avec la prochaine mise à jour des contenus.</p></section>';
  h += '<section class="card"><h2>Tirs au but</h2><p class="sub">Cinq questions, un tir à chaque réponse, le chronomètre sur chaque ballon. Cinq sur cinq, et la série continue.</p><p style="margin:12px 0 0"><button class="btn wide" data-act="tab5">Tirer</button></p>' + (S.dr.tab ? `<p class="note" style="margin:8px 0 0">Meilleure série : ${S.dr.tab} but${S.dr.tab > 1 ? 's' : ''}.</p>` : '') + '</section>';
  h += '<section class="card stack"><div><h2>Mode concours</h2><p class="sub">Un TAGE MAGE® Blanc entier : six sous-tests de 20 minutes à la suite, score sur 600.</p></div><div class="list">' +
    [1, 3, 5].map(n => `<button class="item" data-act="concours" data-v="${n}"><span><b>TAGE MAGE® Blanc n°${n}</b><small>${TESTS.get('b' + n + '-ct') ? SK.reduce((a, k) => a + TESTS.get('b' + n + '-' + k).q.length, 0) : 90} questions · 2 heures${last('b' + n) ? ' · dernier score : ' + S.res.filter(x => x.ref === 'b' + n).pop().score : ''}</small></span><span class="go">Jouer</span></button>`).join('') +
    '</div></section>';
  h += '<section class="card"><h2>Diagnostic Test</h2><p class="sub">30 questions, cinq par sous-test, 6 minutes 40 chacun.</p><p style="margin:12px 0 0"><button class="btn ghost wide" data-act="diag">Passer le Diagnostic Test</button></p></section>';
  if (S.res.length) h += '<section class="card"><h2>Fiche résultats</h2><div class="list">' + S.res.slice(-12).reverse().map(r => `<div class="item"><span><b>${esc(r.title)}</b><small>${new Date(r.t).toLocaleDateString('fr-FR')} · ${r.ok} sur ${r.n}${r.sec ? ' · ' + mmss(r.sec) : ''}</small></span><span class="num" style="font-size:24px">${r.score !== undefined ? r.score : 4 * r.ok + '/' + 4 * r.n}</span></div>`).join('') + '</div></section>';
  return h + '</div>';
}
function vVest() {
  let h = '<div class="stack"><div class="seg">' + [['fiches', 'Fiches'], ['video', 'Séance vidéo'], ['shop', 'Boutique']].map(s => `<button data-act="vest" data-v="${s[0]}" class="${vest === s[0] ? 'on' : ''}" aria-pressed="${vest === s[0]}">${s[1]}</button>`).join('') + '</div>';
  if (vest === 'fiches') {
    const cats = [...new Set(D.fiches.map(f => f.cat))];
    h += cats.map(c => '<section class="stack" style="gap:8px"><h2>' + c + '</h2>' + D.fiches.filter(f => f.cat === c).map(f => `<details class="fc"><summary>${f.t}</summary><div class="rich">${f.h}</div></details>`).join('') + '</section>').join('');
  } else if (vest === 'video') {
    h += '<section class="card"><h2>Séance vidéo</h2>';
    if (!S.err.length) h += '<p class="sub">Aucune erreur en attente. Les questions manquées en séance ou en match s\'ajouteront ici.</p>';
    else {
      const by = SK.map(k => S.err.filter(id => SK[QI.get(id).s] === k).length);
      h += '<p class="sub">Une question sort de la liste dès que vous y répondez juste.</p><div class="sbars" style="margin:12px 0">' + SUBS.map((s, i) => by[i] ? `<div class="r"><span>${s.n}</span><b>${by[i]}</b></div>` : '').join('') + '</div><button class="btn wide" data-act="video">Revoir mes erreurs</button>';
    }
    h += '</section>';
  } else {
    h += '<section class="stack"><div><h2>Boutique</h2><p class="sub">Vos crédits : <b class="num">' + S.cr + '</b>. Le flocage est offert.</p></div><div class="shop">' + JERSEYS.map(j => {
      const own = S.owned.includes(j.id), on = S.jersey === j.id;
      return `<div class="it${on ? ' on' : ''}">${jersey(j, S.name, S.num)}<b>${j.n}</b>` + (on ? '<span class="tag o">Porté</span>' : own ? `<button class="btn sm ghost" data-act="wear" data-v="${j.id}">Porter</button>` : `<button class="btn sm" data-act="buy" data-v="${j.id}"${S.cr >= j.p ? '' : ' disabled'}>${j.p} crédits</button>`) + '</div>';
    }).join('') + '</div><button class="btn ghost wide" data-act="profile">Modifier le flocage</button></section>';
  }
  return h + '</div>';
}
function vPalm() {
  const f = form(), tot = Object.keys(S.h).length, okN = Object.values(S.h).filter(h => h[3]).length;
  const won = TROPHIES.filter(t => S.tro[t[0]]).length;
  return '<div class="stack"><section class="stack" style="gap:10px"><div><h2>Trophées</h2><p class="sub">' + won + ' sur ' + TROPHIES.length + '.</p></div><div class="tro">' +
    TROPHIES.map(t => `<div class="${S.tro[t[0]] ? 'won' : ''}">${IC.cup}<b>${t[1]}</b><small>${t[2]}</small></div>`).join('') + '</div></section>' +
    '<section class="card stack"><div><h2>Bilan</h2><p class="sub">' + tot + ' question' + (tot > 1 ? 's' : '') + ' vue' + (tot > 1 ? 's' : '') + ' sur ' + IDX.length + ', ' + okN + ' réussie' + (okN > 1 ? 's' : '') + ' à la dernière tentative.</p></div><div class="sbars">' +
    SUBS.map((s, i) => { const all = IDX.filter(q => q.s === i), seen = all.filter(q => S.h[q.id]).length; return `<div class="r"><span>${s.n}</span><b>${f.per[i] === null ? '–' : f.per[i]}<small style="font:500 12px var(--body);color:var(--soft)"> /60</small></b><div class="bar"><i style="width:${Math.round(100 * seen / all.length)}%"></i></div></div>`; }).join('') +
    '</div><p class="note" style="margin:0">La barre indique la part des questions déjà vues. La note sur 60 vient de vos 20 dernières réponses dans le sous-test.</p></section>' +
    '<section class="card stack"><div><h2>Votre objectif</h2><p class="sub">Les repères du livre, à manier avec prudence : chaque école exploite le score selon ses propres règles.</p></div><div class="list">' +
    TARGETS.map(t => `<button class="item" data-act="target" data-v="${t.v}" aria-pressed="${S.target === t.v}"><span><b>${t.l}</b><small>${t.d}</small></span><span class="go">${S.target === t.v ? 'Choisi' : t.v}</span></button>`).join('') + '</div></section>' +
    '<section class="card"><p class="note" style="margin:0 0 10px">Questions, corrigés et cours tirés d\'« Objectif 600 au TAGE MAGE® » d\'Antoine Lamy (Ellipses). Au programme : le Diagnostic Test, les entraînements par sous-test et les TAGE MAGE® Blancs n°1, 3 et 5, soit ' + IDX.length + ' questions. Votre progression est enregistrée dans ce navigateur.</p><button class="btn ghost sm" data-act="reset">Effacer ma progression</button></section></div>';
}

/* ---------- séances de questions ---------- */
let ses = null, timer = null;
function qBody(q, st) {
  /* st : {sel, locked, showCorr} */
  const qi = QI.get(q.id), reveal = st.locked;
  let h = `<div class="qmeta"><span class="tag">${SUBS[qi.s].n}</span>${stars(q.st)}<span class="qsrc">${srcLabel(q.t)} · Q${q.n}</span></div>`;
  if (q.cat || q.cs) h += `<p class="cons">${q.cat ? '<b>' + q.cat + '.</b> ' : ''}${q.cs || ''}</p>`;
  if (q.p && PAS[q.p]) h += `<details class="pas"${st.openPas ? ' open' : ''}><summary>${PAS[q.p].t}</summary><div class="ptxt rich">${PAS[q.p].h}</div></details>`;
  if (q.k === 'la') {
    h += '<table class="lg"><tbody>' + q.g.map(r => '<tr>' + r.map(c => c === '*' ? '<td class="st">?</td>' : c ? '<td class="c sf">' + c + '</td>' : '<td></td>').join('') + '</tr>').join('') + '</tbody></table>';
  } else h += '<div class="stem rich">' + q.q + '</div>';
  if (q.k === 'cm') h += '<ul class="infos"><li><b>(1)</b><span class="rich">' + q.i[0] + '</span></li><li><b>(2)</b><span class="rich">' + q.i[1] + '</span></li></ul>';
  const labels = q.k === 'cm' ? CMOPT : q.k === 'ls' ? ['', '', '', '', ''] : q.o;
  h += `<div class="opts${q.k === 'ls' ? ' letters' : ''}" role="group" aria-label="Réponses">` + labels.map((o, i) => {
    let c = 'opt';
    if (reveal) { if (i === q.a) c += ' ok'; else if (i === st.sel) c += ' ko'; } else if (i === st.sel) c += ' sel';
    return `<button class="${c}" data-act="opt" data-v="${i}"${reveal ? ' disabled' : ''} aria-pressed="${i === st.sel}"><span class="L">${LET[i]}</span>${q.k === 'ls' ? '' : '<span class="rich' + (q.k === 'la' ? ' sf' : '') + '">' + o + '</span>'}</button>`;
  }).join('') + '</div>';
  if (q.k === 'cm') h += '<button class="cmhelp" data-act="cmhelp">Rappel des cinq réponses</button>';
  if (st.showCorr) h += '<section class="corr rich"><h4>Corrigé</h4>' + (q.c.replace(/<[^>]+>/g, '').trim().length > 2 || q.c.includes('<i-') ? q.c : '<p>La bonne réponse est la réponse ' + LET[q.a] + ').</p>' + q.c) + '</section>';
  return h;
}
function sbar(title, sub, right, prog) {
  return `<div class="sbar"><button class="x" data-act="quit" aria-label="Quitter">✕</button><div class="mid">${title}<small>${sub}</small></div><div class="clock" id="clock">${right}</div><div class="prog"><i style="width:${prog}%"></i></div></div>`;
}
function startSession(cfg) {
  const ids = cfg.segs.flatMap(s => s.ids);
  document.body.classList.add('insession');
  withData(ids, () => {
    ses = {cfg, si: 0, i: 0, ans: {}, combo: 0, cr: 0, okN: 0, t0: Date.now(), used: 0, locked: false, end: 0};
    startSeg();
  });
}
function startSeg() {
  const seg = ses.cfg.segs[ses.si];
  ses.i = 0; ses.inter = false;
  clearInterval(timer);
  if (seg.sec) { ses.end = Date.now() + (ses.left || seg.sec) * 1000; ses.left = 0; timer = setInterval(tick, 500); }
  renderQ();
}
function tick() {
  const left = (ses.end - Date.now()) / 1000, c = $('#clock');
  if (c) { c.textContent = mmss(left); c.classList.toggle('low', left < 120); }
  if (left <= 0) { clearInterval(timer); toast('Temps écoulé.'); endSeg(); }
}
function renderQ(keepScroll) {
  const cfg = ses.cfg, seg = cfg.segs[ses.si], id = seg.ids[ses.i], q = QS[id], now = cfg.fb === 'now';
  const sel = ses.ans[id], y = window.scrollY;
  const prevPas = ses.i > 0 ? QS[seg.ids[ses.i - 1]].p : null;
  const st = {sel: sel === undefined ? -1 : sel, locked: now && ses.locked, showCorr: now && ses.locked, openPas: q.p && q.p !== prevPas && !ses.locked};
  let h = sbar(esc(cfg.title), (cfg.segs.length > 1 ? seg.name + ' · ' : '') + 'Question ' + (ses.i + 1) + ' sur ' + seg.ids.length, seg.sec ? mmss((ses.end - Date.now()) / 1000) : (ses.i + 1) + '/' + seg.ids.length, Math.round(100 * (ses.i + (ses.locked ? 1 : 0)) / seg.ids.length));
  h += '<div class="wrap q">' + qBody(q, st);
  if (now && ses.locked) {
    const ok = sel === q.a;
    h = h.replace('<section class="corr', `<div class="verdict ${ok ? 'ok' : 'ko'}" role="status">${ok ? 'But !' : 'Manqué. La bonne réponse était ' + LET[q.a] + ').'}<span class="g">${ok ? '+' + ses.lastGain + ' crédits' : ''}</span></div><section class="corr`);
  }
  h += '</div><div class="foot"><div class="in">';
  const last = ses.i === seg.ids.length - 1;
  if (now) h += ses.locked ? `<button class="btn" data-act="next">${last ? 'Terminer' : 'Question suivante'}</button>` : `<button class="btn" data-act="validate"${sel === undefined ? ' disabled' : ''}>Valider</button>`;
  else h += `<button class="btn ghost nav" data-act="prev" aria-label="Question précédente"${ses.i ? '' : ' disabled'}>‹</button><button class="btn ghost" data-act="grid">Grille</button><button class="btn" data-act="next">${last ? 'Terminer' : 'Suivante ›'}</button>`;
  h += '</div></div>';
  view.innerHTML = h;
  rich(view);
  window.scrollTo(0, keepScroll ? y : 0);
}
function selectOpt(i) {
  if (tabS) return tabShoot(i);
  if (!ses || ses.review) return;
  const seg = ses.cfg.segs[ses.si], id = seg.ids[ses.i];
  if (ses.cfg.fb === 'now' && ses.locked) return;
  ses.ans[id] = ses.ans[id] === i && ses.cfg.fb !== 'now' ? undefined : i;
  if (ses.ans[id] === undefined) delete ses.ans[id];
  if (ses.cfg.fb !== 'now') keepCur();
  renderQ(true);
}
function validate() {
  const seg = ses.cfg.segs[ses.si], id = seg.ids[ses.i], q = QS[id], ok = ses.ans[id] === q.a;
  ses.locked = true;
  let g = record(id, ok, {fix: true});
  if (ok) {
    ses.combo++; ses.okN++;
    if (ses.combo >= 3) award('hat');
    if (ses.combo >= 10) award('ten');
    g += Math.min(10, 2 * Math.max(0, ses.combo - 2));
    gain(g, g);
  } else { ses.combo = 0; gain(0, 2); }
  ses.lastGain = g; ses.cr += g;
  save();
  renderQ(true);
  const v = $('.verdict');
  if (v) v.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function next() {
  const seg = ses.cfg.segs[ses.si];
  if (ses.review) { if (ses.i < seg.ids.length - 1) { ses.i++; renderReview(); } else showResults(); return; }
  if (ses.i < seg.ids.length - 1) { ses.i++; ses.locked = false; renderQ(); return; }
  if (ses.cfg.fb === 'now') return finishNow();
  const blank = seg.ids.filter(id => ses.ans[id] === undefined).length;
  modal(`<h3>Terminer ${ses.cfg.segs.length > 1 ? 'ce sous-test' : 'l\'épreuve'} ?</h3><p class="sub">${blank ? blank + ' question' + (blank > 1 ? 's' : '') + ' sans réponse. Une absence de réponse ne retire aucun point : cochez toujours quelque chose.' : 'Toutes les questions ont une réponse.'}</p><div class="row"><button class="btn" data-act="endseg">Terminer</button><button class="btn ghost" data-act="mclose">Continuer</button></div>`);
}
function endSeg() {
  closeModal();
  const seg = ses.cfg.segs[ses.si];
  if (seg.sec) ses.used += Math.min(seg.sec, seg.sec - (ses.end - Date.now()) / 1000);
  clearInterval(timer);
  if (ses.si < ses.cfg.segs.length - 1) {
    ses.si++; ses.inter = true;
    const nx = ses.cfg.segs[ses.si];
    S.cur = {cfg: ses.cfg, si: ses.si, i: 0, ans: ses.ans, left: nx.sec, used: ses.used}; save();
    view.innerHTML = sbar(esc(ses.cfg.title), 'Sous-test ' + (ses.si + 1) + ' sur ' + ses.cfg.segs.length, '', Math.round(100 * ses.si / ses.cfg.segs.length)) +
      `<div class="wrap" style="padding-top:28px"><div class="card stack"><span class="tag" style="align-self:flex-start">Sous-test ${ses.si + 1}</span><h2>${nx.name}</h2><p class="sub">${nx.ids.length} questions, ${mmss(nx.sec).replace(':00', '')} minutes${nx.sec % 60 ? '' : ''}. Le sous-test précédent est clos : on ne revient pas en arrière, comme le jour du test.</p><button class="btn wide" data-act="startseg">Commencer</button></div></div>`;
    window.scrollTo(0, 0);
    return;
  }
  finishEnd();
}
function keepCur() {
  if (!ses || ses.cfg.fb === 'now' || ses.inter || ses.done) return;
  S.cur = {cfg: ses.cfg, si: ses.si, i: ses.i, ans: ses.ans, left: Math.max(1, Math.round((ses.end - Date.now()) / 1000)), used: ses.used};
  save();
}
function finishNow() {
  const cfg = ses.cfg, n = cfg.segs[0].ids.length;
  let bonus = 0, extra = '';
  if (cfg.mode === 'jour') {
    bonus = 50;
    if (S.day.d !== today()) {
      S.streak = (S.lastDay === yesterday() ? S.streak : 0) + 1;
      S.lastDay = today();
      S.day = {d: today(), ok: ses.okN};
      if (S.streak >= 7) award('week');
    }
    extra = `<p>Série en cours : ${S.streak} jour${S.streak > 1 ? 's' : ''}.</p>`;
  }
  gain(bonus, bonus);
  save();
  ses.results = {ok: ses.okN, n, per: null};
  document.body.classList.add('insession');
  view.innerHTML = sbar(esc(cfg.title), 'Séance terminée', '', 100) + '<div class="wrap stack" style="padding-top:18px">' +
    `<div class="board"><div class="team">Bonnes réponses</div><div class="sc">${ses.okN}<span> / ${n}</span></div><div class="res">${ses.okN === n ? 'Sans-faute' : ses.okN >= n * 0.7 ? 'Belle séance' : 'Séance terminée'}</div>${extra}<div class="kv"><div><b>+${ses.cr + bonus}</b>crédits</div><div><b>${S.cr}</b>en caisse</div><div><b>${S.err.length}</b>à revoir</div></div></div>` +
    '<button class="btn wide" data-act="tab" data-v="' + (cfg.mode === 'libre' ? 'entrainement' : 'club') + '">Continuer</button></div>';
  window.scrollTo(0, 0);
  ses.done = true;
}
function finishEnd() {
  const cfg = ses.cfg;
  S.cur = null;
  let ok = 0, n = 0, cr = 0;
  const per = cfg.segs.map(seg => {
    let o = 0;
    for (const id of seg.ids) { const good = ses.ans[id] === QS[id].a; cr += record(id, good, {fix: false}); if (good) o++; }
    ok += o; n += seg.ids.length;
    return o;
  });
  const res = {t: Date.now(), kind: cfg.mode, ref: cfg.ref, title: cfg.title, ok, n, sec: Math.round(ses.used)};
  const needOk = Math.ceil(n * S.target / 600);
  let bonus = 0;
  if (cfg.mode === 'concours') { res.score = Math.round(4 * ok * 5 / 3); bonus = 300; award('full'); }
  if (cfg.mode === 'diag') { res.score = Math.round(600 * ok / n); bonus = 100; award('diag'); }
  if (cfg.mode === 'match') { if (ok === n && n >= 15) award('clean'); if (ok >= needOk) { award('win'); bonus = 100; } }
  if (res.score !== undefined) S.best = Math.max(S.best || 0, res.score);
  S.res.push(res);
  if (S.res.length > 60) S.res.shift();
  gain(cr + bonus, cr + bonus);
  save();
  ses.results = {ok, n, per, need: needOk, gainCr: cr + bonus, res};
  ses.done = true;
  showResults();
}
function showResults() {
  const cfg = ses.cfg, R = ses.results, multi = cfg.segs.length > 1;
  ses.review = false;
  let h = sbar(esc(cfg.title), 'Résultat', '', 100) + '<div class="wrap stack" style="padding-top:18px"><div class="board">';
  if (multi) h += `<div class="team">Score ${cfg.mode === 'diag' ? 'estimé' : 'au TAGE MAGE®'}</div><div class="sc">${R.res.score}<span> / 600</span></div><div class="res">${R.res.score >= S.target ? 'Objectif atteint' : 'Objectif : ' + S.target}</div><p>${R.ok} bonnes réponses sur ${R.n}.${cfg.mode === 'concours' ? ' Total des points (' + 4 * R.ok + ') multiplié par 5/3.' : ''}</p>`;
  else h += `<div class="line"><div class="team">Vous</div><div class="sc">${R.ok}<span> – ${R.need}</span></div><div class="team">Objectif ${S.target}</div></div><div class="res">${R.ok >= R.need ? 'Victoire' : 'Défaite'}</div><p>${4 * R.ok} points sur ${4 * R.n}. Pour viser ${S.target}, il faut ${R.need} bonnes réponses sur ${R.n}.</p>`;
  h += `<div class="kv"><div><b>${R.ok}/${R.n}</b>bonnes réponses</div><div><b>${mmss(R.res.sec)}</b>temps utilisé</div><div><b>+${R.gainCr}</b>crédits</div></div></div>`;
  if (multi) h += '<div class="card"><h3>Par sous-test</h3><div class="sbars" style="margin-top:8px">' + cfg.segs.map((s, i) => `<div class="r"><span>${s.name}</span><b>${R.per[i]}/${s.ids.length}</b><div class="bar"><i style="width:${Math.round(100 * R.per[i] / s.ids.length)}%"></i></div></div>`).join('') + '</div></div>';
  h += '<div class="card"><h3>Revoir les corrigés</h3>' + cfg.segs.map((s, si) => (multi ? `<p class="lbl" style="margin:10px 0 0">${s.name}</p>` : '') + '<div class="grid15">' + s.ids.map((id, i) => `<button class="${ses.ans[id] === QS[id].a ? 'ok' : 'ko'}" data-act="rev" data-s="${si}" data-v="${i}" aria-label="Question ${i + 1}, ${ses.ans[id] === QS[id].a ? 'juste' : 'fausse'}">${i + 1}</button>`).join('') + '</div>').join('') + '</div>';
  h += '<button class="btn wide" data-act="tab" data-v="matchs">Retour aux matchs</button></div>';
  view.innerHTML = h;
  window.scrollTo(0, 0);
}
function renderReview() {
  const seg = ses.cfg.segs[ses.si], id = seg.ids[ses.i], q = QS[id], sel = ses.ans[id];
  ses.review = true;
  const prevPas = ses.i > 0 ? QS[seg.ids[ses.i - 1]].p : null;
  view.innerHTML = sbar(esc(ses.cfg.title), 'Corrigé · question ' + (ses.i + 1) + ' sur ' + seg.ids.length, sel === q.a ? '✓' : '✗', 100) + '<div class="wrap q">' +
    qBody(q, {sel: sel === undefined ? -1 : sel, locked: true, showCorr: true, openPas: false}).replace('<section class="corr', (sel === undefined ? '<div class="verdict ko">Sans réponse. La bonne réponse était ' + LET[q.a] + ').</div>' : '') + '<section class="corr') +
    `</div><div class="foot"><div class="in"><button class="btn ghost nav" data-act="prev" aria-label="Question précédente"${ses.i ? '' : ' disabled'}>‹</button><button class="btn ghost" data-act="results">Résultat</button><button class="btn" data-act="next"${ses.i === seg.ids.length - 1 ? ' disabled' : ''}>Suivante ›</button></div></div>`;
  rich(view);
  window.scrollTo(0, 0);
}
function quit() {
  if (drS) return endDrill(true);
  if (tabS) { tabS = null; clearInterval(timer); return show('matchs'); }
  if (!ses || ses.done) { ses = null; return show(tab); }
  if (ses.cfg.fb === 'now') { clearInterval(timer); ses = null; return show(tab); }
  modal('<h3>Quitter l\'épreuve ?</h3><p class="sub">Vos réponses sont gardées et le chronomètre s\'arrête : vous pourrez reprendre depuis le club.</p><div class="row"><button class="btn" data-act="quitok">Quitter</button><button class="btn ghost" data-act="mclose">Continuer</button></div>');
}
function gridModal() {
  const seg = ses.cfg.segs[ses.si];
  modal('<h3>Grille de réponses</h3><div class="grid15">' + seg.ids.map((id, i) => `<button class="${ses.ans[id] !== undefined ? 'a' : ''}${i === ses.i ? ' cur' : ''}" data-act="goto" data-v="${i}">${i + 1}</button>`).join('') + '</div><p class="note">Les cases pleines ont une réponse.</p><button class="btn ghost" data-act="mclose">Fermer</button>');
}

/* ---------- choix des questions ---------- */
function rankIds(ids) {
  const tier = id => { const h = S.h[id]; return !h ? 0 : h[3] ? 2 : 1; };
  return shuffle(ids).sort((a, b) => tier(a) - tier(b) || (S.h[a] ? S.h[a][2] - S.h[b][2] : 0));
}
function startLibre() {
  const cand = IDX.filter(q => (lib.sub < 0 ? q.s !== 0 : q.s === lib.sub) && (!lib.st || q.st === lib.st)).map(q => q.id);
  const title = lib.sub < 0 ? 'Séance mélangée' : SUBS[lib.sub].n;
  if (lib.sub === 0) {
    document.body.classList.add('insession');
    return withData(cand, () => {
      const byP = {};
      cand.forEach(id => { const p = QS[id].p || id; (byP[p] = byP[p] || []).push(id); });
      const groups = shuffle(Object.values(byP)).sort((a, b) => b.filter(id => !S.h[id]).length - a.filter(id => !S.h[id]).length);
      let ids = [];
      for (const g of groups) { if (ids.length >= lib.n) break; ids = ids.concat(g); }
      startSession({mode: 'libre', title, fb: 'now', segs: [{name: title, ids: ids.slice(0, Math.max(lib.n, 1)), sec: 0}]});
    });
  }
  let ids = rankIds(cand).slice(0, lib.n);
  if (lib.sub < 0) {
    ids = [];
    const per = [1, 2, 3, 4, 5].map(s => rankIds(cand.filter(id => QI.get(id).s === s)));
    for (let k = 0; ids.length < lib.n && k < 60; k++) { const a = per[k % 5]; if (a.length) ids.push(a.shift()); }
  }
  startSession({mode: 'libre', title, fb: 'now', segs: [{name: title, ids, sec: 0}]});
}
function startDaily() {
  const r = rng(hash('o600' + today()));
  const subs = [1, 2, 3, 4, 5, pick([1, 2, 3, 4, 5], r)];
  const used = new Set();
  const ids = subs.map(s => { const pool = IDX.filter(q => q.s === s && q.st <= 2 && !used.has(q.id)); const q = pick(pool, r); used.add(q.id); return q.id; });
  startSession({mode: 'jour', title: 'Match du jour', fb: 'now', segs: [{name: 'Match du jour', ids, sec: 0}]});
}
function startVideo() {
  if (!S.err.length) return;
  const ids = shuffle(S.err.filter(id => QI.has(id))).slice(0, 10);
  startSession({mode: 'video', title: 'Séance vidéo', fb: 'now', segs: [{name: 'Séance vidéo', ids, sec: 0}]});
}
function startMatch(tid) {
  const t = TESTS.get(tid), name = SUBS[SK.indexOf(t.s)].n;
  startSession({mode: 'match', ref: tid, title: srcLabel(tid) + ' · ' + name, fb: 'end', segs: [{name, ids: t.q, sec: Math.round(1200 * t.q.length / 15)}]});
}
function startConcours(n) {
  const segs = SK.map((k, i) => ({name: SUBS[i].n, ids: TESTS.get('b' + n + '-' + k).q, sec: 1200}));
  startSession({mode: 'concours', ref: 'b' + n, title: 'TAGE MAGE® Blanc n°' + n, fb: 'end', segs});
}
function startDiag() {
  const segs = SK.map((k, i) => ({name: SUBS[i].n, ids: TESTS.get('dg-' + k).q, sec: 400}));
  startSession({mode: 'diag', ref: 'dg', title: 'Diagnostic Test', fb: 'end', segs});
}
function resume() {
  const c = S.cur;
  if (!c) return;
  document.body.classList.add('insession');
  withData(c.cfg.segs.flatMap(s => s.ids), () => {
    ses = {cfg: c.cfg, si: c.si, i: 0, ans: c.ans || {}, combo: 0, cr: 0, okN: 0, used: c.used || 0, locked: false, left: c.left};
    startSeg();
    ses.i = Math.min(c.i || 0, ses.cfg.segs[ses.si].ids.length - 1);
    renderQ();
  });
}

/* ---------- tirs au but ---------- */
let tabS = null;
const TSEC = [0, 90, 75, 80, 45, 60];
const TPOS = [[-88, -92], [-88, -34], [0, -98], [88, -34], [88, -92]];
function startTab() {
  const cand = rankIds(IDX.filter(q => q.s !== 0 && q.st <= 2).map(q => q.id));
  const ids = [];
  for (const s of shuffle([1, 2, 3, 4, 5])) { const id = cand.find(x => QI.get(x).s === s && !ids.includes(x)); if (id) ids.push(id); }
  document.body.classList.add('insession');
  withData(cand.slice(0, 40).concat(ids), () => { tabS = {ids, pool: cand.filter(x => !ids.includes(x)), i: 0, res: [], cr: 0, shot: false}; renderTab(); });
}
function goalSVG() {
  let net = '';
  for (let x = 52; x < 270; x += 18) net += `<path d="M${x} 22V128" stroke="#fff3"/>`;
  for (let y = 38; y < 128; y += 18) net += `<path d="M44 ${y}H276" stroke="#fff3"/>`;
  return `<svg viewBox="0 0 320 170" aria-hidden="true">${net}<path d="M40 130V18h240v112" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M0 131h320" stroke="#fff8" stroke-width="2"/>` +
    '<g id="tabKeeper"><circle cx="160" cy="74" r="9" fill="#ffc83a"/><path d="M146 86h28l10 22-7 4-8-14v32h-18v-32l-8 14-7-4z" fill="#ffc83a"/></g>' +
    '<g id="tabBall"><circle cx="160" cy="152" r="10" fill="#fff" stroke="#10202e" stroke-width="2"/><path d="m160 146 5 4-2 6h-6l-2-6z" fill="#10202e"/></g></svg>';
}
function renderTab() {
  const T = tabS, id = T.ids[T.i], q = QS[id], qi = QI.get(id), sec = TSEC[qi.s];
  T.shot = false;
  view.innerHTML = sbar('Tirs au but', T.i < 5 ? 'Tir ' + (T.i + 1) + ' sur 5' : 'Mort subite · tir ' + (T.i + 1), '', Math.min(100, 20 * T.i)) +
    '<div class="wrap q"><div class="goal">' + goalSVG() + '<div class="dots">' + [0, 1, 2, 3, 4].map(i => `<i class="${T.res[i] === undefined ? '' : T.res[i] ? 'ok' : 'ko'}"></i>`).join('') + (T.i >= 5 ? `<span style="color:#fff;font:900 16px var(--disp)">+${T.res.length - 5}</span>` : '') + '</div></div>' +
    '<div class="tbar"><i id="tbar"></i></div><div id="tabQ">' + qBody(q, {sel: -1, locked: false, showCorr: false, openPas: false}) + '</div></div><div class="foot" id="tabFoot" hidden><div class="in"></div></div>';
  rich(view);
  window.scrollTo(0, 0);
  T.end = Date.now() + sec * 1000;
  clearInterval(timer);
  timer = setInterval(() => { const left = (T.end - Date.now()) / 1000, b = $('#tbar'); if (b) b.style.width = Math.max(0, 100 * left / sec) + '%'; if (left <= 0) tabShoot(-1); }, 200);
}
function tabShoot(i) {
  const T = tabS;
  if (!T || T.shot) return;
  T.shot = true;
  clearInterval(timer);
  const id = T.ids[T.i], q = QS[id], ok = i === q.a;
  T.res.push(ok);
  let g = record(id, ok, {fix: true});
  if (ok) { g += 5; gain(g, g); T.cr += g; } else gain(0, 2);
  save();
  window.scrollTo({top: 0, behavior: 'smooth'});
  const pos = TPOS[i < 0 ? 2 : i], ball = $('#tabBall'), keep = $('#tabKeeper');
  if (ok) { ball.style.transform = `translate(${pos[0]}px,${pos[1]}px) scale(.8)`; keep.style.transform = `translate(${pos[0] > 0 ? -70 : pos[0] < 0 ? 70 : 64}px,6px) rotate(${pos[0] > 0 ? -50 : 50}deg)`; keep.style.transformOrigin = '160px 100px'; }
  else { ball.style.transform = `translate(${pos[0] * 0.75}px,${Math.max(pos[1], -70)}px) scale(.8)`; keep.style.transform = `translate(${pos[0] * 0.75}px,${pos[1] < -60 ? -14 : 8}px)`; }
  const dots = view.querySelectorAll('.dots i');
  if (dots[T.i]) dots[T.i].className = ok ? 'ok' : 'ko';
  $('#tabQ').innerHTML = qBody(q, {sel: i, locked: true, showCorr: false, openPas: false}) +
    `<div class="verdict ${ok ? 'ok' : 'ko'}" role="status">${ok ? 'But !' : i < 0 ? 'Trop tard. Réponse ' + LET[q.a] + ').' : 'Arrêt du gardien. Réponse ' + LET[q.a] + ').'}<span class="g">${ok ? '+' + g + ' crédits' : ''}</span></div>` +
    '<details class="fc" style="margin-top:12px"><summary>Lire le corrigé</summary><div class="rich">' + q.c + '</div></details>';
  rich($('#tabQ'));
  const five = T.res.length >= 5, all = T.res.every(Boolean), over = five && (!all || !T.pool.length || !ok);
  const f = $('#tabFoot');
  f.hidden = false;
  f.firstElementChild.innerHTML = `<button class="btn" data-act="${over ? 'tabend' : 'tabnext'}">${over ? 'Résultat' : T.res.length === 5 ? 'Mort subite' : 'Tir suivant'}</button>`;
}
function tabNext() {
  const T = tabS;
  T.i++;
  if (T.i >= T.ids.length) T.ids.push(T.pool.shift());
  renderTab();
}
function tabEnd() {
  const T = tabS, goals = T.res.filter(Boolean).length;
  if (T.res.slice(0, 5).every(Boolean)) award('pen');
  S.dr.tab = Math.max(S.dr.tab || 0, goals);
  save();
  tabS = null;
  view.innerHTML = sbar('Tirs au but', 'Résultat', '', 100) + `<div class="wrap stack" style="padding-top:18px"><div class="board"><div class="team">Tirs au but</div><div class="sc">${goals}<span> / ${T.res.length}</span></div><div class="res">${goals >= 5 ? 'Séance parfaite' : goals >= 3 ? 'Qualifié' : 'Éliminé'}</div><div class="kv"><div><b>+${T.cr}</b>crédits</div><div><b>${S.dr.tab}</b>meilleure série</div><div><b>${S.err.length}</b>à revoir</div></div></div><button class="btn wide" data-act="tab5">Rejouer</button><button class="btn ghost wide" data-act="tab" data-v="matchs">Retour aux matchs</button></div>`;
  window.scrollTo(0, 0);
}

/* ---------- échauffements ---------- */
const near = (v, list) => { const o = shuffle([...new Set(list)].filter(x => x !== v && x > 0)).slice(0, 3); return shuffle(o.concat([v])); };
const mk = (small, big, opts, a, tip, five) => ({small, big, opts, a: opts.indexOf(a), tip, five});
const FRAC = [[1, 2, '50'], [1, 3, '≈ 33,3'], [2, 3, '≈ 66,7'], [1, 4, '25'], [3, 4, '75'], [1, 5, '20'], [2, 5, '40'], [3, 5, '60'], [4, 5, '80'], [1, 6, '≈ 16,7'], [5, 6, '≈ 83,3'], [1, 8, '12,5'], [3, 8, '37,5'], [5, 8, '62,5'], [7, 8, '87,5'], [1, 9, '≈ 11,1'], [1, 10, '10'], [1, 20, '5'], [1, 25, '4'], [1, 50, '2']];
const PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113];
const FALSEP = [[21, '3 × 7'], [27, '3 × 9'], [33, '3 × 11'], [39, '3 × 13'], [49, '7 × 7'], [51, '3 × 17'], [57, '3 × 19'], [63, '7 × 9'], [69, '3 × 23'], [77, '7 × 11'], [81, '9 × 9'], [87, '3 × 29'], [91, '7 × 13'], [93, '3 × 31'], [99, '9 × 11'], [111, '3 × 37'], [117, '9 × 13'], [119, '7 × 17'], [121, '11 × 11']];
const CONNCATS = Object.keys(D.conn).filter(c => !/spatiaux|temporels/.test(c));
const DRILLS = [
  {id: 'carres', n: 'Carrés et cubes', d: 'Les listes à connaître par cœur.', gen() {
    if (Math.random() < 0.3) { const n = 2 + Math.floor(Math.random() * 11), v = n * n * n; return mk('Cube', n + '³', near(v, [(n - 1) ** 3, (n + 1) ** 3, v + n * n, v - n * n, v + 10, v - 10]).map(String), String(v), `${n}³ = ${v}`); }
    const n = 11 + Math.floor(Math.random() * 10), v = n * n;
    if (Math.random() < 0.35) return mk('Racine carrée', '√' + v, near(n, [n - 1, n + 1, n - 2, n + 2, n + 10, n - 10]).map(String), String(n), `${n}² = ${v}`);
    return mk('Carré', n + '²', near(v, [v - 20, v + 20, (n - 1) * (n - 1), (n + 1) * (n + 1), v - 10, v + 10]).map(String), String(v), `${n}² = ${v}`);
  }},
  {id: 'frac', n: 'Fractions et pourcentages', d: 'Passer de l\'un à l\'autre sans calcul.', gen() {
    const f = pick(FRAC), rev = Math.random() < 0.4, others = shuffle(FRAC.filter(x => x !== f)).slice(0, 3);
    if (rev) return mk('Quelle fraction ?', f[2] + ' %', shuffle(others.concat([f])).map(x => x[0] + '/' + x[1]), f[0] + '/' + f[1], `${f[0]}/${f[1]} = ${f[2].replace('≈ ', '')} %`);
    return mk('Quel pourcentage ?', f[0] + '/' + f[1], shuffle(others.concat([f])).map(x => x[2] + ' %'), f[2] + ' %', `${f[0]}/${f[1]} = ${f[2].replace('≈ ', '')} %`);
  }},
  {id: 'div', n: 'Divisible ou pas ?', d: 'Les critères de divisibilité du cours.', gen() {
    const k = pick([3, 4, 6, 8, 9, 11, 3, 9, 4]), yes = Math.random() < 0.5;
    let n = k * (12 + Math.floor(Math.random() * 400));
    if (!yes) n += 1 + Math.floor(Math.random() * (k - 1));
    return mk('Divisible par ' + k + ' ?', String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u202f'), ['Oui', 'Non'], yes ? 'Oui' : 'Non', D.crit[k]);
  }},
  {id: 'prem', n: 'Premier ou pas ?', d: '91, 57 et leurs faux amis.', gen() {
    if (Math.random() < 0.5) { const p = pick(PRIMES); return mk('Nombre premier ?', String(p), ['Oui', 'Non'], 'Oui', p + ' n\'a pas d\'autre diviseur que 1 et lui-même.'); }
    const f = pick(FALSEP);
    return mk('Nombre premier ?', String(f[0]), ['Oui', 'Non'], 'Non', f[0] + ' = ' + f[1] + '.');
  }},
  {id: 'rang', n: 'Le rang des lettres', d: 'Avec la méthode EJOTY.', gen() {
    const r = 1 + Math.floor(Math.random() * 26), L = String.fromCharCode(64 + r), tip = 'E = 5, J = 10, O = 15, T = 20, Y = 25. ' + L + ' est la lettre de rang ' + r + '.';
    const rs = near(r, [r - 1, r + 1, r - 2, r + 2, r + 3, r - 3].filter(x => x >= 1 && x <= 26));
    if (Math.random() < 0.5) return mk('Rang dans l\'alphabet', L, rs.map(String), String(r), tip);
    return mk('Quelle lettre ?', 'Rang ' + r, rs.map(x => String.fromCharCode(64 + x)), L, tip);
  }},
  {id: 'genre', n: 'Un ou une ?', d: 'Les noms au genre mal connu.', gen() {
    const m = Math.random() < 0.5, w = pick(m ? D.genres.m : D.genres.f);
    return mk('Masculin ou féminin ?', w, ['Un', 'Une'], m ? 'Un' : 'Une', '« ' + w + ' » est un nom ' + (m ? 'masculin' : 'féminin') + '.');
  }},
  {id: 'conn', n: 'Le bon connecteur', d: 'Reconnaître le lien logique.', gen() {
    const cat = pick(CONNCATS), w = pick(D.conn[cat]);
    const others = shuffle(CONNCATS.filter(c => c !== cat && !D.conn[c].includes(w))).slice(0, 3);
    return mk('Quel lien exprime ce mot ?', '« ' + w + ' »', shuffle(others.concat([cat])), cat, '<b>' + cat + '</b> : ' + D.conn[cat].join(', ') + '.');
  }},
  {id: 'adjv', n: 'Participe ou adjectif ?', d: 'Fatiguant ou fatigant, précédant ou précédent.', gen() {
    const p = pick(D.adjv), adj = Math.random() < 0.55;
    return mk(adj ? 'L\'adjectif verbal (il s\'accorde)' : 'Le participe présent (invariable)', 'famille de « ' + p[2] + ' »', shuffle([p[0], p[1]]), adj ? p[1] : p[0], 'Participe présent : ' + p[0] + '. Adjectif verbal : ' + p[1] + '.');
  }},
  {id: 'verdict', n: 'Verdict express', d: 'Conditions minimales : la bonne lettre.', gen() {
    const x = Math.random() < 0.45, y = Math.random() < 0.45, z = Math.random() < 0.55;
    const a = x && y ? 3 : x ? 0 : y ? 1 : z ? 2 : 4;
    const t = v => v ? 'suffit' : 'ne suffit pas';
    return mk('Conditions minimales : quelle réponse ?', '<span class="vl">(1) seule ' + t(x) + '</span><span class="vl">(2) seule ' + t(y) + '</span>' + (x || y ? '' : '<span class="vl">ensemble, elles ' + (z ? 'suffisent' : 'ne suffisent pas') + '</span>'), LET.split(''), LET[a], '<b>' + LET[a] + ')</b> lorsque ' + D.cm[a], true);
  }}];
let drS = null;
function startDrill(id) {
  const d = DRILLS.find(x => x.id === id);
  document.body.classList.add('insession');
  drS = {d, score: 0, n: 0, end: Date.now() + 60000, paused: 0, item: null};
  clearInterval(timer);
  timer = setInterval(() => { if (drS.paused) return; const left = (drS.end - Date.now()) / 1000, c = $('#clock'); if (c) { c.textContent = mmss(left); c.classList.toggle('low', left < 10); } if (left <= 0) endDrill(); }, 250);
  drillNext();
}
function drillNext() {
  const R = drS;
  let it = R.d.gen();
  for (let k = 0; k < 5 && R.item && it.big === R.item.big; k++) it = R.d.gen();
  R.item = it; R.locked = false;
  view.innerHTML = sbar(R.d.n, 'Score : ' + R.score, mmss((R.end - Date.now()) / 1000), 0) + `<div class="wrap"><div class="dq"><small>${it.small}</small>${it.big}</div><div class="dopts${it.five ? ' five' : ''}">` + it.opts.map((o, i) => `<button data-act="dopt" data-v="${i}">${o}</button>`).join('') + '</div><div id="dtip"></div></div>';
  window.scrollTo(0, 0);
}
function drillAnswer(i) {
  const R = drS;
  if (!R || R.locked) return;
  R.locked = true; R.n++;
  const bs = view.querySelectorAll('.dopts button'), ok = i === R.item.a;
  bs[R.item.a].classList.add('ok');
  if (ok) { R.score++; setTimeout(() => { if (drS === R) drillNext(); }, 260); return; }
  bs[i].classList.add('ko');
  R.paused = Date.now();
  $('#dtip').innerHTML = '<div class="dtip rich">' + R.item.tip + '</div><p style="margin-top:12px"><button class="btn wide" data-act="dcont">Compris</button></p>';
  rich($('#dtip'));
}
function endDrill(aborted) {
  const R = drS;
  clearInterval(timer);
  drS = null;
  if (aborted) return show('entrainement');
  const best = S.dr[R.d.id] || 0, rec = R.score > best;
  if (rec) S.dr[R.d.id] = R.score;
  if (R.score >= 20) award('warm');
  gain(2 * R.score, 2 * R.score);
  save();
  view.innerHTML = sbar(R.d.n, 'Terminé', '', 100) + `<div class="wrap stack" style="padding-top:18px"><div class="board"><div class="team">${R.d.n}</div><div class="sc">${R.score}<span> pts</span></div><div class="res">${rec ? 'Nouveau record' : 'Record : ' + best}</div><div class="kv"><div><b>${R.n}</b>réponses</div><div><b>${R.n ? Math.round(100 * R.score / R.n) : 0} %</b>de réussite</div><div><b>+${2 * R.score}</b>crédits</div></div></div><button class="btn wide" data-act="drill" data-v="${R.d.id}">Rejouer</button><button class="btn ghost wide" data-act="tab" data-v="entrainement">Autres échauffements</button></div>`;
}

/* ---------- fenêtres ---------- */
function modal(html) { $('#modal').innerHTML = '<div class="modal" data-act="mbg"><div class="box2" role="dialog" aria-modal="true">' + html + '</div></div>'; }
function closeModal() { $('#modal').innerHTML = ''; }
function profileModal() {
  modal('<h3>Votre fiche joueur</h3><form id="fProfile" class="stack" style="gap:12px"><label for="fName">Nom floqué sur le maillot<input id="fName" maxlength="12" autocomplete="off" value="' + esc(S.name) + '" placeholder="12 lettres au plus"></label>' +
    '<label for="fNum">Numéro<input id="fNum" inputmode="numeric" maxlength="2" value="' + esc(S.num) + '"></label><div><p class="lbl" style="margin-bottom:6px">Objectif</p><div class="chips" id="fTarget">' +
    TARGETS.map(t => `<button type="button" class="chip${S.target === t.v ? ' on' : ''}" data-act="ftarget" data-v="${t.v}" aria-pressed="${S.target === t.v}">${t.v} · ${t.l}</button>`).join('') +
    '</div><p class="note" style="margin:8px 0 0">Repères du livre pour les admissions sur titres, à manier avec prudence.</p></div><div class="row"><button class="btn" type="submit">Enregistrer</button><button class="btn ghost" type="button" data-act="mclose">Annuler</button></div></form>');
}

/* ---------- actions ---------- */
const ACT = {
  tab: b => { ses = null; tabS = null; clearInterval(timer); show(b.dataset.v); },
  lib: b => { lib[b.dataset.k] = +b.dataset.v; show('entrainement'); },
  startlib: startLibre, daily: startDaily, video: startVideo, diag: startDiag, tab5: startTab, resume,
  dropcur: () => { S.cur = null; save(); show('club'); },
  msrc: b => { msrc = b.dataset.v; const y = window.scrollY; show('matchs'); window.scrollTo(0, y); },
  match: b => startMatch(b.dataset.v), concours: b => startConcours(+b.dataset.v),
  vest: b => { vest = b.dataset.v; show('vestiaire'); },
  drill: b => startDrill(b.dataset.v), dopt: b => drillAnswer(+b.dataset.v),
  dcont: () => { drS.end += Date.now() - drS.paused; drS.paused = 0; drillNext(); },
  opt: b => selectOpt(+b.dataset.v), validate, next,
  prev: () => { if (ses.i > 0) { ses.i--; ses.review ? renderReview() : renderQ(); } },
  grid: gridModal, goto: b => { closeModal(); ses.i = +b.dataset.v; renderQ(); },
  endseg: endSeg, startseg: () => startSeg(), quit,
  quitok: () => { closeModal(); keepCur(); clearInterval(timer); ses = null; show('club'); },
  rev: b => { ses.si = +b.dataset.s; ses.i = +b.dataset.v; renderReview(); },
  results: showResults, tabnext: tabNext, tabend: tabEnd,
  cmhelp: () => modal('<h3>Conditions minimales</h3><div class="rich"><p>Vous répondrez :</p><ul>' + D.cm.map((t, i) => '<li><b>' + LET[i] + ')</b> lorsque ' + t + '</li>').join('') + '</ul></div><button class="btn ghost" data-act="mclose">Fermer</button>'),
  zoom: b => { b.classList.toggle('zoom'); },
  mclose: closeModal, mbg: (b, e) => { if (e.target === b) closeModal(); },
  profile: profileModal,
  ftarget: b => { b.parentElement.querySelectorAll('.chip').forEach(c => { c.classList.toggle('on', c === b); c.setAttribute('aria-pressed', c === b); }); b.parentElement.dataset.v = b.dataset.v; },
  target: b => { S.target = +b.dataset.v; save(); const y = window.scrollY; show('palmares'); window.scrollTo(0, y); },
  wear: b => { S.jersey = b.dataset.v; save(); show('vestiaire'); },
  buy: b => { const j = JERSEYS.find(x => x.id === b.dataset.v); if (S.cr < j.p) return; S.cr -= j.p; S.owned.push(j.id); S.jersey = j.id; if (S.owned.length >= 3) award('shop'); save(); show('vestiaire'); toast('Maillot ' + j.n + ' débloqué.'); },
  reset: () => modal('<h3>Effacer votre progression ?</h3><p class="sub">Crédits, maillots, trophées et historique des réponses seront remis à zéro dans ce navigateur.</p><div class="row"><button class="btn" data-act="resetok">Effacer</button><button class="btn ghost" data-act="mclose">Annuler</button></div>'),
  resetok: () => { S = def(); save(); closeModal(); show('club'); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled) return;
  const f = ACT[b.dataset.act];
  if (f) f(b, e);
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id !== 'fProfile') return;
  S.name = $('#fName').value.trim().slice(0, 12);
  S.num = $('#fNum').value.replace(/\D/g, '').slice(0, 2);
  const t = +($('#fTarget').dataset.v || S.target);
  if (t) S.target = t;
  save(); closeModal(); show(tab);
});
window.addEventListener('hashchange', () => { if (!document.body.classList.contains('insession')) show(location.hash.slice(1)); });
document.addEventListener('visibilitychange', () => { if (document.hidden && ses && !ses.done) keepCur(); });

/* ---------- démarrage ---------- */
show(location.hash.slice(1) || 'club');
(async () => { for (const k of ['calc', 'expr', 'ra', 'cm', 'log', 'ct']) { try { await loadPack(k); } catch (e) { /* rechargé à la demande */ } } })();
})();
