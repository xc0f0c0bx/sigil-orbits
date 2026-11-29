"""All voices of Mendelssohn's Ave Maria (bars FROM..TO) for the music sphere.

Usage: python3 -I choir.py source/Mendelssohn_Ave_Maria.mxl choir.json [--to 22]

Text: in this CPDL file the words are loose text under the staff and are shifted in several choir parts.
- Tenor I (P5, solo + its own delayed tutti entry) keeps its own words plus text-fixes.json.
- Every other choir part takes its text from Soprano II (P2), the cleanest part, by timing:
  each P2 syllable, in text order, goes to the part's first note that starts at or after the syllable's onset
  (at most one bar after P2's next syllable, so late entries keep their words); other notes are melisma.
- The frame (outer layer) is the lowest note of the organ (P9, P10).
"""
import sys, json, re, argparse
from fractions import Fraction as F
import importlib.util as u

spec = u.spec_from_file_location('px', __file__.replace('choir.py', 'parse_musicxml.py'))
px = u.module_from_spec(spec); spec.loader.exec_module(px)
DYN = r'(p|pp|f|ff|mf|mp|sf|fz|cresc\.?|dim\.?|Solo|Tutti|Soli)'
NAMES = {'P1': 'Soprano I', 'P2': 'Soprano II', 'P3': 'Alto I', 'P4': 'Alto II', 'P5': 'Tenor I (solo)', 'P6': 'Tenor II', 'P7': 'Bass I', 'P8': 'Bass II'}


def main_line(notes, bar_len):
    """Per bar, keep one voice: the one that fills the bar (prefer one with text, then the lowest number)."""
    out = []
    for m in sorted({n['m'] for n in notes}):
        ns = [n for n in notes if n['m'] == m and not n['chord']]
        by = {}
        for n in ns: by.setdefault(n['voice'], []).append(n)
        def score(v):
            tot = sum(n['len'] for n in by[v])
            return (tot == bar_len, any(n['text'] for n in by[v]), -int(v))
        best = max(by, key=score)
        out += sorted(by[best], key=lambda n: n['start'])
    return out


def to_voice(line):
    """[[midi|None, len, syl]] with ties merged; syl indexes this voice's own syllable list."""
    voice, raw = [], []
    for n in line:
        if voice and 'stop' in n['ties'] and voice[-1][0] == n['midi'] and n['midi'] is not None:
            voice[-1][1] += n['len']; continue
        if n['midi'] is None:
            voice.append([None, n['len'], -1]); continue
        if n['text']:
            raw.append(n['text']); voice.append([n['midi'], n['len'], len(raw) - 1])
        else:
            voice.append([n['midi'], n['len'], -2])
    syl = [px.latin_ipa(t, raw[i + 1] if i + 1 < len(raw) else '') for i, t in enumerate(raw)]
    return [[m, float(l), s] for m, l, s in voice], syl


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('score'); ap.add_argument('out'); ap.add_argument('--to', type=int, default=22)
    a = ap.parse_args()
    root = px.load(a.score)
    parts = {p.get('id'): px.read_part(p, 1, a.to) for p in root.findall('part')}
    bar_len = F(6, 8)
    lines = {}
    for pid in NAMES:
        notes, words = parts[pid]
        if pid in ('P2', 'P5'):
            px.attach_words(notes, [w for w in words if not re.fullmatch(DYN, w[1].strip(), re.I)])
        lines[pid] = main_line(notes, bar_len)
    # Tenor I: the hand fix for bars 12-14 (solo words filed under Tenor II)
    fx = json.load(open(__file__.replace('choir.py', 'text-fixes.json'), encoding='utf-8'))
    for mnum, sylls in fx['measures'].items():
        ns = [n for n in lines['P5'] if n['m'] == int(mnum) and n['midi'] is not None and 'stop' not in n['ties']]
        assert len(ns) == len(sylls), (mnum, len(ns))
        for n, s in zip(ns, sylls): n['text'] = s
    # choir parts: text from Soprano II by timing
    ref = [(n['start'], n['text']) for n in lines['P2'] if n['text']]
    ref_starts = [s for s, _ in ref] + [F(10 ** 6)]
    for pid in NAMES:
        if pid in ('P2', 'P5'): continue
        for n in lines[pid]: n['text'] = None
        sung = [n for n in lines[pid] if n['midi'] is not None and 'stop' not in n['ties']]
        last = F(-1)
        for k, (st, txt) in enumerate(ref):   # in text order; a late entry may lag up to one bar
            cand = next((n for n in sung if n['start'] >= st and n['start'] > last and n['start'] < ref_starts[k + 1] + bar_len), None)
            if cand: cand['text'] = txt; last = cand['start']
    voices = []
    for pid, name in NAMES.items():
        v, syl = to_voice(lines[pid])
        missing = sorted({p for s in syl for p in (s[1] + ' ' + s[2] + ' ' + s[3]).split() if p not in px.IPA_RING})
        if missing: sys.exit(f'{pid}: symbols not on the ring {missing}')
        voices.append({'id': pid, 'name': name, 'notes': v, 'syl': syl})
    org = [n for k in ('P9', 'P10') for n in parts[k][0]]
    frame = px.lowest_line(org, F(0), bar_len * a.to)
    json.dump({'bars': [1, a.to], 'voices': voices, 'frame': frame}, open(a.out, 'w'), ensure_ascii=False)
    nm = lambda m: ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'][m % 12] + str(m // 12 - 1)
    for v in voices:
        tot = sum(x[1] for x in v['notes'])
        print(f"{v['id']} {v['name']:<15} {len(v['notes']):>3} notes {len(v['syl']):>2} syl  total {tot:g}  " + ' '.join(s[0] for s in v['syl'][-17:]))
    print('frame', len(frame), 'notes, total', sum(x[1] for x in frame), ' range', nm(min(x[0] for x in frame)), nm(max(x[0] for x in frame)))


if __name__ == '__main__':
    main()
