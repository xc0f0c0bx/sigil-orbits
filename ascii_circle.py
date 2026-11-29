import math, random, sys

TRANS = {"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss"}
name = "christopher frederick che bösch"
ascii_name = "".join(TRANS.get(c, c) for c in name)
words = ascii_name.split()
ALPHA = "abcdefghijklmnopqrstuvwxyz"
N = len(ALPHA)
used = set("".join(words))

pairs = []
for w in words:
    for a, b in zip(w, w[1:]):
        pairs.append((ALPHA.index(a), ALPHA.index(b)))

def chord(d):
    return 2 * math.sin(math.pi * d / N)

def cost(slot):
    return sum(chord(abs(slot[a] - slot[b])) for a, b in pairs)

def optimize(seed=7):
    rng = random.Random(seed)
    best, best_c = None, float("inf")
    for _ in range(8):
        slot = list(range(N)); rng.shuffle(slot)
        c, T = cost(slot), 2.0
        for _ in range(80000):
            i, j = rng.randrange(N), rng.randrange(N)
            if i == j:
                continue
            slot[i], slot[j] = slot[j], slot[i]
            c2 = cost(slot)
            if c2 <= c or rng.random() < math.exp((c - c2) / T):
                c = c2
            else:
                slot[i], slot[j] = slot[j], slot[i]
            T *= 0.99993
        if c < best_c:
            best, best_c = slot[:], c
    return best

mode = sys.argv[1] if len(sys.argv) > 1 else "opt"
slot = optimize() if mode == "opt" else list(range(N))

W, H = 71, 35
cx, cy = W // 2, H // 2
RX, RY = 32, 16      # letter ring (chars are ~2x taller than wide)
rx, ry = 29, 14.5    # line ring

grid = [[" "] * W for _ in range(H)]

def pos(k, ax, ay):
    a = -math.pi / 2 + 2 * math.pi * k / N
    return cx + ax * math.cos(a), cy + ay * math.sin(a)

def put(x, y, ch):
    x, y = int(round(x)), int(round(y))
    if 0 <= x < W and 0 <= y < H:
        cur = grid[y][x]
        if cur == " " or cur == ch:
            grid[y][x] = ch
        elif cur in "-|/\\" and ch in "-|/\\":
            grid[y][x] = "+"
        elif cur == "+":
            pass
        else:
            grid[y][x] = ch

def line(p, q):
    (x0, y0), (x1, y1) = p, q
    dx, dy = x1 - x0, (y1 - y0) * 2  # visual aspect
    ang = math.degrees(math.atan2(-dy, dx)) % 180
    if ang < 22.5 or ang >= 157.5:
        ch = "-"
    elif ang < 67.5:
        ch = "/"
    elif ang < 112.5:
        ch = "|"
    else:
        ch = "\\"
    steps = int(max(abs(x1 - x0), abs(y1 - y0)) * 2) + 1
    for s in range(1, steps):
        t = s / steps
        put(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, ch)

for w in words:
    ks = [slot[ALPHA.index(c)] for c in w]
    for a, b in zip(ks, ks[1:]):
        line(pos(a, rx, ry), pos(b, rx, ry))

for li, ch in enumerate(ALPHA):
    k = slot[li]
    x, y = pos(k, RX, RY)
    grid[int(round(y))][int(round(x))] = ch.upper() if ch in used else ch
    dx, dy = pos(k, rx, ry)
    grid[int(round(dy))][int(round(dx))] = "o" if ch in used else "."

out = "\n".join("".join(r).rstrip() for r in grid)
print(out)
print()
print("ring order:", " ".join(ALPHA[slot.index(k)] for k in range(N)))
print("name:", ascii_name)
