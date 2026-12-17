# 17 Dec: which weak clips recite another ayah? Reads which.json (harakat-results) + which_rows.json; wrong = best other ayah >= 0.85 and >= claim + 0.2 (transcript >= 12 letters) -> wrong_ayah.json
import json, difflib, sys
from collections import defaultdict
MARKS=set('ًٌٍَُِّْٰۣۡۖۗۘۙۚۛۜ۟۠ۢۥۦ۪ۭۧۨٓٔ')
def skel(w):
    return ''.join({'أ':'ا','إ':'ا','آ':'ا','ٱ':'ا','ى':'ي','ة':'ه'}.get(c,c) for c in w if c.isalpha() and c not in MARKS and c!='ـ')
text={}
for l in open('quran_text.txt',encoding='utf-8'):
    f=l.rstrip('\n').split('|',2)
    if len(f)==3: text[(int(f[0]),int(f[1]))]=f[2]
sk={k:skel(v.replace(' ','')) for k,v in text.items()}
idx=defaultdict(set)
for k,v in sk.items():
    for j in range(len(v)-2): idx[v[j:j+3]].add(k)
rows={r['i']:r for r in json.load(open('tag/which_rows.json'))}
W=json.load(open('/tmp/hr/which.json'))
def cov(g,t):
    # how well the transcript matches the stretch of the ayah it lines up with (a clip may hold part of an ayah)
    bl=[b for b in difflib.SequenceMatcher(None,g,t,autojunk=False).get_matching_blocks() if b.size]
    if not bl: return 0.0
    m=sum(b.size for b in bl); span=bl[-1].b+bl[-1].size-bl[0].b
    return 2*m/(len(g)+span)
out=[]
for w in W:
    g=w['g']; r=rows[w['i']]; claim=(r['s'],r['a'])
    if len(g)<8: continue
    v=defaultdict(int)
    for j in range(len(g)-2):
        for k in idx.get(g[j:j+3],()): v[k]+=1
    cand=[c for c in sorted(v,key=v.get,reverse=True)[:80] if c!=claim]
    # also allow two consecutive ayat as the claim (clips running over)
    cc=max(cov(g,sk.get(claim,'')), cov(g,sk.get(claim,'')+sk.get((claim[0],claim[1]+1),'')), cov(g,sk.get((claim[0],claim[1]-1),'')+sk.get(claim,'')))
    best=max(cand,key=lambda k:cov(g,sk[k])) if cand else None
    bc=cov(g,sk[best]) if best else 0
    out.append({'i':w['i'],'claim':list(claim),'cc':round(cc,3),'best':list(best) if best else None,'bc':round(bc,3),'n':len(g)})
json.dump(out,open('/tmp/cov2.json','w'))
print(len(out))
