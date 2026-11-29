"""Read a MusicXML score and write piece data for the music sphere (music.js).

Usage:  python3 -I parse_musicxml.py SCORE.(xml|musicxml|mxl) OUT.json [--voice PART_ID] [--from M] [--to M]

Output JSON:
  voice: [[midi|null, length_in_whole_notes, syl]]  syl = index into SYL, -2 = melisma, -1 = rest
  bass:  [[midi, length]]  the lowest sounding note of all other parts (held through rests)
  SYL:   [[text, onset, vowel, coda]]  Latin in church (Italianate) pronunciation, IPA
  phraseStart: syllable indices where a new phrase begins (after , . ; : or a rest)
"""
import sys, json, re, zipfile, argparse
import xml.etree.ElementTree as ET
from fractions import Fraction as F

IPA_RING = set('p b m pf f v w θ ð t d n ts s z r ɹ l ʃ ʒ tʃ dʒ ç j k g ŋ x ʁ h ʔ i iː ɪ y yː ʏ e eː ø øː œ ɛ ɛː æ ɜː ə ɐ a aː ʌ ɑː ɒ ɔ ɔː o oː ʊ u uː aɪ aʊ ɔʏ ɔɪ eɪ oʊ əʊ ɪə eə ʊə'.split())
STEP = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def load(path):
    if path.lower().endswith('.mxl'):
        z = zipfile.ZipFile(path)
        cont = ET.fromstring(z.read('META-INF/container.xml'))
        full = cont.find('.//{*}rootfile').get('full-path')
        return ET.fromstring(z.read(full))
    return ET.parse(path).getroot()


def read_part(part, m_from, m_to):
    """Notes of one part as dicts with start/len in whole notes; chords keep every pitch."""
    div = 1; t = F(0); out = []; last_start = F(0); num = 0; words = []
    for meas in part.findall('measure'):
        mm = re.match(r'\d+', meas.get('number', ''))
        num = int(mm.group()) if mm else num + 1   # non-numeric numbers: count on
        for el in meas:
            if el.tag == 'attributes' and el.find('divisions') is not None:
                div = int(el.find('divisions').text)
            elif el.tag == 'backup':
                t -= F(int(el.find('duration').text), div * 4)
            elif el.tag == 'forward':
                t += F(int(el.find('duration').text), div * 4)
            elif el.tag == 'direction':   # placement varies in some editions; dynamics and Solo/Tutti are filtered later
                txt = ' '.join(x.text.strip() for x in el.iter('words') if x.text and x.text.strip())
                off = F(int(el.findtext('offset', '0')), div * 4)
                if txt and m_from <= num <= m_to:
                    words.append((t + off, txt, num))
            elif el.tag == 'note':
                if el.find('grace') is not None:
                    continue
                d = F(int(el.find('duration').text), div * 4)
                chord = el.find('chord') is not None
                start = last_start if chord else t
                if el.find('rest') is not None:
                    midi = None
                else:
                    p = el.find('pitch')
                    midi = 12 * (int(p.find('octave').text) + 1) + STEP[p.find('step').text] + int(float(p.findtext('alter', '0')))
                ties = [x.get('type') for x in el.findall('tie')]
                lyr = el.find('lyric')
                if lyr is not None and lyr.get('number', '1') not in ('1', 'verse1', None):
                    lyr = None
                text = lyr.findtext('text') if lyr is not None else None
                syllabic = lyr.findtext('syllabic', 'single') if lyr is not None else None
                if m_from <= num <= m_to:
                    out.append(dict(m=num, div=div, start=start, len=d, midi=midi, chord=chord, ties=ties, text=text, syllabic=syllabic,
                                    voice=el.findtext('voice', '1'), staff=el.findtext('staff', '1')))
                if not chord:
                    last_start = t; t += d
    return out, words


def attach_words(notes, words):
    """Scores that carry the text as words under the staff: put each syllable on the note it falls under.
    A word within 2 ticks of a note's end belongs to the next note; joined syllables ('ve Ma') go to the following notes."""
    sung = [n for n in notes if n['midi'] is not None and not n['chord'] and 'stop' not in n['ties']]
    used = set()
    for pos, txt, _ in sorted(words, key=lambda w: w[0]):
        i = next((k for k, n in enumerate(sung) if n['start'] <= pos < n['start'] + n['len']), None)
        if i is None:
            i = next((k for k, n in enumerate(sung) if n['start'] >= pos), None)
        elif sung[i]['start'] + sung[i]['len'] - pos <= F(2, sung[i]['div'] * 4):
            i += 1
        for piece in txt.split():
            while i is not None and i < len(sung) and i in used:
                i += 1
            if i is None or i >= len(sung):
                break
            sung[i]['text'] = piece; sung[i]['syllabic'] = 'single'; used.add(i); i += 1


# ---------- Latin (church pronunciation) to IPA, per sung syllable ----------
VOW = {'a': 'a', 'e': 'ɛ', 'i': 'i', 'o': 'ɔ', 'u': 'u', 'y': 'i', 'ae': 'ɛ', 'æ': 'ɛ', 'oe': 'ɛ', 'œ': 'ɛ', 'au': 'aʊ'}


def latin_ipa(syl, next_syl=''):
    w = re.sub(r"[^a-zæœ]", '', syl.lower()).replace('qu', 'q')   # qu + vowel: the u is a glide, not the vowel
    nxt = re.sub(r"[^a-zæœ]", '', next_syl.lower())
    m = re.match(r'^([^aeiouyæœ]*)(ae|oe|au|[aeiouyæœ])(.*)$', w)
    if not m:
        return [syl, '', 'ə', '']
    on, v, co = m.groups()

    def cons(seq, following):
        r = []; i = 0
        while i < len(seq):
            c = seq[i]; two = seq[i:i + 2]
            fol = seq[i + 1] if i + 1 < len(seq) else following[:1]
            if two == 'ch': r.append('k'); i += 2; continue
            if two == 'ph': r.append('f'); i += 2; continue
            if two == 'th': r.append('t'); i += 2; continue
            if c == 'q': r += ['k', 'w']; i += 1; continue
            if two == 'gn': r += ['n', 'j']; i += 2; continue
            if two == 'sc' and following[:1] in 'eiyæœ' and i + 2 == len(seq): r.append('ʃ'); i += 2; continue
            if c == 'c': r.append('tʃ' if fol and fol in 'eiyæœ' else 'k')
            elif c == 'g': r.append('dʒ' if fol and fol in 'eiyæœ' else 'g')
            elif c == 'h': pass
            elif c == 'x': r += ['k', 's']
            elif c == 'z': r += ['d', 'z']
            elif c == 'j': r.append('j')
            else: r.append(c)
            i += 1
        return r
    if on == 't' and v == 'i' and re.match(r'^[aeiou]', nxt or ''):   # gratia: ti + vowel
        onset = ['ts']
    else:
        onset = cons(on, v)
    coda = cons(co, '')
    return [syl, ' '.join(onset), VOW[v], ' '.join(coda)]


def lowest_line(notes, t0, t1):
    """Lowest sounding pitch from t0 to t1; rests hold the previous note, leading silence takes the first note."""
    ev = sorted({t0, t1} | {n['start'] for n in notes if t0 < n['start'] < t1} | {n['start'] + n['len'] for n in notes if t0 < n['start'] + n['len'] < t1})
    segs = []; lead = F(0)
    for a, b in zip(ev, ev[1:]):
        act = [n['midi'] for n in notes if n['midi'] is not None and n['start'] <= a < n['start'] + n['len']]
        low = min(act) if act else (segs[-1][0] if segs else None)
        if low is None:
            lead += b - a; continue
        if lead and not segs:
            a -= lead; lead = F(0)
        if segs and segs[-1][0] == low and segs[-1][2] == a:
            segs[-1][1] += b - a; segs[-1][2] = b
        else:
            segs.append([low, b - a, b])
    return [[m, float(l)] for m, l, _ in segs]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('score'); ap.add_argument('out')
    ap.add_argument('--voice'); ap.add_argument('--text-fix', help='JSON: words per sung note for given measures of the voice part'); ap.add_argument('--from', dest='m_from', type=int, default=1); ap.add_argument('--to', dest='m_to', type=int, default=10**6)
    a = ap.parse_args()
    root = load(a.score)
    names = {sp.get('id'): (sp.findtext('part-name') or '') for sp in root.iter('score-part')}
    read = {p.get('id'): read_part(p, a.m_from, a.m_to) for p in root.findall('part')}
    parts = {k: v[0] for k, v in read.items()}
    for k, (notes, words) in read.items():
        if words and not any(n['text'] for n in notes):
            attach_words(notes, [w for w in words if not re.fullmatch(r'(p|pp|f|ff|mf|mp|sf|fz|cresc\.?|dim\.?|Solo|Tutti|Soli)', w[1].strip(), re.I)])
    if a.voice:
        vid = a.voice
    else:  # a part named Solo, else the part with the earliest lyric
        solo = [k for k, n in names.items() if 'solo' in n.lower() and any(x['text'] for x in parts[k])]
        firsts = {k: min((x['start'] for x in v if x['text']), default=None) for k, v in parts.items()}
        vid = solo[0] if solo else min((k for k in firsts if firsts[k] is not None), key=lambda k: firsts[k])
    if a.text_fix:
        fx = json.load(open(a.text_fix, encoding='utf-8'))
        if fx.get('part', vid) == vid:
            for mnum, sylls in fx['measures'].items():
                ns = [n for n in parts[vid] if n['m'] == int(mnum) and n['midi'] is not None and not n['chord'] and 'stop' not in n['ties']]
                if len(ns) != len(sylls):
                    sys.exit(f'text fix for bar {mnum}: {len(sylls)} entries but {len(ns)} sung notes')
                for n, sy in zip(ns, sylls):
                    n['text'] = sy; n['syllabic'] = 'single' if sy else None
            print('text fix applied:', fx.get('why', '')[:90])
    sung = [n for n in parts[vid] if not n['chord'] and n['voice'] == min(x['voice'] for x in parts[vid])]
    t0 = sung[0]['start']
    # merge ties, build syllables
    voice, raw = [], []
    for n in sung:
        if voice and 'stop' in n['ties'] and voice[-1][0] == n['midi']:
            voice[-1][1] += float(n['len']); continue
        if n['midi'] is None:
            voice.append([None, float(n['len']), -1]); continue
        if n['text']:
            raw.append((n['text'], n['syllabic'])); voice.append([n['midi'], float(n['len']), len(raw) - 1])
        else:
            voice.append([n['midi'], float(n['len']), -2])
    SYL = []
    for i, (txt, _) in enumerate(raw):
        nxt = raw[i + 1][0] if i + 1 < len(raw) else ''
        SYL.append(latin_ipa(txt, nxt))
    phrase = [0]
    for i in range(1, len(raw)):
        if re.search(r'[,.;:!?]\s*$', raw[i - 1][0]): phrase.append(i)
    others = [n for k, v in parts.items() if k != vid for n in v if n['start'] >= t0]
    t1 = t0 + sum(F(x[1]).limit_denominator(10**6) for x in voice)
    bass = lowest_line(others, t0, t1)
    if not bass:
        sys.exit('no other part sounds under the voice')
    missing = sorted({p for sy in SYL for p in (sy[1] + ' ' + sy[2] + ' ' + sy[3]).split() if p not in IPA_RING})
    if missing:
        sys.exit(f'symbols not on the IPA ring: {missing}  (fix latin_ipa before using this data)')
    total_v = sum(x[1] for x in voice); total_b = sum(x[1] for x in bass)
    json.dump({'voicePart': vid, 'voiceName': names.get(vid), 'voice': voice, 'bass': bass, 'SYL': SYL, 'phraseStart': phrase,
               'measures': [a.m_from, a.m_to], 'totals': [total_v, total_b]}, open(a.out, 'w'), ensure_ascii=False)
    print(f"voice part {vid} ({names.get(vid)}): {len(voice)} notes, {len(SYL)} syllables, {total_v} whole notes; bass {len(bass)} notes, {total_b}")
    print(' '.join('[' + ''.join(s[1:]).replace(' ', '') + ']' for s in SYL[:40]))


if __name__ == '__main__':
    main()
