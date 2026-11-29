(function (root) {
  'use strict';

  const range = (a, b) => { const o = []; for (let c = a; c <= b; c++) o.push(c); return o; };
  const ch = c => String.fromCodePoint(c);
  const hex = n => n.toString(16).toUpperCase().padStart(2, '0');

  const TRANSLIT = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss', 'ẞ': 'ss', 'æ': 'ae', 'œ': 'oe', 'ø': 'o', 'þ': 'th', 'ð': 'd', 'ł': 'l', 'đ': 'd', 'ı': 'i' };
  const stripMarks = s => s.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');

  // ---------- rings ----------
  const LATIN26 = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const AUSTRIAN30 = 'aäbcdefghijklmnoöpqrsßtuüvwxyz'.split('');
  const WESTERN114 = range(65, 90).concat(range(97, 122), range(0xC0, 0xFF).filter(c => c !== 0xD7 && c !== 0xF7)).map(ch);
  const ASCII95 = range(0x20, 0x7E).map(ch);
  const BYTE256 = range(0, 255).map(b => b);

  const IPA_CONS = ['p', 'b', 'm', 'pf', 'f', 'v', 'w', 'θ', 'ð', 't', 'd', 'n', 'ts', 's', 'z', 'r', 'ɹ', 'l', 'ʃ', 'ʒ', 'tʃ', 'dʒ', 'ç', 'j', 'k', 'g', 'ŋ', 'x', 'ʁ', 'h', 'ʔ'];
  const IPA_VOW = ['i', 'iː', 'ɪ', 'y', 'yː', 'ʏ', 'e', 'eː', 'ø', 'øː', 'œ', 'ɛ', 'ɛː', 'æ', 'ɜː', 'ə', 'ɐ', 'a', 'aː', 'ʌ', 'ɑː', 'ɒ', 'ɔ', 'ɔː', 'o', 'oː', 'ʊ', 'u', 'uː'];
  const IPA_DIPH = ['aɪ', 'aʊ', 'ɔʏ', 'ɔɪ', 'eɪ', 'oʊ', 'əʊ', 'ɪə', 'eə', 'ʊə'];
  const IPA_RING = IPA_CONS.concat(IPA_VOW, IPA_DIPH);
  const IPA_SORTED = IPA_RING.slice().sort((a, b) => b.length - a.length);

  // ---------- helpers ----------
  function wordsOf(text) {
    // returns [{word, chars:[...]}] split on whitespace, keeping punctuation inside words
    return text.split(/\s+/).filter(Boolean);
  }

  // Generic per-character encoder for rings whose tokens are single characters.
  // map(char) -> array of ring tokens (possibly several, e.g. ö -> o,e) or null (skip)
  function encodeChars(text, ring, map, opts) {
    const index = new Map(ring.map((t, i) => [t, i]));
    const tokens = [], skipped = [];
    let word = 0, prevSpace = true;
    for (const c of text) {
      if (/\s/u.test(c)) {
        if (!prevSpace) word++;
        prevSpace = true;
        if (opts && opts.spaceToken !== undefined && index.has(opts.spaceToken)) {
          tokens.push({ slot: index.get(opts.spaceToken), word: -1, space: true, src: ' ', label: '␣' });
        }
        continue;
      }
      prevSpace = false;
      const out = map(c);
      if (!out) { skipped.push(c); continue; }
      let any = false;
      for (const t of out) {
        if (!index.has(t)) continue;
        tokens.push({ slot: index.get(t), word, space: false, src: c, label: t });
        any = true;
      }
      if (!any) skipped.push(c);
    }
    return { tokens: trimSpaces(tokens), skipped };
  }

  function trimSpaces(tokens, keepRuns) {
    let a = 0, b = tokens.length;
    while (a < b && tokens[a].space) a++;
    while (b > a && tokens[b - 1].space) b--;
    // collapse runs of spaces
    const out = [];
    for (let i = a; i < b; i++) {
      if (!keepRuns && tokens[i].space && out.length && out[out.length - 1].space) continue;
      out.push(tokens[i]);
    }
    return out;
  }

  function encodeBytes(text, byteFn) {
    // byteFn(char) -> array of byte values
    const tokens = [], skipped = [];
    let word = 0, prevSpace = true;
    for (const c of text) {
      const isSp = /\s/u.test(c);
      if (isSp) { if (!prevSpace) word++; prevSpace = true; }
      else prevSpace = false;
      const bytes = byteFn(c);
      if (!bytes) { skipped.push(c); continue; }
      for (const b of bytes) tokens.push({ slot: b, word: isSp ? -1 : word, space: isSp, src: c, label: hex(b) });
    }
    return { tokens: trimSpaces(tokens, true), skipped };
  }

  const utf8Bytes = c => Array.from(new TextEncoder().encode(c));
  const utf16Units = c => { const u = []; for (let i = 0; i < c.length; i++) u.push(c.charCodeAt(i)); return u; };

  // ---------- German / Austrian rule-based G2P (approximate) ----------
  const DE_OVERRIDES = {
    christopher: 'ˈkrɪstɔfɐ', frederick: 'ˈfreːdərɪk', che: 'tʃe', 'bösch': 'bœʃ',
    und: 'ʊnt', der: 'deːɐ', die: 'diː', das: 'das', ist: 'ɪst', ich: 'ɪç', nicht: 'nɪçt', gott: 'gɔt', 'grüß': 'gryːs'
  };
  const EN_OVERRIDES = {
    christopher: 'ˈkɹɪstəfə', frederick: 'ˈfɹɛdɹɪk', che: 'tʃeɪ', 'bösch': 'bɜːʃ',
    the: 'ðə', a: 'ə', of: 'ɒv', to: 'tuː', and: 'ænd', is: 'ɪz', you: 'juː', i: 'aɪ', hello: 'həˈləʊ', world: 'wɜːld',
    quick: 'kwɪk', brown: 'bɹaʊn', fox: 'fɒks', jumps: 'dʒʌmps', over: 'əʊvə', lazy: 'leɪzi', dog: 'dɒg'
  };

  const isV = c => /[aeiouäöüy]/.test(c || '');
  function g2pGermanWord(w) {
    if (DE_OVERRIDES[w]) return DE_OVERRIDES[w];
    const s = w.replace(/[^a-zäöüß]/g, '');
    let out = '', i = 0;
    const consAfter = j => { let n = 0; while (j < s.length && !isV(s[j])) { n++; j++; } return n; };
    const longV = { a: 'aː', e: 'eː', i: 'iː', o: 'oː', u: 'uː', 'ä': 'ɛː', 'ö': 'øː', 'ü': 'yː', y: 'yː' };
    const shortV = { a: 'a', e: 'ɛ', i: 'ɪ', o: 'ɔ', u: 'ʊ', 'ä': 'ɛ', 'ö': 'œ', 'ü': 'ʏ', y: 'ʏ' };
    const devoice = { b: 'p', d: 't', g: 'k' };
    const atEnd = j => j >= s.length || !s.slice(j).match(/[aeiouäöüy]/);
    while (i < s.length) {
      const r = s.slice(i);
      const prev = s[i - 1];
      let m;
      if ((m = r.match(/^tsch/))) { out += 'tʃ'; i += 4; continue; }
      if ((m = r.match(/^sch/))) { out += 'ʃ'; i += 3; continue; }
      if (i === 0 && (m = r.match(/^s([pt])/))) { out += 'ʃ' + m[1]; i += 2; continue; }
      if ((m = r.match(/^chs/))) { out += 'ks'; i += 3; continue; }
      if ((m = r.match(/^ch/))) {
        if (i === 0) out += 'k';
        else out += /[aou]/.test(prev) && !/(e|ä)u$/.test(s.slice(0, i)) ? 'x' : 'ç';
        i += 2; continue;
      }
      if (r.startsWith('ck')) { out += 'k'; i += 2; continue; }
      if (r.startsWith('ph')) { out += 'f'; i += 2; continue; }
      if (r.startsWith('th')) { out += 't'; i += 2; continue; }
      if (r.startsWith('qu')) { out += 'kv'; i += 2; continue; }
      if (r.startsWith('ng')) { out += 'ŋ'; i += 2; continue; }
      if (r.startsWith('nk')) { out += 'ŋk'; i += 2; continue; }
      if (r.startsWith('tz')) { out += 'ts'; i += 2; continue; }
      if (r.startsWith('pf')) { out += 'pf'; i += 2; continue; }
      if (r.startsWith('ie')) { out += 'iː'; i += 2; continue; }
      if (/^(ei|ai|ey|ay)/.test(r)) { out += 'aɪ'; i += 2; continue; }
      if (/^(eu|äu)/.test(r)) { out += 'ɔʏ'; i += 2; continue; }
      if (r.startsWith('au')) { out += 'aʊ'; i += 2; continue; }
      if (/^(aa|ee|oo)/.test(r)) { out += longV[r[0]]; i += 2; continue; }
      if (r === 'er' && i > 0) { out += 'ɐ'; i += 2; continue; }
      if (r === 'e' && i > 0) { out += 'ə'; i += 1; continue; }
      if (/^e[nlm]$/.test(r) && i > 0) { out += 'ə' + r[1]; i += 2; continue; }
      if (i === 0 && /^(be|ge)[^aeiouäöüh]/.test(r) && s.length > 5) { out += r[0] === 'b' ? 'bə' : 'gə'; i += 2; continue; }
      const c = s[i];
      if (isV(c)) {
        if (s[i + 1] === 'h' && !isV(s[i + 2])) { out += longV[c]; i += 2; continue; }
        const n = consAfter(i + 1);
        const dbl = s[i + 1] && s[i + 1] === s[i + 2];
        out += (n >= 2 || dbl || (n === 1 && atEnd(i + 1) && s.length > 3)) ? shortV[c] : longV[c];
        i++; continue;
      }
      if (c === s[i + 1]) { i++; continue; } // double consonant
      const next = s[i + 1];
      if (devoice[c] && (!next || (!isV(next) && next !== 'l' && next !== 'r'))) { out += devoice[c]; i++; continue; }
      const map = { 'ß': 's', v: 'f', w: 'v', z: 'ts', x: 'ks', j: 'j', y: 'j', h: 'h', r: 'r', c: /[eiy]/.test(next || '') ? 'ts' : 'k' };
      if (c === 's') { out += (i === 0 || isV(prev)) && isV(next) ? 'z' : 's'; i++; continue; }
      out += map[c] || c;
      i++;
    }
    return out;
  }

  function g2pEnglishWord(w) {
    if (EN_OVERRIDES[w]) return EN_OVERRIDES[w];
    let s = stripMarks(w).replace(/[^a-z]/g, '');
    const magicE = /[aeiou][^aeiouwxy]e$/.test(s) && s.length > 3;
    if (magicE || (s.endsWith('e') && s.length > 2 && !/[aeiou]e$/.test(s))) s = s.slice(0, -1);
    let out = '', i = 0;
    const magicLong = { a: 'eɪ', e: 'iː', i: 'aɪ', o: 'əʊ', u: 'juː' };
    const shortV = { a: 'æ', e: 'ɛ', i: 'ɪ', o: 'ɒ', u: 'ʌ', y: 'ɪ' };
    const rules = [
      ['tch', 'tʃ'], ['igh', 'aɪ'], ['sh', 'ʃ'], ['ch', 'tʃ'], ['th', 'θ'], ['ph', 'f'], ['wh', 'w'], ['ck', 'k'], ['ng', 'ŋ'], ['qu', 'kw'],
      ['ee', 'iː'], ['ea', 'iː'], ['oo', 'uː'], ['ai', 'eɪ'], ['ay', 'eɪ'], ['oi', 'ɔɪ'], ['oy', 'ɔɪ'], ['ou', 'aʊ'], ['ow', 'aʊ'],
      ['oa', 'əʊ'], ['au', 'ɔː'], ['aw', 'ɔː'], ['ar', 'ɑː'], ['or', 'ɔː'], ['er', 'ɜː'], ['ir', 'ɜː'], ['ur', 'ɜː']
    ];
    while (i < s.length) {
      const r = s.slice(i);
      if (r === 'er' && i > 0) { out += 'ə'; i += 2; continue; }
      if (r === 'y' && i > 0) { out += 'i'; i++; continue; }
      const hit = rules.find(([g]) => r.startsWith(g));
      if (hit) { out += hit[1]; i += hit[0].length; continue; }
      const c = s[i], next = s[i + 1];
      if (/[aeiouy]/.test(c)) {
        const lastVowel = magicE && !/[aeiouy]/.test(s.slice(i + 1));
        out += lastVowel ? magicLong[c] || shortV[c] : shortV[c];
        i++; continue;
      }
      if (c === s[i + 1]) { i++; continue; }
      const map = { c: /[eiy]/.test(next || '') ? 's' : 'k', j: 'dʒ', r: 'ɹ', x: 'ks', y: 'j', g: /[eiy]/.test(next || '') && i > 0 ? 'dʒ' : 'g' };
      out += map[c] || c;
      i++;
    }
    return out;
  }

  function toIPA(text, lang) {
    const g = lang === 'en' ? g2pEnglishWord : g2pGermanWord;
    return text.normalize('NFC').toLowerCase().split(/\s+/).filter(Boolean)
      .map(w => g(w.replace(/[^\p{L}]/gu, ''))).filter(Boolean).join(' ');
  }

  function tokenizeIPA(ipa) {
    const tokens = [], skipped = [];
    const words = ipa.normalize('NFC').replace(/[\/\[\]ˈˌ.]/g, '').replace(/:/g, 'ː').replace(/\u0261/g, 'g').split(/\s+/).filter(Boolean);
    const index = new Map(IPA_RING.map((t, i) => [t, i]));
    words.forEach((w, wi) => {
      let i = 0;
      while (i < w.length) {
        const hit = IPA_SORTED.find(t => w.startsWith(t, i));
        if (hit) { tokens.push({ slot: index.get(hit), word: wi, space: false, src: hit, label: hit }); i += hit.length; }
        else { skipped.push(w[i]); i++; }
      }
    });
    return { tokens, skipped };
  }

  // ---------- Unicode scripts ring (dynamic within fixed sectors) ----------
  const SCRIPTS = ['Latin', 'Greek', 'Cyrillic', 'Armenian', 'Georgian', 'Hebrew', 'Arabic', 'Devanagari', 'Bengali', 'Tamil', 'Thai', 'Hangul', 'Hiragana', 'Katakana', 'Han', 'Ethiopic'];
  const SCRIPT_RE = SCRIPTS.map(n => [n, new RegExp('^\\p{Script=' + n + '}$', 'u')]);
  function scriptOf(c) {
    for (const [n, re] of SCRIPT_RE) if (re.test(c)) return n;
    if (/^[\p{Extended_Pictographic}]$/u.test(c)) return 'Emoji';
    if (/^[\p{P}\p{Zs}]$/u.test(c)) return 'Punctuation';
    if (/^\p{N}$/u.test(c)) return 'Digits';
    return 'Other';
  }
  const UNICODE_SECTORS = SCRIPTS.concat(['Digits', 'Punctuation', 'Emoji', 'Other']);

  function encodeUnicode(text) {
    const chars = [...text];
    const bySector = new Map(UNICODE_SECTORS.map(s => [s, new Set()]));
    for (const c of chars) {
      if (/\s/u.test(c)) continue;
      bySector.get(scriptOf(c)).add(c);
    }
    bySector.get('Punctuation').add(' ');
    // fixed sector sizes: each sector gets equal arc; inside, the text's distinct chars spread by code point
    const ring = [], sectorOfSlot = [];
    const perSector = Math.max(24, ...[...bySector.values()].map(v => v.size));
    UNICODE_SECTORS.forEach((s, si) => {
      const list = [...bySector.get(s)].sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
      const n = list.length;
      for (let k = 0; k < perSector; k++) { ring.push(null); sectorOfSlot.push(si); }
      list.slice(0, perSector).forEach((c, k) => {
        ring[si * perSector + Math.floor(k * perSector / Math.min(n, perSector))] = c;
      });
    });
    const index = new Map();
    ring.forEach((c, i) => { if (c !== null) index.set(c, i); });
    const tokens = [], skipped = [];
    let word = 0, prevSpace = true;
    for (const c of chars) {
      if (/\s/u.test(c)) { if (!prevSpace) word++; prevSpace = true; tokens.push({ slot: index.get(' '), word: -1, space: true, src: ' ', label: '␣' }); continue; }
      prevSpace = false;
      if (!index.has(c)) { skipped.push(c); continue; }
      tokens.push({ slot: index.get(c), word, space: false, src: c, label: 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') });
    }
    return { tokens: trimSpaces(tokens), skipped, ring: ring.map(c => c === null ? '' : c), sectors: UNICODE_SECTORS, sectorSize: perSector };
  }


  // ---------- assembly: text -> program -> machine code bytes ----------
  function petscii(c) {
    const cp = c.codePointAt(0);
    if (cp >= 0x61 && cp <= 0x7A) return [cp - 0x20];          // a-z -> 0x41-0x5A (lowercase mode)
    if (cp >= 0x41 && cp <= 0x5A) return [cp + 0x80];          // A-Z -> 0xC1-0xDA
    if (cp >= 0x20 && cp <= 0x3F) return [cp];                 // space, digits, punctuation
    if (cp === 0x40) return [0x40];
    const l = c.toLowerCase(), t = TRANSLIT[l];
    if (t) return t.split('').map((x, i) => (i === 0 && c !== l) ? x.codePointAt(0) + 0x60 : x.codePointAt(0) - 0x20);
    const b = stripMarks(c);
    if (b !== c && /^[A-Za-z]$/.test(b)) return petscii(b);
    return null;
  }
  const h2 = n => '$' + hex(n);

  function encode6502(text) {
    const tokens = [], skipped = [], lines = ['        * = $C000          ; start address 49152', ''];
    let word = 0, prevSpace = true;
    const push = (bytes, w, sp, src, asmLine, note) => {
      bytes.forEach(b => tokens.push({ slot: b, word: w, space: sp, src, label: hex(b) }));
      lines.push(asmLine.padEnd(27) + '; ' + bytes.map(hex).join(' ').padEnd(10) + (note || ''));
    };
    for (const c of text) {
      const sp = /\s/u.test(c);
      if (sp) { if (!prevSpace) word++; prevSpace = true; }
      else prevSpace = false;
      const codes = sp ? [0x20] : petscii(c);
      if (!codes) { skipped.push(c); continue; }
      codes.forEach(code => {
        push([0xA9, code], sp ? -1 : word, sp, c, `        LDA #${h2(code)}`, `'${sp ? '␣' : c}'`);
        push([0x20, 0xD2, 0xFF], sp ? -1 : word, sp, c, '        JSR $FFD2          ');
      });
    }
    push([0x60], word, false, 'RTS', '        RTS                ');
    lines.splice(2, 0, '        ; CHROUT ($FFD2) prints the PETSCII code in A', '');
    return { tokens: trimSpaces(tokens, true), skipped, listing: lines.join('\n'), continuous: true };
  }

  function encodeX64(text) {
    const data = Array.from(new TextEncoder().encode(text));
    const tokens = [], lines = ['; Linux x86-64: build the text on the stack, write(1, rsp, len), exit(0)', ''];
    let ins = 0;
    const emit = (bytes, asmLine, src) => {
      bytes.forEach(b => tokens.push({ slot: b, word: ins, space: false, src: src || asmLine.trim().split(/\s+/)[0], label: hex(b) }));
      lines.push('    ' + asmLine.padEnd(34) + '; ' + bytes.map(hex).join(' '));
      ins++;
    };
    const padded = data.slice();
    while (padded.length % 8) padded.push(0);
    if (!padded.length) padded.push(0, 0, 0, 0, 0, 0, 0, 0);
    const chunks = [];
    for (let i = 0; i < padded.length; i += 8) chunks.push(padded.slice(i, i + 8));
    for (let k = chunks.length - 1; k >= 0; k--) {
      const ch = chunks[k];
      const val = '0x' + ch.slice().reverse().map(hex).join('');
      const txt = new TextDecoder().decode(new Uint8Array(ch.filter(b => b))).replace(/\s/g, '␣');
      emit([0x48, 0xB8].concat(ch), `movabs rax, ${val}`, txt || 'pad');
      emit([0x50], 'push rax', txt || 'pad');
    }
    const le32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
    emit([0x48, 0x89, 0xE6], 'mov rsi, rsp');
    emit([0xBA].concat(le32(data.length)), `mov edx, ${data.length}`);
    emit([0xBF, 1, 0, 0, 0], 'mov edi, 1');
    emit([0xB8, 1, 0, 0, 0], 'mov eax, 1');
    emit([0x0F, 0x05], 'syscall');
    emit([0xB8, 60, 0, 0, 0], 'mov eax, 60');
    emit([0x31, 0xFF], 'xor edi, edi');
    emit([0x0F, 0x05], 'syscall');
    return { tokens, skipped: [], listing: lines.join('\n'), continuous: true };
  }


  // ---------- Morse code (ITU, plus German Ä Ö Ü CH ß) ----------
  const MORSE = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--',
    N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
    'Ä': '.-.-', 'Ö': '---.', 'Ü': '..--', CH: '----', 'ß': '...--..',
    0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.',
    '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...',
    ':': '---...', ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '@': '.--.-.'
  };
  const MORSE_RING = Object.keys(MORSE).sort((a, b) => {
    const x = MORSE[a], y = MORSE[b];
    if (x.length !== y.length) return x.length - y.length;
    return x < y ? -1 : x > y ? 1 : 0; // '-' (0x2D) sorts before '.' (0x2E), so invert below
  });
  MORSE_RING.sort((a, b) => {
    const x = MORSE[a], y = MORSE[b];
    if (x.length !== y.length) return x.length - y.length;
    const bx = parseInt(x.replace(/\./g, '0').replace(/-/g, '1'), 2), by = parseInt(y.replace(/\./g, '0').replace(/-/g, '1'), 2);
    return bx - by;
  });
  const prettyMorse = c => c.replace(/\./g, '·').replace(/-/g, '−');

  function encodeMorse(text) {
    const index = new Map(MORSE_RING.map((k, i) => [k, i]));
    const tokens = [], skipped = [];
    const chars = [...text.normalize('NFC')];
    let word = 0, prevSpace = true;
    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if (/\s/u.test(c)) { if (!prevSpace) word++; prevSpace = true; continue; }
      prevSpace = false;
      let key = c === 'ß' || c === 'ẞ' ? 'ß' : c.toUpperCase();
      if (key === 'C' && chars[i + 1] && chars[i + 1].toUpperCase() === 'H') { key = 'CH'; i++; }
      if (!MORSE[key]) {
        const b = stripMarks(key);
        if (MORSE[b] && b.length === 1) key = b;
        else { skipped.push(c); continue; }
      }
      tokens.push({ slot: index.get(key), word, space: false, src: key, label: prettyMorse(MORSE[key]) });
    }
    return { tokens, skipped };
  }

  // ---------- Braille (German uncontracted, "Vollschrift"), 6-dot cells ----------
  const dots = s => s.split('').reduce((m, d) => m | (1 << (+d - 1)), 0);
  const BRAILLE_DE = {
    a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134',
    n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356',
    'ä': '345', 'ö': '246', 'ü': '1256', 'ß': '2346',
    sch: '156', 'äu': '34', au: '16', eu: '126', ei: '146', ch: '1456', ie: '346', st: '23456',
    ',': '2', ';': '23', ':': '25', '?': '26', '!': '235', '.': '3', '-': '36', '(': '2356', ')': '2356', "'": '6'
  };
  const BRAILLE_NUM = '3456';
  const BRAILLE_DIGIT = { 1: 'a', 2: 'b', 3: 'c', 4: 'd', 5: 'e', 6: 'f', 7: 'g', 8: 'h', 9: 'i', 0: 'j' };
  const BRAILLE_RING = range(0, 63).map(m => String.fromCharCode(0x2800 + m));
  const BRAILLE_GROUPS = ['sch', 'äu', 'au', 'eu', 'ei', 'ch', 'ie', 'st'];

  function encodeBraille(text) {
    const tokens = [], skipped = [];
    const s = [...text.normalize('NFC')];
    let word = 0, prevSpace = true, inNumber = false;
    const put = (m, src) => tokens.push({ slot: m, word, space: false, src, label: String.fromCharCode(0x2800 + m) });
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (/\s/u.test(c)) { if (!prevSpace) word++; prevSpace = true; inNumber = false; continue; }
      prevSpace = false;
      if (/[0-9]/.test(c)) {
        if (!inNumber) { put(dots(BRAILLE_NUM), '#'); inNumber = true; }
        put(dots(BRAILLE_DE[BRAILLE_DIGIT[c]]), c); continue;
      }
      inNumber = false;
      const rest = s.slice(i, i + 3).join('').toLowerCase();
      const grp = BRAILLE_GROUPS.find(g => rest.startsWith(g));
      if (grp) { put(dots(BRAILLE_DE[grp]), grp); i += grp.length - 1; continue; }
      let l = c === 'ẞ' ? 'ß' : c.toLowerCase();
      if (!BRAILLE_DE[l]) { const b = stripMarks(l); if (BRAILLE_DE[b] && b.length === 1) l = b; else { skipped.push(c); continue; } }
      put(dots(BRAILLE_DE[l]), l);
    }
    return { tokens, skipped };
  }


  // ---------- SO(3) walk on the sphere (unit quaternions) ----------
  const qmul = (a, b) => [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
  ];
  const qaxis = (v, ang) => { const s = Math.sin(ang / 2); return [Math.cos(ang / 2), v[0] * s, v[1] * s, v[2] * s]; };
  const qnorm = q => { const n = Math.hypot(...q); return q.map(x => x / n); };
  function qrot(q, v) {
    const p = qmul(qmul(q, [0, v[0], v[1], v[2]]), [q[0], -q[1], -q[2], -q[3]]);
    return [p[1], p[2], p[3]];
  }
  function fibAxes(N) {
    const g = Math.PI * (3 - Math.sqrt(5)), out = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(Math.max(0, 1 - y * y)), phi = i * g;
      out.push([r * Math.cos(phi), y, r * Math.sin(phi)]);
    }
    return out;
  }
  function axisAngle(q) {
    let w = q[0], v = q.slice(1);
    if (w < 0) { w = -w; v = v.map(x => -x); }
    const ang = 2 * Math.acos(Math.min(1, w)), s = Math.sqrt(Math.max(0, 1 - w * w));
    return { angle: ang, axis: s < 1e-9 ? [0, 1, 0] : v.map(x => x / s) };
  }
  // tokens -> path on the unit sphere. start point = north pole (0,1,0).
  function sphereWalk(tokens, N, alpha, steps) {
    steps = steps || 24;
    const axes = fibAxes(N), start = [0, 1, 0];
    let q = [1, 0, 0, 0];
    const segs = [], verts = [start];
    for (const t of tokens) {
      if (t.space) { segs.push({ gap: true }); continue; }
      const a = axes[t.slot], pts = [];
      for (let k = 0; k <= steps; k++) pts.push(qrot(qmul(q, qaxis(a, alpha * k / steps)), start));
      q = qnorm(qmul(q, qaxis(a, alpha)));
      segs.push({ word: t.word, slot: t.slot, pts });
      verts.push(pts[pts.length - 1]);
    }
    return { axes, segs, verts, q, aa: axisAngle(q) };
  }
  const quatDistance = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3])));

  // ---------- systems ----------
  const SYSTEMS = [
    {
      id: 'latin26', name: 'Latin a–z', group: 'Alphabets', ring: LATIN26, note: 'Umlauts and ß spelled out (ö → oe). Other accents dropped.',
      encode: t => encodeChars(t, LATIN26, c => {
        const l = c.toLowerCase();
        if (TRANSLIT[l]) return TRANSLIT[l].split('');
        const b = stripMarks(l);
        return /^[a-z]+$/.test(b) ? b.split('') : null;
      })
    },
    {
      id: 'austrian30', name: 'Austrian alphabet', group: 'Alphabets', ring: AUSTRIAN30, note: 'a–z with ä, ö, ü and ß. Other accents dropped.',
      encode: t => encodeChars(t, AUSTRIAN30, c => {
        const l = c === 'ẞ' ? 'ß' : c.toLowerCase();
        if (AUSTRIAN30.includes(l)) return [l];
        const b = stripMarks(l);
        return AUSTRIAN30.includes(b) ? [b] : null;
      })
    },
    {
      id: 'western114', name: 'Western Latin', group: 'Alphabets', ring: WESTERN114, note: 'The 114 letters of ISO 8859-1. Case-sensitive.',
      encode: t => encodeChars(t, WESTERN114, c => WESTERN114.includes(c) ? [c] : null)
    },
    {
      id: 'ascii95', name: 'ASCII', group: 'Character sets', ring: ASCII95, note: 'The 95 printable 7-bit characters, space included. Umlauts spelled out (ö → oe).',
      encode: t => encodeChars(t, ASCII95, c => {
        if (c.codePointAt(0) >= 0x21 && c.codePointAt(0) <= 0x7E) return [c];
        const l = c.toLowerCase(), up = c !== l;
        let o = TRANSLIT[l] || TRANSLIT[c];
        if (!o) { const b = stripMarks(c); return /^[\x21-\x7E]+$/.test(b) ? b.split('') : null; }
        if (up) o = o[0].toUpperCase() + o.slice(1);
        return o.split('');
      }, { spaceToken: ' ' })
    },
    {
      id: 'latin1', name: '8-bit Latin-1', group: 'Character sets', ring: BYTE256, bytes: true, note: 'ISO 8859-1, codes 0x00–0xFF. Characters above 0xFF are skipped.',
      encode: t => encodeBytes(t, c => c.codePointAt(0) <= 0xFF ? [c.codePointAt(0)] : null)
    },
    {
      id: 'utf8', name: 'UTF-8 bytes', group: 'Encodings', ring: BYTE256, bytes: true, universal: true, note: 'Accepts any text. 1 to 4 bytes per character.',
      encode: t => encodeBytes(t, utf8Bytes)
    },
    {
      id: 'utf16be', name: 'UTF-16 BE bytes', group: 'Encodings', ring: BYTE256, bytes: true, universal: true, note: 'Accepts any text. High byte first.',
      encode: t => encodeBytes(t, c => utf16Units(c).flatMap(u => [u >> 8, u & 255]))
    },
    {
      id: 'utf16le', name: 'UTF-16 LE bytes', group: 'Encodings', ring: BYTE256, bytes: true, universal: true, note: 'Accepts any text. Low byte first.',
      encode: t => encodeBytes(t, c => utf16Units(c).flatMap(u => [u & 255, u >> 8]))
    },
    {
      id: 'unicode', name: 'Unicode scripts', group: 'Encodings', dynamic: true, universal: true, note: 'Accepts any text. One sector per writing system.',
      encode: t => encodeUnicode(t)
    },
    {
      id: 'ipa', name: 'Phonetics (IPA)', group: 'Sound', ring: IPA_RING, phonetic: true, note: 'Approximate. Edit the IPA to match how you say it.',
      encode: (t, opts) => tokenizeIPA(opts && opts.ipa != null ? opts.ipa : toIPA(t, (opts && opts.lang) || 'de'))
    },
    {
      id: 'morse', name: 'Morse code', group: 'Signals', ring: MORSE_RING, note: 'Ring in Morse tree order: short codes first, dot before dash. CH, Ä, Ö, Ü and ß use the German codes.',
      encode: t => encodeMorse(t)
    },
    {
      id: 'braille', name: 'Braille (German)', group: 'Signals', ring: BRAILLE_RING, braille: true, note: 'German uncontracted Braille. All 64 six-dot cells, in dot-number order. Capitals are not marked.',
      encode: t => encodeBraille(t)
    },
    {
      id: 'asm6502', name: '6502 (Commodore 64)', group: 'Assembly', ring: BYTE256, bytes: true, note: 'Machine code that prints the text on a C64. Text in PETSCII; ö → oe.',
      encode: t => encode6502(t)
    },
    {
      id: 'x64', name: 'x86-64 (Linux)', group: 'Assembly', ring: BYTE256, bytes: true, universal: true, note: 'Machine code that prints the text on Linux. Accepts any text (UTF-8).',
      encode: t => encodeX64(t)
    }
  ];

  function decodeHexUTF8(hexStr) {
    const clean = hexStr.replace(/0x/gi, '').replace(/[^0-9a-f]/gi, '');
    if (!clean.length || clean.length % 2) throw new Error('Hex needs an even number of digits (0–9, A–F).');
    const bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(clean.substr(i * 2, 2), 16);
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }

  function translate(systemId, text, opts) {
    const sys = SYSTEMS.find(s => s.id === systemId);
    const t = (text || '').normalize('NFC');
    const res = sys.encode(t, opts);
    const ring = res.ring || sys.ring;
    return { system: sys, ring, tokens: res.tokens, skipped: [...new Set(res.skipped)], sectors: res.sectors, sectorSize: res.sectorSize, listing: res.listing, continuous: res.continuous };
  }

  const api = { sphereWalk, quatDistance, fibAxes, qrot, MORSE, MORSE_RING, SYSTEMS, IPA_RING, IPA_CONS, IPA_VOW, IPA_DIPH, translate, toIPA, tokenizeIPA, decodeHexUTF8, hex, scriptOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SigilCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
