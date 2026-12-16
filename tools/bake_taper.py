"""Lottie has no stroke Taper. This replaces every tapered stroke in the Bodymovin export
(assets/stx-vortex.json, from the Stoiximan .aep, comp STX_VORTEX_WEB) with a filled outline
whose path is keyframed, built from stroke/trim/taper values sampled in After Effects.

usage: python bake_taper.py <bodymovin.json> <sampled_strokes.json> <out.json>
"""
import json, math, sys

src, samples, out = sys.argv[1:4]
anim = json.load(open(src))
layers = {l['name']: l for l in json.load(open(samples))}
FPS_SRC = 60          # PATTERN_BASE_OUT frame rate
STEP = 2              # one key every 2 source frames (30 keys/s); Lottie interpolates in between
N = 56                # samples along each side of a blade (denser where the path curls)
R = 250               # how much turning counts against distance when placing samples


def bez(p0, p1, p2, p3, t):
    u = 1 - t
    return (u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0],
            u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1])


def polyline(row):
    v, i, o = row['v'], row['i'], row['o']
    pts = [tuple(v[0])]
    for k in range(len(v) - 1):
        p0, p3 = v[k], v[k+1]
        p1 = (p0[0] + o[k][0], p0[1] + o[k][1]); p2 = (p3[0] + i[k+1][0], p3[1] + i[k+1][1])
        for s in range(1, 241):
            pts.append(bez(p0, p1, p2, p3, s / 240))
    return pts


def at(pts, cum, d):
    """point and unit tangent at arc length d"""
    lo = 0; hi = len(cum) - 1
    d = max(0, min(cum[-1], d))
    while hi - lo > 1:
        m = (lo + hi) // 2
        if cum[m] <= d: lo = m
        else: hi = m
    seg = cum[hi] - cum[lo] or 1e-9
    f = (d - cum[lo]) / seg
    a, b = pts[lo], pts[hi]
    tx, ty = b[0] - a[0], b[1] - a[1]; n = math.hypot(tx, ty) or 1e-9
    return (a[0] + tx * f, a[1] + ty * f), (tx / n, ty / n)


def outline(row, pts, cum):
    L = cum[-1]
    s, e = sorted((row['s'], row['e']))
    d0, d1 = L * s / 100, L * e / 100
    sl, el = row['sl'] / 100, row['el'] / 100
    if sl + el > 1: sl, el = sl / (sl + el), el / (sl + el)
    W = row['w']
    # cost = distance + R * turning angle, so the tight centre curl gets enough points
    cost = [0]
    for k in range(1, len(pts)):
        a = pts[k-1]; b = pts[k]; c = pts[k+1] if k + 1 < len(pts) else b
        t1 = math.atan2(b[1]-a[1], b[0]-a[0]); t2 = math.atan2(c[1]-b[1], c[0]-b[0])
        dth = abs((t2 - t1 + math.pi) % (2*math.pi) - math.pi)
        cost.append(cost[-1] + (cum[k]-cum[k-1]) + R * dth)
    def interp(xs, ys, x):
        lo, hi = 0, len(xs) - 1
        x = max(xs[0], min(xs[-1], x))
        while hi - lo > 1:
            m = (lo + hi) // 2
            if xs[m] <= x: lo = m
            else: hi = m
        f = (x - xs[lo]) / ((xs[hi] - xs[lo]) or 1e-9)
        return ys[lo] + (ys[hi] - ys[lo]) * f
    c0, c1 = interp(cum, cost, d0), interp(cum, cost, d1)
    left, right = [], []
    for k in range(N + 1):
        d = interp(cost, cum, c0 + (c1 - c0) * k / N) if d1 > d0 else d0
        u = (d - d0) / (d1 - d0) if d1 > d0 else 0
        (x, y), (tx, ty) = at(pts, cum, d)
        w = W
        if sl > 0 and u < sl: w = min(w, W * u / sl)
        if el > 0 and u > 1 - el: w = min(w, W * (1 - u) / el)
        h = w / 2
        left.append((x - ty * h, y + tx * h)); right.append((x + ty * h, y - tx * h))
    poly = left + right[::-1]
    # smooth tangents (Catmull-Rom); the two tips stay sharp
    n = len(poly); I, O = [], []
    for k in range(n):
        a, b = poly[(k - 1) % n], poly[(k + 1) % n]
        tip = k in (0, N, N + 1, n - 1)
        tx, ty = ((b[0] - a[0]) / 6, (b[1] - a[1]) / 6) if not tip else (0, 0)
        I.append([round(-tx), round(-ty)]); O.append([round(tx), round(ty)])
    return {'i': I, 'o': O, 'v': [[round(x), round(y)] for x, y in poly], 'c': True}


def bake(layer, data):
    rows = data['rows']
    keys = []; last = None; cache = {}; hold = None
    for idx in range(0, len(rows), STEP):
        row = rows[idx]
        sig = json.dumps([row[k] for k in ('v', 'i', 'o', 'w', 's', 'e', 'sl', 'el')])
        if sig not in cache:
            pts = polyline(row); cum = [0]
            for a, b in zip(pts, pts[1:]): cum.append(cum[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
            cache[sig] = outline(row, pts, cum)
        shp = cache[sig]
        frame = round(row['t'] * FPS_SRC)  # Bodymovin writes keys in comp time, as here
        if shp is last and keys: hold = frame; continue
        if keys and hold is not None and hold != keys[-1]['t']: keys.append({'t': hold, 's': [last]})
        keys.append({'t': frame, 's': [shp]}); last = shp; hold = None
    # drop runs of identical keys, keep linear easing
    out = []
    for k in keys:
        out.append({'t': k['t'], 's': k['s'], 'i': {'x': 1, 'y': 1}, 'o': {'x': 0, 'y': 0}})
    if len(out) == 1: return {'a': 0, 'k': out[0]['s'][0]}
    out[-1] = {'t': out[-1]['t'], 's': out[-1]['s']}
    return {'a': 1, 'k': out}


done = []
for asset in anim['assets']:
    for layer in asset.get('layers', []):
        data = layers.get(layer.get('nm'))
        if not data or all(r['sl'] == 0 and r['el'] == 0 for r in data['rows']): continue
        # layer-level trim is now inside the baked path
        layer['shapes'] = [s for s in layer['shapes'] if s['ty'] != 'tm']
        for g in layer['shapes']:
            if g['ty'] != 'gr': continue
            st = next((x for x in g['it'] if x['ty'] == 'st'), None)
            if not st: continue
            items = []
            for x in g['it']:
                if x['ty'] == 'sh': x['ks'] = bake(layer, data); items.append(x)
                elif x['ty'] == 'st':
                    # white strokes take the Stoiximan cream, as the Fill effect does in the .aep
                    c = {'a': 0, 'k': [1, 0.98, 0.961, 1]} if x['c'].get('k', [])[:3] == [1, 1, 1] else x['c']
                    items.append({'ty': 'fl', 'nm': 'Baked taper', 'c': c, 'o': x['o'], 'r': 1, 'bm': 0})
                elif x['ty'] == 'fl': continue
                else: items.append(x)
            g['it'] = items
        done.append(layer['nm'])

open(out, 'w').write(json.dumps(anim, separators=(',', ':')))
print('baked:', done)
