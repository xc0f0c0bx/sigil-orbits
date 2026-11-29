"""The complete Mendelssohn Ave Maria (bars 1-143), all eight voices and the organ, for the music sphere.

Usage: python3 -I full_choir.py source/Mendelssohn_Ave_Maria.mxl full.json

The CPDL file stores the words as loose text labels. They are cleaned and matched to notes in four steps:
 1. clean each label (drop Solo/Tutti/dynamics glued to words, split 'mi-nus' into syllables);
 2. put each label on the note sounding at its position, later syllables of the label on the next notes;
 3. words lying in a bar where their own part is silent move to the partner part (S1-S2, A1-A2, T1-T2, B1-B2);
 4. a part that sings a bar without any words borrows, by timing, from the part with the most similar rhythm
    (scores print shared words once between two staves).
Every voice is then checked against the vocabulary of the prayer; the report shows how many syllables fit.
"""
import sys, json, re
from fractions import Fraction as F
import importlib.util as u

spec = u.spec_from_file_location('px', __file__.replace('full_choir.py', 'parse_musicxml.py'))
px = u.module_from_spec(spec); spec.loader.exec_module(px)
NAMES = {'P1': 'Soprano I', 'P2': 'Soprano II', 'P3': 'Alto I', 'P4': 'Alto II', 'P5': 'Tenor I', 'P6': 'Tenor II', 'P7': 'Bass I', 'P8': 'Bass II'}
PARTNER = {'P1': 'P2', 'P2': 'P1', 'P3': 'P4', 'P4': 'P3', 'P5': 'P6', 'P6': 'P5', 'P7': 'P8', 'P8': 'P7'}
WORDS = [w.split('-') for w in ('a-ve ma-ri-a gra-ti-a ple-na do-mi-nus te-cum be-ne-di-cta tu in mu-li-e-ri-bus san-cta ma-ter de-i '
                                'o-ra pro no-bis pec-ca-to-ri-bus nunc et ho-ra mor-tis nos-tri nos-trae a-men o').split()]
MARK = re.compile(r'^(Tutti|Solo|Soli|Unis\.?)\s*')
DYN = re.compile(r'^(ppp|pp|p|fff|ff|f|mf|mp|sf|sfz|fz|cresc\.?|dim\.?|rit\.?|Andante|Con moto|a tempo)$')


def clean(label):
    t = label.strip()
    while MARK.match(t): t = MARK.sub('', t)
    t = re.sub(r'^(pp|p|ff|f|mf)(?=[A-Z])', '', t)            # 'fDo-mi-nus'
    t = re.sub(r'([,.;!])(?=[A-Za-z])', r'\1 ', t)              # 'bis,ma'
    out = []
    for piece in re.split(r'[\s\-]+', t):
        piece = piece.strip('()')
        if piece and not DYN.match(piece) and re.search(r'[A-Za-z]', piece): out.append(piece)
    return out


def norm(s): return re.sub(r'[^a-z]', '', s.lower())


def vocab_fit(syls):
    """Greedy parse of a syllable list into prayer words; returns (fitting, total)."""
    s = [norm(x) for x in syls]; i = ok = 0
    while i < len(s):
        best = 0
        for w in WORDS:
            if s[i:i + len(w)] == w and len(w) > best: best = len(w)
        if best: ok += best; i += best
        else: i += 1
    return ok, len(s)


STEP = px.STEP
BAR_LEN = lambda b: F(3, 4) if b <= 48 else F(1) if b <= 103 else F(3, 4)   # 6/8, then 4/4 (Con moto), then 6/8 again
REPAIR = {'skipped_rests': 0, 'shifted_bars': 0, 'dropped': 0, 'clipped': 0, 'bars': set()}


def read_bars(part, starts, with_chords=False):
    """One part, bar by bar, on the canonical bar grid. Returns (line, labels).
    Repairs for the damaged last section: a rest that overflows its bar is skipped without moving the cursor,
    bar content shifted by a quarter is moved back, and whatever still overflows is cut."""
    div = 1; line = []; labels = []
    for meas in part.findall('measure'):
        b = int(re.match(r'\d+', meas.get('number')).group()); L = BAR_LEN(b); t = F(0); layer = 0; items = []; words = []; last = F(0)
        for el in meas:
            if el.tag == 'attributes' and el.findtext('divisions'): div = int(el.findtext('divisions'))
            elif el.tag == 'backup': t = max(F(0), t - F(int(el.findtext('duration')), div * 4)); layer += 1
            elif el.tag == 'forward': t += F(int(el.findtext('duration')), div * 4)
            elif el.tag == 'direction':
                txt = ' '.join(x.text.strip() for x in el.iter('words') if x.text and x.text.strip())
                if txt: words.append([t + F(int(el.findtext('offset', '0')), div * 4), txt, el.get('placement')])
            elif el.tag == 'note' and el.find('grace') is None:
                d = F(int(el.findtext('duration') or 0), div * 4); chord = el.find('chord') is not None
                if el.find('rest') is not None:
                    if t + d > L and d >= L:
                        if d > L: REPAIR['skipped_rests'] += 1; REPAIR['bars'].add(b)
                        if t == 0 and d >= L: t = L          # a true whole-bar rest
                        continue
                    t += d; continue
                p = el.find('pitch'); midi = 12 * (int(p.findtext('octave')) + 1) + STEP[p.findtext('step')] + int(float(p.findtext('alter') or 0))
                if chord and not with_chords: continue
                st = last if chord else t
                items.append({'s': st, 'l': d, 'midi': midi, 'layer': layer, 'ties': [x.get('type') for x in el.findall('tie')], 'div': div})
                if not chord: last = t; t += d
        if items and b > 103:
            lo = min(x['s'] for x in items); hi = max(x['s'] + x['l'] for x in items)
            if lo >= F(1, 4) and hi > L:                      # the whole bar sits a quarter late
                for x in items: x['s'] = F(round((x['s'] - lo) * 16), 16)
                for w in words: w[0] -= lo
                REPAIR['shifted_bars'] += 1; REPAIR['bars'].add(b)
        keep = []
        for x in items:
            if x['s'] >= L: REPAIR['dropped'] += 1; REPAIR['bars'].add(b); continue
            if x['s'] + x['l'] > L: x['l'] = L - x['s']; REPAIR['clipped'] += 1; REPAIR['bars'].add(b)
            keep.append(x)
        base = starts[b]
        for w in words: labels.append((base + min(max(w[0], F(0)), L - F(1, 64)), w[1], w[2]))
        if with_chords:
            line += [{'m': b, 'start': base + x['s'], 'len': x['l'], 'midi': x['midi']} for x in keep]; continue
        # one line per staff: the layer that sings most leads; gaps are filled from the other layers
        dur = {}
        for x in keep: dur[x['layer']] = dur.get(x['layer'], 0) + x['l']
        lead = max(dur, key=lambda k: (dur[k], -k)) if dur else None
        cuts = sorted({F(0), L} | {x['s'] for x in keep} | {x['s'] + x['l'] for x in keep}); segs = []
        for a, c in zip(cuts, cuts[1:]):
            act = [x for x in keep if x['s'] <= a < x['s'] + x['l']]
            pick = next((x for x in act if x['layer'] == lead), None) or (max(act, key=lambda x: x['midi']) if act else None)
            if segs and segs[-1]['src'] is pick: segs[-1]['len'] += c - a
            else: segs.append({'m': b, 'start': base + a, 'len': c - a, 'midi': pick['midi'] if pick else None, 'src': pick,
                               'ties': pick['ties'] if pick else [], 'div': pick['div'] if pick else div, 'text': None})
        line += segs
    return line, labels


def main():
    root = px.load(sys.argv[1])
    parts = {p.get('id'): p for p in root.findall('part')}
    bars = sorted(int(re.match(r'\d+', m.get('number')).group()) for m in parts['P1'].findall('measure'))
    starts = {}; acc = F(0)
    for b in bars: starts[b] = acc; acc += BAR_LEN(b)
    total = acc; bounds = [starts[b] for b in bars] + [total]
    bar_of = lambda t: max(i for i, x in enumerate(bounds[:-1]) if x <= t)
    lines, labels = {}, {}
    for pid in NAMES:
        line, words = read_bars(parts[pid], starts)
        lines[pid] = line
        labels[pid] = [(pos, clean(txt), place) for pos, txt, place in sorted(words, key=lambda w: w[0]) if clean(txt)]
    # a staff can carry the words twice: below for itself, above for the staff over it (printed between the two staves)
    order = list(NAMES); guests = {pid: [] for pid in NAMES}; doubles = 0
    for k, pid in enumerate(order):
        below = [(pos, [norm(x) for x in pieces]) for pos, pieces, place in labels[pid] if place != 'above']
        own = []
        for pos, pieces, place in labels[pid]:
            twin = place == 'above' and any(abs(pos - p2) <= F(1, 16) and [norm(x) for x in pieces] == t2 for p2, t2 in below)
            if twin and k > 0: guests[order[k - 1]].append((pos, pieces)); doubles += 1
            elif not twin: own.append((pos, pieces))
        labels[pid] = own
    sung = {pid: [n for n in lines[pid] if n['midi'] is not None and 'stop' not in n['ties']] for pid in NAMES}
    in_bar = lambda pid, i: [n for n in sung[pid] if bounds[i] <= n['start'] < bounds[i + 1]]
    # step 3 first: labels in bars where their own part is silent go to the partner
    moved = 0
    for pid in NAMES:
        keep = []
        for pos, pieces in labels[pid]:
            i = bar_of(min(max(pos, F(0)), total - F(1, 1000)))
            if not in_bar(pid, i) and in_bar(PARTNER[pid], i):
                guests[PARTNER[pid]].append((pos, pieces)); moved += 1
            else: keep.append((pos, pieces))
        labels[pid] = keep
    # step 2: place labels
    # Each label is anchored to the note under it. Its further syllables run on to the next notes, but never onto
    # a note that anchors another label: there the spare syllable is dropped. (Pushing it on would shift every later word.)
    def anchor(S, pos):
        i = next((k for k, n in enumerate(S) if n['start'] <= pos < n['start'] + n['len']), None)
        if i is None: return next((k for k, n in enumerate(S) if n['start'] >= pos), None)
        return i + 1 if S[i]['start'] + S[i]['len'] - pos <= F(2, S[i]['div'] * 4) else i
    spare = 0; PUSH = '--push' in sys.argv        # --push: the old rule, kept for comparison
    for pid in NAMES:
        used = set(); S = sung[pid]
        own = [(anchor(S, pos), pieces) for pos, pieces in sorted(labels[pid], key=lambda w: w[0])]
        own = [(i, pieces) for i, pieces in own if i is not None and i < len(S)]
        anchors = {i for i, _ in own}
        for i, pieces in own:
            if PUSH:
                for piece in pieces:
                    while i < len(S) and i in used: i += 1
                    if i >= len(S): break
                    S[i]['text'] = piece; used.add(i); i += 1
                continue
            if i in used:                                  # two labels under one note: the later one takes the next free note
                if i + 1 < len(S) and i + 1 not in used and i + 1 not in anchors: i += 1
                else: spare += len(pieces); continue
            for k, piece in enumerate(pieces):
                if i >= len(S) or i in used or (k > 0 and i in anchors): spare += len(pieces) - k; break
                S[i]['text'] = piece; used.add(i); i += 1
        for pos, pieces in sorted(guests[pid], key=lambda w: w[0]):   # words moved in from the partner fill empty notes only
            i = next((k for k, n in enumerate(S) if n['start'] <= pos < n['start'] + n['len']), None)
            if i is None: i = next((k for k, n in enumerate(S) if n['start'] >= pos), None)
            elif S[i]['start'] + S[i]['len'] - pos <= F(2, S[i]['div'] * 4): i += 1
            for piece in pieces:
                if i is None or i >= len(S): break
                if not S[i]['text']: S[i]['text'] = piece
                i += 1
    # step 4: bars sung without words borrow from the most similar rhythm
    own = {pid: {id(n) for n in sung[pid] if n['text']} for pid in NAMES}
    borrowed = 0
    for i in range(len(bars)):
        for pid in NAMES:
            mine = in_bar(pid, i)
            if not mine or any(id(n) in own[pid] for n in mine): continue
            on = {n['start'] for n in mine}; best = None
            for d in NAMES:
                dn = [n for n in in_bar(d, i) if id(n) in own[d]]
                if d == pid or not dn: continue
                score = len(on & {n['start'] for n in dn}) / len(on) + (0.01 if d == PARTNER[pid] else 0)
                if best is None or score > best[0]: best = (score, dn)
            if best and best[0] >= 0.6:
                last = F(-1); ref = sorted(best[1], key=lambda n: n['start'])
                for k, r in enumerate(ref):
                    end = ref[k + 1]['start'] if k + 1 < len(ref) else bounds[i + 1]
                    c = next((n for n in mine if r['start'] <= n['start'] < end and n['start'] > last and not n['text']), None)
                    if c: c['text'] = r['text']; last = c['start']; borrowed += 1
    # step 4b (off unless --refill): a note without a word takes the syllable that at least four other voices start at the
    # same moment. Tested and rejected: it writes onto true runs on one vowel, and the fit fell from 88.1 % to 83.9 %.
    refilled = 0; at0 = {}
    for pid in NAMES:
        for n in sung[pid]: at0.setdefault(n['start'], []).append(n)
    for st, ns in (at0.items() if '--refill' in sys.argv else []):
        have = [norm(n['text']) for n in ns if n['text']]
        if len(have) < 4 or len(have) == len(ns): continue
        top = max(set(have), key=have.count)
        if have.count(top) < 4: continue
        model = next(n['text'] for n in ns if n['text'] and norm(n['text']) == top)
        for n in ns:
            if not n['text']: n['text'] = model; refilled += 1
    # step 5: majority vote. Where at least three voices start a note together, an outlier takes the syllable most of them sing.
    def fit_now(): return sum(vocab_fit([n['text'] for n in sung[p] if n['text']])[0] for p in NAMES)
    before = fit_now(); changed = []
    at = {}
    for pid in NAMES:
        for n in sung[pid]: at.setdefault(n['start'], []).append(n)
    for st, ns in at.items():
        have = [n for n in ns if n['text']]
        if len(have) < 3: continue
        count = {}
        for n in have: count[norm(n['text'])] = count.get(norm(n['text']), 0) + 1
        top = max(count, key=count.get)
        if count[top] * 5 < len(have) * 3: continue          # needs 60 % agreement
        model = next(n['text'] for n in have if norm(n['text']) == top)
        for n in have:
            if norm(n['text']) != top: changed.append((n, n['text'])); n['text'] = model
    after = fit_now()
    if after < before:                                        # the vote made the text worse: undo it
        for n, old in changed: n['text'] = old
        changed = []
    print(f'majority vote: {len(changed)} syllables changed, fitting syllables {before} -> {max(before, after)}')
    fixes = json.load(open(sys.argv[3], encoding='utf-8')) if len(sys.argv) > 3 and not sys.argv[3].startswith('--') else {}
    fixed = 0
    for pid, per_bar in fixes.items():
        if pid.startswith('_'): continue
        for b, texts in per_bar.items():
            mine = in_bar(pid, bars.index(int(b)))
            if len(mine) != len(texts): sys.exit(f'text fix {pid} bar {b}: {len(texts)} entries for {len(mine)} sung notes')
            for n, tx in zip(mine, texts): n['text'] = tx; fixed += 1
    print(f'spare syllables dropped: {spare}, refilled from four or more voices: {refilled}, notes set by hand: {fixed}')
    # agreement: where at least four voices start a note together, the share that sings the most common syllable there
    agree = [0, 0]
    for st, ns in at.items():
        have = [norm(n['text']) for n in ns if n['text']]
        if len(have) >= 4: agree[0] += max(have.count(x) for x in set(have)); agree[1] += len(have)
    print(f'agreement where four or more voices start together: {agree[0] / max(1, agree[1]):.1%} of {agree[1]} syllables')
    voices = []; fit_all = [0, 0]
    for pid, name in NAMES.items():
        notes, texts = [], []
        for n in lines[pid]:
            if notes and 'stop' in n['ties'] and notes[-1][0] == n['midi'] and n['midi'] is not None: notes[-1][1] += n['len']; continue
            if n['midi'] is None: notes.append([None, n['len'], -1])
            elif n['text']: texts.append(n['text']); notes.append([n['midi'], n['len'], len(texts) - 1])
            else: notes.append([n['midi'], n['len'], -2])
        # leading melisma notes (no syllable yet) would be silent on the sphere: give them the first syllable's vowel later in JS
        syl = [px.latin_ipa(t, texts[k + 1] if k + 1 < len(texts) else '') for k, t in enumerate(texts)]
        miss = sorted({p for s in syl for p in (s[1] + ' ' + s[2] + ' ' + s[3]).split() if p not in px.IPA_RING})
        if miss: sys.exit(f'{pid}: symbols not on the ring: {miss}')
        ok, tot = vocab_fit(texts); fit_all[0] += ok; fit_all[1] += tot
        n_sung = sum(1 for x in notes if x[0] is not None)
        length = sum(x[1] for x in notes)
        print(f'{pid} {name:<11} notes {n_sung:>3}  syllables {tot:>3} ({tot / n_sung:.0%} of notes)  fit the prayer: {ok / max(1, tot):.0%}  length {float(length):g}')
        voices.append({'id': pid, 'name': name, 'notes': [[m, float(l), s] for m, l, s in notes], 'syl': syl})
    org = [n for k in ('P9', 'P10') for n in read_bars(parts[k], starts, with_chords=True)[0]]
    frame = px.lowest_line(org, F(0), total)
    print(f'doubled labels given to the staff above: {doubles}, labels moved to partner: {moved}, syllables borrowed: {borrowed}, overall fit {fit_all[0] / fit_all[1]:.1%} of {fit_all[1]} syllables')
    print(f'bars {len(bars)}, total {float(total):g} whole notes, organ frame {len(frame)} notes')
    rb = sorted(x for x in REPAIR['bars'] if x > 103); ob = sorted(x for x in REPAIR['bars'] if x <= 103)
    print(f"repairs: overflowing rests skipped {REPAIR['skipped_rests']}, bars shifted {REPAIR['shifted_bars']}, notes dropped {REPAIR['dropped']}, notes cut {REPAIR['clipped']}")
    print('repaired bars after 103:', rb, '| before:', ob)
    json.dump({'bars': [1, len(bars)], 'barStarts': [float(b) for b in bounds], 'repaired': rb, 'voices': voices, 'frame': frame}, open(sys.argv[2], 'w'), ensure_ascii=False)


if __name__ == '__main__':
    main()
