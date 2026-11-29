// Music view: Ave Maria settings on the sphere. Each voice is its own turning sphere inside a shared bass frame;
// higher notes orbit on bigger spheres, lower notes on smaller ones. Built by music-src/build.py; do not edit the data by hand.

//<core>
// A voice: notes as [midi|null, length in whole notes, syllable | -2 melisma | -1 rest];
// syl rows: [syllable, onset consonants, vowel, coda consonants] in approximate IPA.
const PIECES = {
  schubert: {
    title: 'Schubert, Ave Maria (D 839), bars 3–8', caption: 'Bars 3–8, first verse.',
    vref: 70, bref: 34, whole: 4.4, barLen: 1, firstBar: 3, flats: true, bassUp: 12, shells: [34, 46, 58, 70],   // B-flat major, 4/4
    colourBy: 'phrase', lines: ['Line 1', 'Line 2', 'Line 3', 'Line 4'], lead: 0, frameName: 'Bass',
    note: "Voice and piano bass. The words are Storck's German text, not the Latin prayer, in sung German pronunciation. Notes from the Mutopia Project engraving (public domain).",
    frame: [[34,0.25],[31,0.25],[29,0.25],[29,0.25],[31,0.25],[31,0.25],[27,0.25],[29,0.25],[34,0.25],[34,0.25],[34,0.25],[34,0.25],[33,0.25],[33,0.25],[30,0.25],[30,0.25],[31,0.25],[31,0.25],[33,0.25],[38,0.25],[36,0.25],[36,0.25],[41,0.25],[41,0.25]],
    voices: [{ id: 'voice', short: 'V', name: 'Voice', col: '--w1', notes: [[70,0.375,0],[69,0.0625,1],[70,0.0625,2],[74,0.4375,3],[72,0.0625,-2],[70,0.25,4],[null,0.25,-1],[72,0.25,5],[70,0.0625,-2],[69,0.0625,-2],[67,0.0625,6],[69,0.0625,-2],[70,0.25,7],[null,0.125,-1],[74,0.125,8],[74,0.1875,9],[72,0.03125,10],[70,0.03125,-2],[69,0.0625,11],[67,0.0625,12],[74,0.0625,13],[76,0.0625,14],[74,0.25,15],[73,0.1875,16],[69,0.0625,17],[72,0.1875,18],[70,0.0625,19],[69,0.041667,20],[72,0.041667,-2],[74,0.041667,21],[75,0.041667,22],[72,0.041667,-2],[69,0.041667,23],[70,0.375,24],[74,0.0625,25],[72,0.0625,-2],[72,0.1875,26],[69,0.0625,27],[67,0.041667,28],[71,0.041667,-2],[74,0.041667,29],[77,0.041667,30],[74,0.041667,-2],[71,0.041667,31],[72,0.291667,32],[67,0.041667,-2],[69,0.041667,-2],[70,0.041667,-2],[69,0.041667,-2],[67,0.041667,-2],[65,0.25,33],[null,0.125,-1],[null,0.125,-1]], syl: [["A","","aː",""],["ve","v","e",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""],["Jung","j","ʊ","ŋ"],["frau","f r","aʊ",""],["mild,","m","ɪ","l t"],["Er","","ɛ","r"],["hö","h","øː",""],["re","r","ə",""],["ei","","aɪ",""],["ner","n","ə","r"],["Jung","j","ʊ","ŋ"],["frau","f r","aʊ",""],["Fle","f l","eː",""],["hen,","","ə","n"],["Aus","","aʊ","s"],["die","d","iː",""],["sem","z","ə","m"],["Fel","f","ɛ","l"],["sen","z","ə","n"],["starr","ʃ t","a","r"],["und","","ʊ","n t"],["wild","v","ɪ","l t"],["Soll","z","ɔ","l"],["mein","m","aɪ","n"],["Ge","g","ə",""],["bet","b","eː","t"],["zu","ts","uː",""],["dir","d","iː","r"],["hin","h","ɪ","n"],["we","v","eː",""],["hen.","","ə","n"]], phrases: [0, 8, 17, 25] }]
  },
  mendelssohn: {
    title: 'Mendelssohn, Ave Maria (Op. 23 No. 2), bars 1–22', caption: 'Bars 1–22: solo, choir answer, solo, full choir.',
    vref: 57, bref: 45, whole: 3.0, barLen: 0.75, firstBar: 1, flats: false, bassUp: 0, shells: [45, 57, 69],   // A major, 6/8
    colourBy: 'voice', lead: 4, frameName: 'Organ (frame)', trail: 0.75,
    note: 'All eight choir voices, each its own orbit; Tenor I carries the solo. The frame is the lowest organ note. Latin in church pronunciation. Notes from the CPDL edition (2009, CPDL License). The file keeps the words as loose text, shifted in several parts: Tenor I keeps its own words (bars 12–14 moved back from Tenor II by hand), and the other parts take their syllables from Soprano II by timing, so a syllable in an inner voice may sit one note off.',
    frame: [[45,3.0],[40,0.75],[45,1.125],[38,0.375],[45,0.625],[52,0.125],[49,0.375],[40,0.375],[42,0.25],[44,0.125],[45,0.25],[52,0.125],[45,0.375],[42,0.25],[40,0.125],[38,0.375],[45,0.25],[57,0.125],[54,0.125],[49,0.125],[50,0.125],[52,0.375],[45,0.625],[61,0.125],[45,0.375],[50,0.375],[45,0.75],[49,0.375],[52,0.375],[54,0.25],[56,0.125],[57,0.25],[59,0.125],[57,0.25],[56,0.125],[54,0.25],[52,0.125],[50,0.375],[57,0.375],[54,0.125],[49,0.125],[50,0.125],[52,0.375],[45,0.75]],
    voices: [{"id":"P1","short":"S1","name":"Soprano I","group":"Soprano","col":"--w1","notes":[[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[69,0.75,0],[71,0.75,-2],[73,0.75,1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[64,0.375,2],[66,0.25,3],[66,0.125,4],[69,0.375,5],[64,0.25,6],[null,0.125,-1],[69,0.375,7],[71,0.25,8],[71,0.125,9],[74,0.375,10],[73,0.25,11],[null,0.125,-1],[73,0.375,12],[74,0.375,13],[78,0.375,14],[76,0.25,15],[69,0.125,16],[73,0.375,17],[71,0.25,-2],[74,0.125,-2],[73,0.75,18]],"syl":[["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""]]},{"id":"P2","short":"S2","name":"Soprano II","group":"Soprano","col":"--w1","notes":[[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[64,1.125,0],[76,0.375,-2],[76,0.75,1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[64,0.375,2],[66,0.25,3],[66,0.125,4],[69,0.375,5],[64,0.25,6],[null,0.125,-1],[69,0.375,7],[71,0.25,8],[71,0.125,9],[74,0.25,10],[71,0.125,-2],[69,0.25,11],[null,0.125,-1],[69,0.375,12],[74,0.375,13],[74,0.375,14],[73,0.25,15],[69,0.125,16],[73,0.375,17],[71,0.25,-2],[74,0.125,-2],[73,0.75,18]],"syl":[["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""]]},{"id":"P3","short":"A1","name":"Alto I","group":"Alto","col":"--w2","notes":[[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[64,0.375,0],[69,0.75,-2],[68,0.375,-2],[69,0.75,1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[64,0.375,2],[64,0.25,3],[62,0.125,4],[62,0.375,5],[61,0.25,6],[62,0.125,-2],[64,0.25,7],[69,0.125,-2],[69,0.25,8],[68,0.125,9],[69,0.25,10],[64,0.125,-2],[64,0.25,11],[null,0.125,-1],[69,0.375,12],[69,0.375,13],[69,0.25,14],[68,0.125,-2],[64,0.25,15],[69,0.125,16],[69,0.625,17],[68,0.125,-2],[69,0.75,18]],"syl":[["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""]]},{"id":"P4","short":"A2","name":"Alto II","group":"Alto","col":"--w2","notes":[[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[61,0.75,0],[62,0.375,-2],[64,0.375,-2],[64,0.75,1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[61,0.375,2],[66,0.25,3],[66,0.125,4],[64,0.625,5],[62,0.125,6],[61,0.375,7],[59,0.25,8],[68,0.125,9],[66,0.25,10],[64,0.125,-2],[64,0.25,11],[null,0.125,-1],[64,0.375,12],[66,0.375,13],[66,0.25,14],[68,0.125,-2],[69,0.25,15],[61,0.125,16],[66,0.125,17],[64,0.125,-2],[66,0.125,-2],[59,0.375,-2],[61,0.75,18]],"syl":[["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""]]},{"id":"P5","short":"T1","name":"Tenor I (solo)","group":"Tenor I (solo)","col":"--w5","notes":[[61,0.75,0],[64,0.75,-2],[61,0.75,1],[61,0.75,2],[59,0.75,-2],[57,0.75,3],[52,0.375,4],[54,0.25,5],[54,0.125,6],[57,0.375,7],[52,0.25,8],[null,0.125,-1],[57,0.375,9],[59,0.25,10],[59,0.125,11],[62,0.375,12],[61,0.25,13],[null,0.125,-1],[61,0.375,14],[62,0.375,15],[66,0.375,16],[64,0.25,17],[57,0.125,18],[61,0.375,19],[59,0.25,-2],[62,0.125,-2],[61,1.0,20],[null,0.125,-1],[57,1.0,21],[59,0.125,22],[61,0.375,23],[null,0.25,-1],[59,0.125,24],[57,0.25,25],[59,0.125,26],[61,0.25,27],[62,0.125,28],[64,0.375,29],[62,0.25,30],[null,0.125,-1],[57,0.25,31],[59,0.125,32],[61,0.25,33],[61,0.125,34],[57,0.375,35],[64,0.375,36],[64,0.75,37]],"syl":[["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""]]},{"id":"P6","short":"T2","name":"Tenor II","group":"Tenor II","col":"--w3","notes":[[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[52,1.5,0],[61,0.75,1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[57,0.375,2],[54,0.25,3],[50,0.125,4],[57,0.375,5],[57,0.25,6],[null,0.125,-1],[57,0.375,7],[52,0.25,8],[52,0.125,9],[57,0.625,10],[59,0.125,11],[61,0.375,12],[57,0.25,13],[null,0.125,-1],[54,0.25,14],[50,0.125,-2],[57,0.25,15],[57,0.125,16],[57,0.25,17],[54,0.125,-2],[59,0.375,-2],[57,0.75,18]],"syl":[["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""]]},{"id":"P7","short":"B1","name":"Bass I","group":"Bass","col":"--w4","notes":[[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[45,0.75,0],[52,0.75,-2],[52,0.75,1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[52,0.375,2],[50,0.25,3],[50,0.125,4],[52,0.375,5],[52,0.25,6],[null,0.125,-1],[52,0.375,7],[52,0.25,8],[52,0.125,9],[54,0.25,10],[56,0.125,-2],[57,0.25,11],[null,0.125,-1],[57,0.375,12],[57,0.375,13],[62,0.375,14],[61,0.25,15],[57,0.125,16],[54,0.125,17],[49,0.125,-2],[50,0.125,-2],[52,0.375,-2],[52,0.75,18]],"syl":[["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""]]},{"id":"P8","short":"B2","name":"Bass II","group":"Bass","col":"--w4","notes":[[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[45,0.75,0],[40,0.75,-2],[45,0.75,1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[null,0.75,-1],[45,0.375,2],[50,0.25,3],[50,0.125,4],[45,0.375,5],[45,0.25,6],[null,0.125,-1],[49,0.375,7],[52,0.25,8],[52,0.125,9],[54,0.25,10],[56,0.125,-2],[57,0.25,11],[null,0.125,-1],[57,0.25,12],[56,0.125,-2],[54,0.25,13],[52,0.125,-2],[50,0.375,14],[45,0.25,15],[null,0.125,-1],[null,0.25,-1],[57,0.125,16],[52,0.375,17],[45,0.75,18]],"syl":[["A","","a",""],["ve,","v","ɛ",""],["A","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a,","","a",""],["gra","g r","a",""],["ti","ts","i",""],["a","","a",""],["ple","p l","ɛ",""],["na,","n","a",""],["a","","a",""],["ve,","v","ɛ",""],["a","","a",""],["ve","v","ɛ",""],["Ma","m","a",""],["ri","r","i",""],["a!","","a",""]]}]
  }
};
const IPA_RING = ['p','b','m','pf','f','v','w','θ','ð','t','d','n','ts','s','z','r','ɹ','l','ʃ','ʒ','tʃ','dʒ','ç','j','k','g','ŋ','x','ʁ','h','ʔ',
 'i','iː','ɪ','y','yː','ʏ','e','eː','ø','øː','œ','ɛ','ɛː','æ','ɜː','ə','ɐ','a','aː','ʌ','ɑː','ɒ','ɔ','ɔː','o','oː','ʊ','u','uː',
 'aɪ','aʊ','ɔʏ','ɔɪ','eɪ','oʊ','əʊ','ɪə','eə','ʊə'];
const PC_FLAT = ['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'], PC_SHARP = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const qmul = (a, b) => [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3], a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2], a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1], a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const qaxis = (v, ang) => { const s = Math.sin(ang/2); return [Math.cos(ang/2), v[0]*s, v[1]*s, v[2]*s]; };
const qnorm = q => { const n = Math.hypot(q[0], q[1], q[2], q[3]); return q.map(x => x/n); };
const qrot = (q, v) => { const p = qmul(qmul(q, [0, v[0], v[1], v[2]]), [q[0], -q[1], -q[2], -q[3]]); return [p[1], p[2], p[3]]; };
function fibAxes(N) { const g = Math.PI*(3-Math.sqrt(5)), o = []; for (let i = 0; i < N; i++) { const y = 1-2*(i+0.5)/N, r = Math.sqrt(Math.max(0, 1-y*y)), ph = i*g; o.push([r*Math.cos(ph), y, r*Math.sin(ph)]); } return o; }
const AX = fibAxes(IPA_RING.length);
// Depth layout: vowels sit where the IPA vowel chart puts them. [height 0 close..1 open, backness 0 front..1 back, rounded 0|1]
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
// Consonants by articulation, on the same map as the vowels (Depth layout).
// [place in the mouth: 0 lips … 1 glottis, how far the mouth closes, voiced]
const CCHART = { p:[0,'stop',0], b:[0,'stop',1], m:[0,'nasal',1], pf:[0.07,'affr',0], f:[0.13,'fric',0], v:[0.13,'fric',1], θ:[0.25,'fric',0], ð:[0.25,'fric',1],
  t:[0.36,'stop',0], d:[0.36,'stop',1], n:[0.36,'nasal',1], ts:[0.36,'affr',0], s:[0.36,'fric',0], z:[0.36,'fric',1], r:[0.36,'trill',1], ɹ:[0.36,'appr',1], l:[0.36,'lat',1],
  ʃ:[0.48,'fric',0], ʒ:[0.48,'fric',1], tʃ:[0.48,'affr',0], dʒ:[0.48,'affr',1], ç:[0.62,'fric',0], k:[0.78,'stop',0], g:[0.78,'stop',1], ŋ:[0.78,'nasal',1], x:[0.78,'fric',0],
  ʁ:[0.9,'fric',1], h:[1,'fric',0], ʔ:[1,'stop',0] };
const MANNER_LAT = { stop: 47, affr: 36, fric: 26, nasal: 9, trill: -9, lat: -24, appr: -38 };   // degrees: closed mouth at the top
const PLACE_ZONES = [['lips', 0, 0.19], ['tongue tip', 0.19, 0.55], ['tongue back', 0.55, 0.84], ['throat', 0.84, 1]];
// place and voicing on the ring of the vowel chart: voiced on the near side, voiceless on the far side
const placeLon = (place, voiced) => (voiced ? -75 + 150 * place : 255 - 150 * place) * Math.PI / 180;
function consDir(s) {
  if (s === 'j') return chartDir('i');                           // the glides are short forms of the vowels i and u
  if (s === 'w') return chartDir('u');
  const c = CCHART[s]; if (!c) return null;
  const lat = MANNER_LAT[c[1]] * Math.PI / 180, lon = placeLon(c[0], c[2]);
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
}
let LAYOUT = 'depth', PIECE, PC, P_LO, P_HI, W_VOICE, W_BASS;
const axisOf = s => (LAYOUT === 'depth' && (vowelDir(s) || consDir(s))) || AX[IPA_RING.indexOf(s)];
const radiusOf = m => LAYOUT === 'depth' ? 0.3 + 0.7 * (m - P_LO) / (P_HI - P_LO) : 1;   // higher notes on bigger spheres
const bassAxis = midi => { const a = ((midi % 12) * 7 % 12) * Math.PI * 2 / 12; return [Math.cos(a), 0, Math.sin(a)]; };
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
const KAPPA = 0.35;                      // a consonant is a quick 20-degree turn
function usePiece(id) {
  PIECE = PIECES[id]; PC = PIECE.flats ? PC_FLAT : PC_SHARP;
  const sung = PIECE.voices.flatMap(v => v.notes.filter(n => n[0] !== null).map(n => n[0]));
  P_LO = Math.min(...PIECE.frame.map(b => b[0]), ...sung); P_HI = Math.max(...sung);
  W_VOICE = 2 * Math.PI / hz(PIECE.vref);    // one full turn per whole note at the voice's reference pitch (the tonic)
  W_BASS = (Math.PI / 2) / hz(PIECE.bref);   // a quarter turn per whole note at the bass reference pitch
}
const phraseOf = (voice, s) => { if (s < 0) return -1; let k = 0; (voice.phrases || [0]).forEach((p, i) => { if (s >= p) k = i; }); return k; };
function voiceEvents(voice) {
  const segs = [], cons = []; let t = 0, cur = -1, open = false; const S = voice.syl;
  voice.notes.forEach(([m, len, s]) => {
    if (s >= 0) {
      if (open) S[cur][3].split(' ').filter(Boolean).forEach(c => cons.push({ t, ph: c, syl: cur }));
      cur = s; open = true;
      S[s][1].split(' ').filter(Boolean).forEach(c => cons.push({ t, ph: c, syl: s }));
    } else if (s === -1 && open && m === null) {
      S[cur][3].split(' ').filter(Boolean).forEach(c => cons.push({ t, ph: c, syl: cur }));
      open = false;                                  // the syllable is closed, but its vowel stays for later notes without text
    }
    if (m !== null && cur < 0 && S.length) cur = 0;  // notes before the first syllable use its vowel
    segs.push({ t0: t, t1: t + len, midi: m, syl: m === null ? -1 : cur });
    t += len;
  });
  return { segs, cons, total: t };
}
function build() {
  const N0 = [0, 1, 0], dt = PIECE.dt || 1 / 384;
  const ev = PIECE.voices.map(voiceEvents);
  const frame = []; let tb = 0;
  PIECE.frame.forEach(([m, len]) => { frame.push({ t0: tb, t1: tb + len, midi: m }); tb += len; });
  const T = Math.min(tb, ...ev.map(e => e.total));
  let B = [1, 0, 0, 0], bi = 0, rb = radiusOf(PIECE.frame[0][0]);
  const st = ev.map((e, k) => ({ V: [1, 0, 0, 0], ci: 0, vi: 0, rv: radiusOf((PIECE.voices[k].notes.find(n => n[0] !== null) || [P_LO])[0]), pts: [] }));
  const fpts = [];
  const rec = (k, tt, syl, kind) => { const s = st[k]; s.pts.push({ p: qrot(qmul(B, s.V), N0).map(x => x * s.rv), t: tt, syl, kind }); };
  st.forEach((_, k) => rec(k, 0, -1, 'v')); fpts.push({ f: qrot(B, N0).map(x => x * rb), t: 0 });
  for (let k = 0; k * dt < T - 1e-9; k++) {
    const tt = k * dt;
    st.forEach((s, j) => {
      const cons = ev[j].cons;
      while (s.ci < cons.length && cons[s.ci].t <= tt + 1e-9) {
        const a = axisOf(cons[s.ci].ph);
        for (let q = 1; q <= 8; q++) { s.V = qnorm(qmul(s.V, qaxis(a, KAPPA / 8))); rec(j, tt, cons[s.ci].syl, 'c'); }
        s.ci++;
      }
    });
    while (bi < frame.length - 1 && frame[bi].t1 <= tt + 1e-9) bi++;
    const bs = frame[bi]; rb = radiusOf(bs.midi);
    st.forEach((s, j) => {
      const segs = ev[j].segs;
      while (s.vi < segs.length - 1 && segs[s.vi].t1 <= tt + 1e-9) s.vi++;
      const vs = segs[s.vi];
      if (vs.midi !== null) s.rv = radiusOf(vs.midi);
      if (vs.midi !== null && vs.syl >= 0) s.V = qnorm(qmul(s.V, qaxis(axisOf(PIECE.voices[j].syl[vs.syl][2]), W_VOICE * hz(vs.midi) * dt)));
    });
    B = qnorm(qmul(qaxis(bassAxis(bs.midi), W_BASS * hz(bs.midi) * dt), B));
    st.forEach((s, j) => { const vs = ev[j].segs[s.vi]; rec(j, tt + dt, vs.midi === null ? -1 : vs.syl, 'v'); });
    fpts.push({ f: qrot(B, N0).map(x => x * rb), t: tt + dt });
  }
  return { voices: st.map((s, j) => ({ pts: s.pts, segs: ev[j].segs, cons: ev[j].cons.filter(c => c.t < T), R: qmul(B, s.V) })), frame, fpts, T };
}
usePiece('schubert');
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
  const multi = () => PIECE.voices.length > 1;
  function legend() {
    const allSyl = PIECE.voices.flatMap(v => v.syl);
    usedVowels = new Set(allSyl.map(s => s[2])); usedCons = new Set(allSyl.flatMap(s => (s[1] + ' ' + s[3]).split(' ').filter(Boolean)));
    usedBass = new Set(PIECE.frame.map(b => b[0] % 12));
    leg.innerHTML = '';
    const item = (name, col, dashed) => { const s = document.createElement('span'); const k = document.createElement('i'); if (dashed !== undefined) { k.id = 'avLegBass'; k.style.background = 'transparent'; k.style.borderTop = '2px ' + (dashed ? 'dashed ' : 'solid ') + css('--muted'); } else k.style.background = css(col); s.append(k, document.createTextNode(name)); leg.appendChild(s); };
    if (PIECE.colourBy === 'phrase') PIECE.lines.forEach((n, i) => item(n, PCOL[i % PCOL.length]));
    else { const seen = new Set(); PIECE.voices.forEach(v => { const n = v.group || v.name; if (!seen.has(n)) { seen.add(n); item(n, v.col); } }); }
    item(PIECE.frameName, null, LAYOUT !== 'depth');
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
    const colours = {}; const col = v => colours[v] || (colours[v] = css(v));
    const P = v => { const p = proj(v); return [c + p[0]*R, c - p[1]*R, p[2]]; };
    ctx.clearRect(0, 0, Wc, Wc); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.strokeStyle = col('--rule'); ctx.lineWidth = dpr; ctx.stroke();
    let prev = null;
    for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2, q = P([Math.cos(a), 0, Math.sin(a)]); if (prev) { ctx.globalAlpha = q[2] > 0 ? 0.6 : 0.18; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.strokeStyle = col('--muted'); ctx.stroke(); } prev = q; }
    if (LAYOUT === 'depth') {
      ctx.setLineDash([2 * dpr, 5 * dpr]); ctx.font = `${10 * dpr}px sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      PIECE.shells.filter(m => radiusOf(m) > 0.05 && radiusOf(m) <= 1.001).forEach(m => { const r = radiusOf(m) * R; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.strokeStyle = col('--faint'); ctx.lineWidth = dpr; ctx.stroke(); ctx.globalAlpha = 0.7; ctx.fillStyle = col('--faint'); ctx.fillText(PC[m % 12] + (Math.floor(m / 12) - 1), c + r + 3 * dpr, c - 6 * dpr); });
      ctx.setLineDash([]);
    }
    ctx.font = `${11 * dpr}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    usedBass.forEach(pc => { const a = bassAxis(pc + 36), q = P(a.map(x => x * 1.1)); ctx.globalAlpha = q[2] > 0 ? 0.95 : 0.3; ctx.fillStyle = col('--muted'); ctx.fillText(PC[pc], q[0], q[1]); });
    IPA_RING.forEach(s => { const v = usedVowels.has(s), k = usedCons.has(s); const q = P(axisOf(s)); ctx.globalAlpha = q[2] > 0 ? (v || k ? 0.9 : 0.25) : 0.12; ctx.beginPath(); ctx.arc(q[0], q[1], (v ? 2.8 : k ? 2 : 1.1) * dpr, 0, 7); ctx.fillStyle = v || k ? col('--ink') : col('--muted'); ctx.fill(); });
    const lim = cursorT === null ? Infinity : cursorT, dp = LAYOUT === 'depth', many = multi();
    // batched polyline: consecutive segments with the same style share one stroke
    let key = null, open = false;
    const flush = () => { if (open) ctx.stroke(); open = false; };
    const seg = (a, b, style) => {
      const k = style.join('|');
      if (k !== key || !open) { flush(); key = k; ctx.strokeStyle = style[0]; ctx.globalAlpha = style[1]; ctx.lineWidth = style[2]; ctx.setLineDash(style[3] ? [3 * dpr, 4 * dpr] : []); ctx.beginPath(); ctx.moveTo(a[0], a[1]); open = true; }
      ctx.lineTo(b[0], b[1]);
    };
    const fp = M.fpts.map(x => P(x.f)), vp = M.voices.map(v => v.pts.map(x => P(x.p)));
    for (const front of [false, true]) {
      for (let i = 1; i < fp.length; i++) {
        const a = fp[i - 1], b = fp[i]; if (((a[2] + b[2]) > 0) !== front) { key = null; continue; }
        seg(a, b, [col('--muted'), front ? (dp ? 0.85 : 0.45) : (dp ? 0.3 : 0.12), (dp ? 1.6 : 1) * dpr, !dp]);
      }
      flush(); key = null;
      M.voices.forEach((v, j) => {
        const voice = PIECE.voices[j], pts = v.pts, pp = vp[j];
        for (let i = 1; i < pts.length; i++) {
          const a = pp[i - 1], b = pp[i];
          if (((a[2] + b[2]) > 0) !== front) { key = null; continue; }
          const rest = pts[i].syl < 0; if (many && rest) { key = null; continue; }
          const ph = PIECE.colourBy === 'phrase' ? phraseOf(voice, pts[i].syl) : 0;
          const colour = rest ? col('--muted') : PIECE.colourBy === 'phrase' ? col(PCOL[ph % PCOL.length]) : col(voice.col);
          const done = pts[i].t <= lim + 1e-9;
          let fade = done ? 1 : 0.25;
          if (many && cursorT !== null) {   // playing several voices: the last bar bright, older parts faint, the future hidden
            if (!done) { key = null; continue; }
            fade = pts[i].t > cursorT - PIECE.trail ? 1 : 0.14;
          }
          seg(a, b, [colour, (front ? 0.95 : 0.22) * fade * (many ? 0.85 : 1), (pts[i].kind === 'c' ? 1 : (many ? 1.6 : 2.1)) * (front ? 1 : 0.7) * dpr, false]);
        }
        flush(); key = null;
      });
    }
    ctx.setLineDash([]);
    ctx.font = `${12 * dpr}px 'Noto Sans','Segoe UI','Apple Symbols',sans-serif`;
    const lab = new Map(); usedVowels.forEach(s => { const d = axisOf(s), k = d.map(x => x.toFixed(3)).join(); if (!lab.has(k)) lab.set(k, { d, t: [] }); lab.get(k).t.push(s); });
    lab.forEach(({ d, t }) => { const q = P(d.map(x => x * 1.09)); if (q[2] <= 0) return; ctx.globalAlpha = 0.9; ctx.fillStyle = col('--ink'); ctx.fillText(t.sort((x, y) => x.length - y.length).join(' · '), q[0], q[1]); });
    const lead = M.voices[PIECE.lead], lv = PIECE.voices[PIECE.lead];
    const s0 = P(lead.pts[0].p); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(s0[0], s0[1], 5 * dpr, 0, 7); ctx.fillStyle = col(many ? lv.col : PCOL[0]); ctx.fill();
    const e = P(lead.pts[lead.pts.length - 1].p); ctx.beginPath(); ctx.arc(e[0], e[1], 5 * dpr, 0, 7); ctx.strokeStyle = col(many ? lv.col : PCOL[(PIECE.lines.length - 1) % PCOL.length]); ctx.lineWidth = 1.8 * dpr; ctx.stroke();
    if (cursorT !== null) {
      M.voices.forEach((v, j) => {
        let i = 0; while (i < v.pts.length - 1 && v.pts[i + 1].t <= cursorT) i++;
        if (many && v.pts[i].syl < 0) return;
        const q = P(v.pts[i].p); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(q[0], q[1], (many ? 4 : 6) * dpr, 0, 7); ctx.fillStyle = many ? col(PIECE.voices[j].col) : col('--ink'); ctx.fill();
      });
    }
    ctx.globalAlpha = 1;
  }
  const fmt = x => (x >= 0 ? '' : '−') + Math.abs(x).toFixed(3);
  function aa(q) { let w = q[0], v = q.slice(1); if (w < 0) { w = -w; v = v.map(x => -x); } const ang = 2 * Math.acos(Math.min(1, w)), s = Math.sqrt(Math.max(0, 1 - w*w)); return { ang: ang * 180 / Math.PI, ax: s < 1e-9 ? [0, 1, 0] : v.map(x => x / s) }; }
  const name = m => PC[m % 12] + (Math.floor(m / 12) - 1);
  function idle() {
    const fin = aa(M.voices[PIECE.lead].R); now.innerHTML = ''; const b = document.createElement('b'); b.textContent = PIECE.caption + ' ';
    const sung = PIECE.voices.reduce((t, v) => t + v.notes.filter(n => n[0] !== null).length, 0), syl = PIECE.voices.reduce((t, v) => t + v.syl.length, 0);
    const who = multi() ? `${PIECE.voices.length} voices, ${sung} sung notes on ${syl} syllables, ${PIECE.frame.length} organ notes. Final turn of ${PIECE.voices[PIECE.lead].name}` : `${sung} sung notes on ${syl} syllables, ${PIECE.frame.length} bass notes. Final turn of the sphere`;
    now.append(b, document.createTextNode(`${who}: ${fin.ang.toFixed(1)}° about (${fin.ax.map(fmt).join(', ')}).`));
  }
  function showAt(t) {
    const b = M.frame.find(x => t >= x.t0 && t < x.t1);
    now.innerHTML = '';
    const groups = new Map();
    M.voices.forEach((v, j) => {
      const s = v.segs.find(x => t >= x.t0 && t < x.t1); if (!s || s.syl < 0) return;
      const row = PIECE.voices[j].syl[s.syl], ipa = '[' + (row[1] + ' ' + row[2] + ' ' + row[3]).replace(/\s+/g, '') + ']', k = row[0] + ipa;
      if (!groups.has(k)) groups.set(k, { text: row[0], ipa, who: [] }); groups.get(k).who.push(multi() ? PIECE.voices[j].short : `voice ${name(s.midi)} turning around [${row[2]}]`);
    });
    if (!groups.size) { now.textContent = `rest in the voice${multi() ? 's' : ''}  ·  ${PIECE.frameName.toLowerCase()} ${b ? name(b.midi) : ''} carries the frame`; return; }
    let first = true;
    groups.forEach(g => { if (!first) now.append(document.createTextNode('   ·   ')); first = false; const b1 = document.createElement('b'); b1.textContent = g.text + ' '; const ip = document.createElement('span'); ip.className = 'av-ipa'; ip.textContent = g.ipa; now.append(b1, ip, document.createTextNode(' ' + g.who.join(' '))); });
    now.append(document.createTextNode(`   ·   ${multi() ? 'organ' : 'bass'} ${b ? name(b.midi) : ''}`));
  }
  function setLayout(l) { LAYOUT = l; usePiece(Object.keys(PIECES).find(k => PIECES[k] === PIECE)); M = build(); const lb = document.getElementById('avLegBass'); if (lb) lb.style.borderTopStyle = l === 'depth' ? 'solid' : 'dashed'; ['Depth', 'Surface'].forEach(n => { const b = document.getElementById('avLay' + n); if (b) b.setAttribute('aria-pressed', String(n.toLowerCase() === l)); }); if (cursorT === null) idle(); draw(); }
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
  function tone(m, start, len, type, vol, out) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0, start); g.gain.linearRampToValueAtTime(vol, start + 0.03); g.gain.setValueAtTime(vol, start + Math.max(0.03, len - 0.06)); g.gain.linearRampToValueAtTime(0, start + len);
    o.connect(g).connect(out); o.start(start); o.stop(start + len + 0.02); nodes.push(o);
  }
  document.getElementById('avPlay').onclick = async () => {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!ac) ac = new AC(); await ac.resume();
    t0 = ac.currentTime + 0.15;
    const out = ac.createGain(); out.gain.value = 1 / Math.sqrt(PIECE.voices.length); out.connect(ac.destination);
    M.voices.forEach(v => v.segs.forEach(s => { if (s.midi !== null) tone(s.midi, t0 + s.t0 * PIECE.whole, (s.t1 - s.t0) * PIECE.whole, 'triangle', 0.16, out); }));
    M.frame.forEach(b => tone(b.midi + PIECE.bassUp, t0 + b.t0 * PIECE.whole, (b.t1 - b.t0) * PIECE.whole * 0.9, 'sine', 0.12, ac.destination));
    document.getElementById('avPlay').disabled = true; document.getElementById('avStop').disabled = false;
    const loop = () => { const t = (ac.currentTime - t0) / PIECE.whole; if (t >= M.T) { stop(); return; } cursorT = Math.max(0, t); if (!reduced) view.yaw += 0.0015; showAt(cursorT); draw(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  };
  document.getElementById('avStop').onclick = stop;
})();
