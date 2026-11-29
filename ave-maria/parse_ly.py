import re, json, sys
from fractions import Fraction as F
src = open(sys.argv[1]).read()
LET = {'do':0,'re':1,'mi':2,'fa':3,'sol':4,'la':5,'si':6}
SEMI = [0,2,4,5,7,9,11]
def block(name):
    i = src.index(name + ' =')
    j = src.index('{', i); depth = 0
    for k in range(j, len(src)):
        if src[k] == '{': depth += 1
        elif src[k] == '}':
            depth -= 1
            if depth == 0: return src[i:k+1]
def parse_voice(text, start_dur=F(1,4)):
    rel = re.search(r"\\relative\s+(\w+)('*|,*)", text)
    m = rel.group(1); prev = 7*(3 + rel.group(2).count("'") - rel.group(2).count(',')) + LET[m]  # c = C3, c'' = C5
    body = text[text.index('{', rel.end())+1:text.rindex('}')]
    tok = re.findall(r"\\times\s+\d+/\d+|\\grace|\\appoggiatura|\\\w+|#'\([^)]*\)|<[^>]*>|[a-z]+[',]*\d*\.*!?|R\d+|[(){}\[\]~]|\^", body)
    notes = []; dur = start_dur; scale = [F(1)]; grace_depth = []; pending_app = False; depth = 0
    in_slur = False; slur_start_pending = False
    def pitch(tk):
        nonlocal prev
        mm = re.match(r"(do|re|mi|fa|sol|la|si)(d|b)?([',]*)", tk)
        L = LET[mm.group(1)]
        best = min((prev + d for d in range(-3, 4)), key=lambda s: (abs(s-prev), 0)) if False else None
        cands = [s for s in range(prev-3, prev+4) if s % 7 == L]
        step = cands[0]
        step += 7*mm.group(3).count("'") - 7*mm.group(3).count(',')
        prev = step
        acc = {'d':1,'b':-1,None:0}[mm.group(2)]
        midi = 12*(step//7 + 1) + SEMI[step % 7] + acc
        return midi, tk
    i = 0; grace_stack = []
    while i < len(tok):
        t = tok[i]
        if t.startswith('\\times'):
            a, b = map(int, t.split()[1].split('/')); scale.append(scale[-1]*F(a,b)); grace_stack.append('times'); i += 1
            continue
        if t in ('\\grace',): grace_stack.append('grace-next'); i += 1; continue
        if t == '\\appoggiatura': pending_app = True; i += 1; continue
        if t == '{':
            if grace_stack and grace_stack[-1] == 'grace-next': grace_stack[-1] = 'grace'
            elif grace_stack and grace_stack[-1] == 'times': grace_stack[-1] = 'times-open'
            else: grace_stack.append('plain')
            i += 1; continue
        if t == '}':
            g = grace_stack.pop()
            if g == 'times-open': scale.pop()
            i += 1; continue
        if t == '(':
            if notes: notes[-1]['slur_start'] = True
            i += 1; continue
        if t == ')':
            if notes: notes[-1]['slur_end'] = True
            i += 1; continue
        if t == '~':
            if notes: notes[-1]['tie'] = True
            i += 1; continue
        if t.startswith('\\') or t.startswith('#') or t in ('[', ']', '^'): i += 1; continue
        if re.match(r'R\d+', t): i += 1; continue
        mm = re.match(r"(r(?![a-z])|[a-z]{2,}[',]*)(\d*)(\.*)", t)
        if not mm: i += 1; continue
        name, d, dots = mm.groups()
        is_grace = 'grace' in grace_stack or pending_app
        if d:
            base = F(1, int(d)); tot = base; add = base
            for _ in dots: add /= 2; tot += add
            if not is_grace: dur = tot
            this = tot
        else: this = dur
        if is_grace: length = F(0)
        else: length = this * scale[-1]
        if name == 'r':
            notes.append({'rest': True, 'len': length})
        else:
            midi, _ = pitch(name)
            notes.append({'midi': midi, 'len': length, 'grace': is_grace})
        pending_app = False
        i += 1
    return notes
def align(notes, syl):
    out = []; k = 0; in_slur = False; tied = False
    for n in notes:
        if n.get('rest'): out.append(n); continue
        if n.get('grace'): n['syl'] = None; out.append(n); continue
        if in_slur or tied: n['syl'] = None
        else: n['syl'] = syl[k] if k < len(syl) else '?'; k += 1
        if n.get('slur_start'): in_slur = True
        if n.get('slur_end'): in_slur = False
        tied = n.get('tie', False)
        out.append(n)
    return out, k
lyr = block('poeme'); lyr = lyr[lyr.index('{')+1:-1]
syl = [s for s in lyr.replace('--', ' ').split() if not s.startswith('\\')]
voice = parse_voice(block('meloNoteCorpsA')) + parse_voice(block('mordantPart')) + parse_voice(block('meloNoteCorpsB'))
voice, used = align(voice, syl)
bass_text = block('pianoBasNoteCorps')
bass = [n for n in parse_voice(re.sub(r"<(\S+)\s+\S+>", r"\1", bass_text).replace('<', '').replace('>', ''), F(1,8)) ]
# bass chords: each "<x x'>" eighth followed by rest -> keep the low note; durations: default 8
names = ['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B']
nm = lambda m: names[m % 12] + str(m // 12 - 1)
print('syllables in lyrics:', len(syl), '| syllables placed:', used)
total = sum(n['len'] for n in voice); print('voice length (whole notes):', total, '= bars', total)
bars = []; acc = F(0); line = []
for n in voice:
    line.append(('r' if n.get('rest') else nm(n['midi']) + ('(g)' if n.get('grace') else '')) + ':' + str(n['len']) + (('/' + n['syl']) if n.get('syl') else ''))
    acc += n['len']
    if acc % 1 == 0 and n['len'] > 0: bars.append(' '.join(line)); line = []
for i, b in enumerate(bars): print('bar', i + 3, '|', b)
if line: print('left:', ' '.join(line))
btotal = sum(n['len'] for n in bass); print('bass length:', btotal, '| bass notes:', ' '.join(nm(n['midi']) for n in bass if not n.get('rest')))
json.dump({'voice': [{'midi': n.get('midi'), 'len': float(n['len']), 'syl': n.get('syl'), 'grace': n.get('grace', False), 'rest': n.get('rest', False)} for n in voice],
           'bass': [{'midi': n.get('midi'), 'len': float(n['len']), 'rest': n.get('rest', False)} for n in bass]},
          open('ave-maria-notes.json', 'w'), ensure_ascii=False, indent=0)
