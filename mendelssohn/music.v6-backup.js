// Music view: Ave Maria settings (Schubert, Mendelssohn) on the sphere with layered orbits and phonetic axes.

//<core>
// Each piece: notes as [midi|null, length in whole notes, syllable | -2 melisma | -1 rest]; bass as [midi, length].
// SYL rows: [syllable, onset consonants, vowel, coda consonants], approximate IPA.
const PIECES = {
  schubert: {
    title: 'Schubert, Ave Maria (D 839), bars 3–8', short: 'Schubert',
    caption: 'Bars 3–8, first verse.', lines: ['Line 1', 'Line 2', 'Line 3', 'Line 4'],
    vref: 70, bref: 34, whole: 4.4, flats: true, bassUp: 12, shells: [34, 46, 58, 70],   // B-flat major
    note: "Voice and piano bass. The words are Storck's German text, not the Latin prayer, in sung German pronunciation. Notes from the Mutopia Project engraving (public domain).",
    data: {"voice":[[70,0.375,0],[69,0.0625,1],[70,0.0625,2],[74,0.4375,3],[72,0.0625,-2],[70,0.25,4],[null,0.25,-1],[72,0.25,5],[70,0.0625,-2],[69,0.0625,-2],[67,0.0625,6],[69,0.0625,-2],[70,0.25,7],[null,0.125,-1],[74,0.125,8],[74,0.1875,9],[72,0.03125,10],[70,0.03125,-2],[69,0.0625,11],[67,0.0625,12],[74,0.0625,13],[76,0.0625,14],[74,0.25,15],[73,0.1875,16],[69,0.0625,17],[72,0.1875,18],[70,0.0625,19],[69,0.041667,20],[72,0.041667,-2],[74,0.041667,21],[75,0.041667,22],[72,0.041667,-2],[69,0.041667,23],[70,0.375,24],[74,0.0625,25],[72,0.0625,-2],[72,0.1875,26],[69,0.0625,27],[67,0.041667,28],[71,0.041667,-2],[74,0.041667,29],[77,0.041667,30],[74,0.041667,-2],[71,0.041667,31],[72,0.291667,32],[67,0.041667,-2],[69,0.041667,-2],[70,0.041667,-2],[69,0.041667,-2],[67,0.041667,-2],[65,0.25,33],[null,0.125,-1],[null,0.125,-1]],"bass":[[34,0.25],[31,0.25],[29,0.25],[29,0.25],[31,0.25],[31,0.25],[27,0.25],[29,0.25],[34,0.25],[34,0.25],[34,0.25],[34,0.25],[33,0.25],[33,0.25],[30,0.25],[30,0.25],[31,0.25],[31,0.25],[33,0.25],[38,0.25],[36,0.25],[36,0.25],[41,0.25],[41,0.25]]},
    syl: [["A","","aː",""],["ve","v","e",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""],["Jung","j","ʊ","ŋ"],["frau","f r","aʊ",""],["mild,","m","ɪ","l t"],
["Er","","ɛ","r"],["hö","h","øː",""],["re","r","ə",""],["ei","","aɪ",""],["ner","n","ə","r"],["Jung","j","ʊ","ŋ"],["frau","f r","aʊ",""],["Fle","f l","eː",""],["hen,","","ə","n"],
["Aus","","aʊ","s"],["die","d","iː",""],["sem","z","ə","m"],["Fel","f","ɛ","l"],["sen","z","ə","n"],["starr","ʃ t","a","r"],["und","","ʊ","n t"],["wild","v","ɪ","l t"],
["Soll","z","ɔ","l"],["mein","m","aɪ","n"],["Ge","g","ə",""],["bet","b","eː","t"],["zu","ts","uː",""],["dir","d","iː","r"],["hin","h","ɪ","n"],["we","v","eː",""],["hen.","","ə","n"]],
    phrases: [0, 8, 17, 25]
  },
  mendelssohn: {
    title: 'Mendelssohn, Ave Maria (Op. 23 No. 2), bars 1–14', short: 'Mendelssohn',
    caption: 'Bars 1–14, the opening.', lines: ['A–ve (solo)', 'A–ve (choir)', 'Ave Maria', 'gratia plena', 'ave', 'Ave Maria!'],
    vref: 57, bref: 45, whole: 3.0, flats: false, bassUp: 0, shells: [33, 45, 57, 69],   // A major, 6/8
    note: 'Tenor I (the solo, with the choir answer in bars 4–6), and as bass the lowest note of all other voices and the organ. Latin in church pronunciation. Notes from the CPDL edition (2009, CPDL License). In that file the solo words for bars 12–14 sit under Tenor II, so they were moved back to Tenor I by hand.',
    data: {"voice": [[61, 0.75, 0], [64, 0.75, -2], [61, 0.75, 1], [61, 0.75, 2], [59, 0.75, -2], [57, 0.75, 3], [52, 0.375, 4], [54, 0.25, 5], [54, 0.125, 6], [57, 0.375, 7], [52, 0.25, 8], [null, 0.125, -1], [57, 0.375, 9], [59, 0.25, 10], [59, 0.125, 11], [62, 0.375, 12], [61, 0.25, 13], [null, 0.125, -1], [61, 0.375, 14], [62, 0.375, 15], [66, 0.375, 16], [64, 0.25, 17], [57, 0.125, 18], [61, 0.375, 19], [59, 0.25, -2], [62, 0.125, -2], [61, 0.75, 20]], "bass": [[45, 3.0], [40, 0.75], [45, 1.125], [38, 0.375], [45, 0.625], [52, 0.125], [49, 0.375], [40, 0.375], [42, 0.25], [44, 0.125], [45, 0.25], [52, 0.125], [45, 0.375], [42, 0.25], [40, 0.125], [38, 0.375], [45, 0.25], [57, 0.125], [54, 0.125], [49, 0.125], [50, 0.125], [52, 0.375], [45, 0.75]]},
    syl: [["A", "", "a", ""], ["ve,", "v", "ɛ", ""], ["A", "", "a", ""], ["ve,", "v", "ɛ", ""], ["A", "", "a", ""], ["ve", "v", "ɛ", ""], ["Ma", "m", "a", ""], ["ri", "r", "i", ""], ["a,", "", "a", ""], ["gra", "g r", "a", ""], ["ti", "ts", "i", ""], ["a", "", "a", ""], ["ple", "p l", "ɛ", ""], ["na,", "n", "a", ""], ["a", "", "a", ""], ["ve,", "v", "ɛ", ""], ["a", "", "a", ""], ["ve", "v", "ɛ", ""], ["Ma", "m", "a", ""], ["ri", "r", "i", ""], ["a!", "", "a", ""]],
    phrases: [0, 2, 4, 9, 14, 16]
  }
};
let PIECE = PIECES.schubert, DATA = PIECE.data, SYL = PIECE.syl, PHRASE_START = PIECE.phrases;
const IPA_RING = ['p','b','m','pf','f','v','w','θ','ð','t','d','n','ts','s','z','r','ɹ','l','ʃ','ʒ','tʃ','dʒ','ç','j','k','g','ŋ','x','ʁ','h','ʔ',
 'i','iː','ɪ','y','yː','ʏ','e','eː','ø','øː','œ','ɛ','ɛː','æ','ɜː','ə','ɐ','a','aː','ʌ','ɑː','ɒ','ɔ','ɔː','o','oː','ʊ','u','uː',
 'aɪ','aʊ','ɔʏ','ɔɪ','eɪ','oʊ','əʊ','ɪə','eə','ʊə'];
const PC_FLAT = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'], PC_SHARP = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
let PC = PC_FLAT;
const qmul = (a, b) => [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3], a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2], a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1], a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const qaxis = (v, ang) => { const s = Math.sin(ang/2); return [Math.cos(ang/2), v[0]*s, v[1]*s, v[2]*s]; };
const qnorm = q => { const n = Math.hypot(q[0], q[1], q[2], q[3]); return q.map(x => x/n); };
const qrot = (q, v) => { const p = qmul(qmul(q, [0, v[0], v[1], v[2]]), [q[0], -q[1], -q[2], -q[3]]); return [p[1], p[2], p[3]]; };
function fibAxes(N) { const g = Math.PI*(3-Math.sqrt(5)), o = []; for (let i = 0; i < N; i++) { const y = 1-2*(i+0.5)/N, r = Math.sqrt(Math.max(0, 1-y*y)), ph = i*g; o.push([r*Math.cos(ph), y, r*Math.sin(ph)]); } return o; }
const AX = fibAxes(IPA_RING.length);
// Depth layout: vowels sit where the IPA vowel chart puts them.
// [height 0 close..1 open, backness 0 front..1 back, rounded 0|1]
const VCHART = { i:[0,0,0], ɪ:[0.15,0.15,0], y:[0,0,1], ʏ:[0.15,0.15,1], e:[0.33,0,0], ø:[0.33,0,1], ɛ:[0.67,0,0], œ:[0.67,0,1], æ:[0.85,0,0],
  ɜ:[0.67,0.5,0], ə:[0.5,0.5,0], ɐ:[0.85,0.5,0], a:[1,0.3,0], ʌ:[0.67,1,0], ɑ:[1,1,0], ɒ:[1,1,1], ɔ:[0.67,1,1], o:[0.33,1,1], ʊ:[0.15,0.85,1], u:[0,1,1] };
function chartDir(v) {
  const c = VCHART[v.replace('ː', '')]; if (!c) return null;
  const lat = (55 - 110 * c[0]) * Math.PI / 180, lon = (c[2] ? 255 - 150 * c[1] : -75 + 150 * c[1]) * Math.PI / 180;   // ring: front unrounded → back unrounded → back rounded → front rounded
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
}
function vowelDir(s) {
  const one = chartDir(s); if (one) return one;
  const m = s.match(/^(.)(.)$/); if (!m) return null;           // diphthong: midway between its two targets
  const a = chartDir(m[1]), b = chartDir(m[2]); if (!a || !b) return null;
  const v = a.map((x, i) => x + b[i]), n = Math.hypot(...v); return v.map(x => x / n);
}
let LAYOUT = 'depth';
const axisOf = s => (LAYOUT === 'depth' && vowelDir(s)) || AX[IPA_RING.indexOf(s)];
let P_LO, P_HI, W_VOICE, W_BASS;
const radiusOf = m => LAYOUT === 'depth' ? 0.3 + 0.7 * (m - P_LO) / (P_HI - P_LO) : 1;
const bassAxis = midi => { const a = ((midi % 12) * 7 % 12) * Math.PI * 2 / 12; return [Math.cos(a), 0, Math.sin(a)]; };
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function usePiece(id) {
  PIECE = PIECES[id]; DATA = PIECE.data; SYL = PIECE.syl; PHRASE_START = PIECE.phrases; PC = PIECE.flats ? PC_FLAT : PC_SHARP;
  P_LO = Math.min(...DATA.bass.map(b => b[0])); P_HI = Math.max(...DATA.voice.filter(v => v[0] !== null).map(v => v[0]));
  W_VOICE = 2 * Math.PI / hz(PIECE.vref);    // one full turn per whole note at the voice's reference pitch (the tonic)
  W_BASS = (Math.PI / 2) / hz(PIECE.bref);   // a quarter turn per whole note at the bass reference pitch
}
usePiece('schubert');
const KAPPA = 0.35;                      // a consonant is a quick 20-degree turn
const phraseOf = s => { if (s < 0) return -1; let k = 0; PHRASE_START.forEach((p, i) => { if (s >= p) k = i; }); return k; };
function build() {
  const voice = [], cons = []; let t = 0, cur = -1;
  DATA.voice.forEach(([m, len, s]) => {
    if (s >= 0) {
      if (cur >= 0) SYL[cur][3].split(' ').filter(Boolean).forEach(c => cons.push({ t, ph: c, syl: cur }));
      cur = s;
      SYL[s][1].split(' ').filter(Boolean).forEach(c => cons.push({ t, ph: c, syl: s }));
    } else if (s === -1 && cur >= 0 && m === null) {
      SYL[cur][3].split(' ').filter(Boolean).forEach(c => cons.push({ t, ph: c, syl: cur }));
      cur = -1;
    }
    voice.push({ t0: t, t1: t + len, midi: m, syl: m === null ? -1 : cur });
    t += len;
  });
  const bass = []; let tb = 0;
  DATA.bass.forEach(([m, len]) => { bass.push({ t0: tb, t1: tb + len, midi: m }); tb += len; });
  const T = Math.min(t, tb), dt = 1 / 384, N0 = [0, 1, 0];
  let B = [1, 0, 0, 0], V = [1, 0, 0, 0], ci = 0, vi = 0, bi = 0;
  const pts = [];
  let rv = radiusOf(DATA.voice.find(v => v[0] !== null)[0]), rb = radiusOf(DATA.bass[0][0]);
  const rec = (tt, syl, kind) => { const R = qmul(B, V); pts.push({ p: qrot(R, N0).map(x => x * rv), f: qrot(B, N0).map(x => x * rb), t: tt, syl, kind }); };
  rec(0, -1, 'v');
  for (let k = 0; k * dt < T - 1e-9; k++) {
    const tt = k * dt;
    while (ci < cons.length && cons[ci].t <= tt + 1e-9) {
      const a = axisOf(cons[ci].ph);
      for (let j = 1; j <= 8; j++) { V = qnorm(qmul(V, qaxis(a, KAPPA / 8))); rec(tt, cons[ci].syl, 'c'); }
      ci++;
    }
    while (vi < voice.length - 1 && voice[vi].t1 <= tt + 1e-9) vi++;
    while (bi < bass.length - 1 && bass[bi].t1 <= tt + 1e-9) bi++;
    const vs = voice[vi], bs = bass[bi];
    if (vs.midi !== null) rv = radiusOf(vs.midi); rb = radiusOf(bs.midi);
    if (vs.midi !== null && vs.syl >= 0) V = qnorm(qmul(V, qaxis(axisOf(SYL[vs.syl][2]), W_VOICE * hz(vs.midi) * dt)));
    B = qnorm(qmul(qaxis(bassAxis(bs.midi), W_BASS * hz(bs.midi) * dt), B));
    rec(tt + dt, vs.midi === null ? -1 : vs.syl, 'v');
  }
  return { pts, voice, bass, cons, T, R: qmul(B, V) };
}
//</core>
(function () {
  let M = build();
  const cv = document.getElementById('av'), now = document.getElementById('avNow');
  const view = { yaw: 0.9, pitch: -0.5 };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = v => getComputedStyle(document.body).getPropertyValue(v).trim() || '#888';
  const PCOL = ['--w1', '--w2', '--w3', '--w4', '--w5', '--w6'];
  let usedVowels, usedCons, usedBass;
  const leg = document.getElementById('avLeg');
  function legend() {
    usedVowels = new Set(SYL.map(s => s[2])); usedCons = new Set(SYL.flatMap(s => (s[1] + ' ' + s[3]).split(' ').filter(Boolean)));
    usedBass = new Set(DATA.bass.map(b => b[0] % 12));
    leg.innerHTML = '';
    PIECE.lines.forEach((n, i) => { const s = document.createElement('span'); const k = document.createElement('i'); k.style.background = css(PCOL[i % PCOL.length]); s.append(k, document.createTextNode(n)); leg.appendChild(s); });
    const s = document.createElement('span'); const k = document.createElement('i'); k.style.background = 'transparent'; k.id = 'avLegBass'; k.style.borderTop = '2px ' + (LAYOUT === 'depth' ? 'solid ' : 'dashed ') + css('--muted'); s.append(k, document.createTextNode('Bass')); leg.appendChild(s);
    const h = document.getElementById('avTitle'); if (h) h.textContent = 'Music: ' + PIECE.title;
    const n = document.getElementById('avPieceNote'); if (n) n.textContent = PIECE.note;
  }
  legend();
  const proj = v => { const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw); const x = v[0]*cy + v[2]*sy, z = -v[0]*sy + v[2]*cy, y = v[1]; const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch); return [x, y*cp - z*sp, y*sp + z*cp]; };
  let cursorT = null;
  function draw() {
    const dpr = devicePixelRatio || 1, Wc = Math.round(cv.clientWidth * dpr); if (!Wc) return;
    if (cv.width !== Wc) { cv.width = Wc; cv.height = Wc; }
    const ctx = cv.getContext('2d'), c = Wc / 2, R = Wc * 0.4;
    const P = v => { const p = proj(v); return [c + p[0]*R, c - p[1]*R, p[2]]; };
    ctx.clearRect(0, 0, Wc, Wc); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.strokeStyle = css('--rule'); ctx.lineWidth = dpr; ctx.stroke();
    let prev = null;
    for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2, q = P([Math.cos(a), 0, Math.sin(a)]); if (prev) { ctx.globalAlpha = q[2] > 0 ? 0.6 : 0.18; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.strokeStyle = css('--muted'); ctx.stroke(); } prev = q; }
    if (LAYOUT === 'depth') {
      ctx.setLineDash([2 * dpr, 5 * dpr]); ctx.font = `${10 * dpr}px sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      PIECE.shells.filter(m => radiusOf(m) > 0.05 && radiusOf(m) <= 1.001).forEach(m => { const r = radiusOf(m) * R; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.strokeStyle = css('--faint'); ctx.lineWidth = dpr; ctx.stroke(); ctx.globalAlpha = 0.7; ctx.fillStyle = css('--faint'); ctx.fillText(PC[m % 12] + (Math.floor(m / 12) - 1), c + r + 3 * dpr, c - 6 * dpr); });
      ctx.setLineDash([]);
    }
    ctx.font = `${11 * dpr}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    usedBass.forEach(pc => { const a = bassAxis(pc + 36), q = P(a.map(x => x * 1.1)); ctx.globalAlpha = q[2] > 0 ? 0.95 : 0.3; ctx.fillStyle = css('--muted'); ctx.fillText(PC[pc], q[0], q[1]); });
    IPA_RING.forEach((s, i) => { const v = usedVowels.has(s), k = usedCons.has(s); const q = P(axisOf(s)); ctx.globalAlpha = q[2] > 0 ? (v || k ? 0.9 : 0.25) : 0.12; ctx.beginPath(); ctx.arc(q[0], q[1], (v ? 2.8 : k ? 2 : 1.1) * dpr, 0, 7); ctx.fillStyle = v || k ? css('--ink') : css('--muted'); ctx.fill(); });
    const pts = M.pts, lim = cursorT === null ? Infinity : cursorT;
    const seg = (front) => {
      for (let i = 1; i < pts.length; i++) {
        const a = P(pts[i - 1].f), b = P(pts[i].f);
        if (((a[2] + b[2]) > 0) !== front) continue;
        const dp = LAYOUT === 'depth'; ctx.globalAlpha = front ? (dp ? 0.85 : 0.45) : (dp ? 0.3 : 0.12); ctx.setLineDash(dp ? [] : [3 * dpr, 4 * dpr]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.strokeStyle = css('--muted'); ctx.lineWidth = (dp ? 1.6 : 1) * dpr; ctx.stroke(); ctx.setLineDash([]);
      }
      for (let i = 1; i < pts.length; i++) {
        const a = P(pts[i - 1].p), b = P(pts[i].p), z = (a[2] + b[2]) / 2;
        if ((z > 0) !== front) continue;
        const ph = phraseOf(pts[i].syl), done = pts[i].t <= lim + 1e-9;
        ctx.globalAlpha = (front ? 0.95 : 0.22) * (done ? 1 : 0.25);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
        ctx.strokeStyle = ph < 0 ? css('--muted') : css(PCOL[ph % PCOL.length]);
        ctx.lineWidth = (pts[i].kind === 'c' ? 1 : 2.1) * (front ? 1 : 0.7) * dpr; ctx.stroke();
      }
    };
    seg(false); seg(true);
    ctx.font = `${12 * dpr}px 'Noto Sans','Segoe UI','Apple Symbols',sans-serif`;
    const lab = new Map(); usedVowels.forEach(s => { const d = axisOf(s), k = d.map(x => x.toFixed(3)).join(); if (!lab.has(k)) lab.set(k, { d, t: [] }); lab.get(k).t.push(s); });
    lab.forEach(({ d, t }) => { const q = P(d.map(x => x * 1.09)); if (q[2] <= 0) return; ctx.globalAlpha = 0.9; ctx.fillStyle = css('--ink'); ctx.fillText(t.sort((x, y) => x.length - y.length).join(' · '), q[0], q[1]); });
    const s0 = P(pts[0].p); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(s0[0], s0[1], 5 * dpr, 0, 7); ctx.fillStyle = css(PCOL[0]); ctx.fill();
    const e = P(pts[pts.length - 1].p); ctx.beginPath(); ctx.arc(e[0], e[1], 5 * dpr, 0, 7); ctx.strokeStyle = css(PCOL[(PIECE.lines.length - 1) % PCOL.length]); ctx.lineWidth = 1.8 * dpr; ctx.stroke();
    if (cursorT !== null) {
      let j = 0; while (j < pts.length - 1 && pts[j + 1].t <= cursorT) j++;
      const q = P(pts[j].p); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(q[0], q[1], 6 * dpr, 0, 7); ctx.fillStyle = css('--ink'); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  const fmt = x => (x >= 0 ? '' : '−') + Math.abs(x).toFixed(3);
  function aa(q) { let w = q[0], v = q.slice(1); if (w < 0) { w = -w; v = v.map(x => -x); } const ang = 2 * Math.acos(Math.min(1, w)), s = Math.sqrt(Math.max(0, 1 - w*w)); return { ang: ang * 180 / Math.PI, ax: s < 1e-9 ? [0, 1, 0] : v.map(x => x / s) }; }
  function idle() { const fin = aa(M.R); now.innerHTML = ''; const b = document.createElement('b'); b.textContent = PIECE.caption + ' '; const sung = DATA.voice.filter(v => v[0] !== null).length; now.append(b, document.createTextNode(`${sung} sung notes on ${SYL.length} syllables, ${DATA.bass.length} bass notes. Final turn of the sphere: ${fin.ang.toFixed(1)}° about (${fin.ax.map(fmt).join(', ')}).`)); }
  function showAt(t) {
    const v = M.voice.find(x => t >= x.t0 && t < x.t1), b = M.bass.find(x => t >= x.t0 && t < x.t1);
    now.innerHTML = '';
    const name = m => PC[m % 12] + (Math.floor(m / 12) - 1);
    if (v && v.syl >= 0) {
      const s = SYL[v.syl]; const b1 = document.createElement('b'); b1.textContent = s[0] + '  ';
      const ip = document.createElement('span'); ip.className = 'av-ipa'; ip.textContent = '[' + (s[1] + ' ' + s[2] + ' ' + s[3]).replace(/\s+/g, '') + ']';
      now.append(b1, ip, document.createTextNode(`  ·  voice ${name(v.midi)} turning around [${s[2]}]  ·  bass ${b ? name(b.midi) : ''}`));
    } else now.textContent = `rest in the voice  ·  bass ${b ? name(b.midi) : ''} carries the frame`;
  }
  function setLayout(l) { LAYOUT = l; M = build(); const lb = document.getElementById('avLegBass'); if (lb) lb.style.borderTopStyle = l === 'depth' ? 'solid' : 'dashed'; ['Depth', 'Surface'].forEach(n => { const b = document.getElementById('avLay' + n); if (b) b.setAttribute('aria-pressed', String(n.toLowerCase() === l)); }); if (cursorT === null) idle(); draw(); }
  ['Depth', 'Surface'].forEach(n => { const b = document.getElementById('avLay' + n); if (b) b.onclick = () => setLayout(n.toLowerCase()); });
  function setPiece(id) { if (ac) stop(); usePiece(id); M = build(); legend(); Object.keys(PIECES).forEach(k => { const b = document.getElementById('avPiece-' + k); if (b) b.setAttribute('aria-pressed', String(k === id)); }); idle(); draw(); }
  Object.keys(PIECES).forEach(k => { const b = document.getElementById('avPiece-' + k); if (b) b.onclick = () => setPiece(k); });
  idle(); draw();
  let drag = null;
  cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; view.yaw += (e.clientX - drag[0]) * 0.01; view.pitch = Math.max(-1.5, Math.min(1.5, view.pitch + (e.clientY - drag[1]) * 0.01)); drag = [e.clientX, e.clientY]; draw(); });
  cv.addEventListener('pointerup', () => drag = null); cv.addEventListener('pointercancel', () => drag = null);
  addEventListener('resize', draw);
  let ac = null, nodes = [], t0 = 0, raf = 0;
  function stop() { nodes.forEach(n => { try { n.stop(); } catch (e) {} }); nodes = []; cancelAnimationFrame(raf); cursorT = null; document.getElementById('avPlay').disabled = false; document.getElementById('avStop').disabled = true; idle(); draw(); }
  function tone(m, start, len, type, vol) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0, start); g.gain.linearRampToValueAtTime(vol, start + 0.03); g.gain.setValueAtTime(vol, start + Math.max(0.03, len - 0.06)); g.gain.linearRampToValueAtTime(0, start + len);
    o.connect(g).connect(ac.destination); o.start(start); o.stop(start + len + 0.02); nodes.push(o);
  }
  document.getElementById('avPlay').onclick = async () => {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!ac) ac = new AC(); await ac.resume();
    t0 = ac.currentTime + 0.15;
    M.voice.forEach(v => { if (v.midi !== null) tone(v.midi, t0 + v.t0 * PIECE.whole, (v.t1 - v.t0) * PIECE.whole, 'triangle', 0.16); });
    M.bass.forEach(b => tone(b.midi + PIECE.bassUp, t0 + b.t0 * PIECE.whole, (b.t1 - b.t0) * PIECE.whole * 0.9, 'sine', 0.12));
    document.getElementById('avPlay').disabled = true; document.getElementById('avStop').disabled = false;
    const loop = () => { const t = (ac.currentTime - t0) / PIECE.whole; if (t >= M.T) { stop(); return; } cursorT = Math.max(0, t); if (!reduced) view.yaw += 0.0015; showAt(cursorT); draw(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  };
  document.getElementById('avStop').onclick = stop;
})();
