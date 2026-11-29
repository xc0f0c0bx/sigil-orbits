// Export the orbit model as glTF 2.0 binary (.glb): one line strip per sung phrase of each voice, plus the bass/organ frame
// and the pitch shells as wire circles. Custom per-point attributes for shaders: _TIME (whole notes), _PITCH (MIDI), _CONSONANT (0/1).
// Usage: node music-src/export_glb.js  → sphere-gl/models/<piece>.glb
const fs = require('fs'), path = require('path');
const C = require(path.join(__dirname, '..', 'sphere-gl', 'music-core.js'));
const COL = { '--w1': [1.0, 0.78, 0.36], '--w2': [0.33, 0.9, 0.78], '--w3': [0.66, 0.55, 1.0], '--w4': [0.36, 0.6, 1.0], '--w5': [1.0, 0.45, 0.6], '--w6': [0.65, 0.9, 0.4] };
const PHRASE = ['--w1', '--w2', '--w3', '--w5', '--w4', '--w6'];

function exportPiece(id) {
  C.setLayout('depth'); C.usePiece(id);
  const M = C.build(), st = C.state(), P = st.PIECE, multi = P.voices.length > 1;
  const pitchOf = r => st.P_LO + (r - 0.3) / 0.7 * (st.P_HI - st.P_LO);
  const chunks = [], bufferViews = [], accessors = [], meshes = [], nodes = [];
  let byteLen = 0;
  function add(arr, type, comps, minmax) {
    const buf = Buffer.from(new Float32Array(arr).buffer);
    bufferViews.push({ buffer: 0, byteOffset: byteLen, byteLength: buf.length, target: 34962 });
    chunks.push(buf); byteLen += buf.length;
    const acc = { bufferView: bufferViews.length - 1, componentType: 5126, count: arr.length / comps, type };
    if (minmax) { const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; arr.forEach((v, i) => { const f = Math.fround(v), k = i % 3; if (f < lo[k]) lo[k] = f; if (f > hi[k]) hi[k] = f; }); acc.min = lo; acc.max = hi; }
    accessors.push(acc); return accessors.length - 1;
  }
  function strip(points, mode = 3) {   // points: [{p, t, col, cons}]
    const pos = [], col = [], time = [], pitch = [], cons = [];
    for (const q of points) { pos.push(...q.p); col.push(...q.col); time.push(q.t); pitch.push(+pitchOf(Math.hypot(...q.p)).toFixed(3)); cons.push(q.cons ? 1 : 0); }
    return { attributes: { POSITION: add(pos, 'VEC3', 3, true), COLOR_0: add(col, 'VEC3', 3), _TIME: add(time, 'SCALAR', 1), _PITCH: add(pitch, 'SCALAR', 1), _CONSONANT: add(cons, 'SCALAR', 1) }, mode, material: 0 };
  }
  M.voices.forEach((v, j) => {
    const voice = P.voices[j], prims = []; let run = [];
    const flush = () => { if (run.length > 1) prims.push(strip(run)); run = []; };
    v.pts.forEach((q, i) => {
      if (q.syl < 0 && i > 0) { flush(); return; }        // rests break the line
      const c = multi ? COL[voice.col] : COL[PHRASE[Math.max(0, C.phraseOf(voice, q.syl)) % PHRASE.length]];
      run.push({ p: q.p, t: q.t, col: c, cons: q.kind === 'c' });
    });
    flush();
    meshes.push({ name: voice.name, primitives: prims });
    nodes.push({ name: voice.name, mesh: meshes.length - 1, extras: { voice: voice.id, group: voice.group || voice.name, syllables: voice.syl.map(s => ({ text: s[0], ipa: (s[1] + ' ' + s[2] + ' ' + s[3]).replace(/\s+/g, '') })) } });
  });
  meshes.push({ name: P.frameName, primitives: [strip(M.fpts.map(q => ({ p: q.f, t: q.t, col: [0.55, 0.6, 0.72], cons: false })))] });
  nodes.push({ name: P.frameName, mesh: meshes.length - 1 });
  // shells: three great circles per octave of the tonic (line loops)
  const shellPrims = [];
  const radii = [1, ...P.shells.map(m => C.radiusOf(m)).filter(r => r > 0.05 && r < 0.999)];
  for (const r of radii) for (const ax of [0, 1, 2]) {
    const pts = []; for (let k = 0; k < 96; k++) { const a = k / 96 * Math.PI * 2, c = Math.cos(a) * r, s = Math.sin(a) * r; pts.push({ p: ax === 0 ? [c, 0, s] : ax === 1 ? [0, c, s] : [c, s, 0], t: 0, col: [0.3, 0.34, 0.45], cons: false }); }
    shellPrims.push(strip(pts, 2));
  }
  meshes.push({ name: 'Pitch shells', primitives: shellPrims });
  nodes.push({ name: 'Pitch shells', mesh: meshes.length - 1, extras: { radii, pitches: [st.P_HI, ...P.shells.filter(m => C.radiusOf(m) > 0.05 && C.radiusOf(m) < 0.999)] } });

  const gltf = {
    asset: { version: '2.0', generator: 'Ave Maria Orbits exporter', copyright: id.startsWith('mendelssohn') ? 'Notes: CPDL edition (2009), CPDL License' : 'Notes: Mutopia Project (public domain)' },
    extensionsUsed: ['KHR_materials_unlit'],
    scene: 0, scenes: [{ name: P.title, nodes: nodes.map((_, i) => i), extras: { title: P.title, timeUnit: 'whole notes', secondsPerWholeNote: P.whole, length: M.T, radius: 'r = 0.3 + 0.7 * (midi - lowest) / (highest - lowest)', lowestMidi: st.P_LO, highestMidi: st.P_HI } }],
    nodes, meshes,
    materials: [{ name: 'orbit', pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 1 }, extensions: { KHR_materials_unlit: {} } }],
    accessors, bufferViews, buffers: [{ byteLength: byteLen }]
  };
  let json = Buffer.from(JSON.stringify(gltf), 'utf8'); json = Buffer.concat([json, Buffer.alloc((4 - json.length % 4) % 4, 0x20)]);
  let bin = Buffer.concat(chunks); bin = Buffer.concat([bin, Buffer.alloc((4 - bin.length % 4) % 4, 0)]);
  const head = Buffer.alloc(12), jh = Buffer.alloc(8), bh = Buffer.alloc(8);
  head.writeUInt32LE(0x46546C67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
  jh.writeUInt32LE(json.length, 0); jh.writeUInt32LE(0x4E4F534A, 4); bh.writeUInt32LE(bin.length, 0); bh.writeUInt32LE(0x004E4942, 4);
  const out = path.join(__dirname, '..', 'sphere-gl', 'models', (id === 'mendelssohnFull' ? 'mendelssohn-full' : id) + '.glb');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.concat([head, jh, json, bh, bin]));
  return { out, bytes: 12 + 16 + json.length + bin.length, meshes: meshes.length, prims: meshes.reduce((s, m) => s + m.primitives.length, 0), accessors: accessors.length };
}
for (const id of ['schubert', 'mendelssohn', 'mendelssohnFull']) console.log(id, exportPiece(id));
