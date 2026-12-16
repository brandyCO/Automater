# Joins the 16 parts of the 25,000-clip tagging set (16 Dec): orders clips so the ones the models doubt most come
# first, spread across surahs (round robin), every 4th one both models call clean; ids from 697 on (0-696 = the first
# set). Writes out/clips/{i}.mp3 and out/list/l{k}.json (1000 rows each) + out/list/meta.json.
import sys, os, json, glob, shutil
from collections import defaultdict, deque
parts, out, first, cap = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
rows = []
for d in sorted(glob.glob(parts + '/*/')):
    for r in json.load(open(d + 'rows.json', encoding='utf-8')):
        r['_f'] = d + f"clips/{r['i']}.mp3"; rows.append(r)
seen, uniq = set(), []
for r in rows:  # the same recording twice: once
    if r['src'] in seen: continue
    seen.add(r['src']); uniq.append(r)
def spread(rs):
    by = defaultdict(deque)
    for r in sorted(rs, key=lambda r: -r['p']): by[r['s']].append(r)
    qs = sorted(by.values(), key=lambda q: -q[0]['p']); res = []
    while qs:
        nxt = []
        for q in qs:
            res.append(q.popleft())
            if q: nxt.append(q)
        qs = sorted(nxt, key=lambda q: -q[0]['p'])
    return res
doubt, clean = deque(spread([r for r in uniq if r['p'] > 0])), deque(spread([r for r in uniq if r['p'] == 0]))
order = []
while (doubt or clean) and len(order) < cap:
    for _ in range(3):
        if doubt: order.append(doubt.popleft())
    if clean: order.append(clean.popleft())
order = order[:cap]
os.makedirs(out + '/clips', exist_ok=True); os.makedirs(out + '/list', exist_ok=True)
for k, r in enumerate(order):
    i = first + k
    shutil.copyfile(r.pop('_f'), f'{out}/clips/{i}.mp3'); r['i'] = i
for k in range(0, len(order), 1000):
    json.dump(order[k:k + 1000], open(f'{out}/list/l{k // 1000}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump({'first': first, 'n': len(order), 'chunk': 1000, 'doubt': sum(r['p'] > 0 for r in order)}, open(out + '/list/meta.json', 'w'))
print('clips', len(order), 'with doubts', sum(r['p'] > 0 for r in order))
