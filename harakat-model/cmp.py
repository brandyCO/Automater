import json,sys,itertools,collections
sp=json.load(open(sys.argv[1])); TW=set(sp['test_who'])
def dec(x,M,C,W):
    if x['cq'] is None or x['m'] is None: return 'again'
    if x['cq']<C: return 'again'
    if x['m']>M: return 'flag' if (x['wq'] if x['wq'] is not None else 0)>=W else 'again'
    return 'ok'
def stats(rows,M,C,W):
    out={}
    for g in ('pro','everyday','tlog'):
        R=[x for x in rows if x['g']==g]
        pl=[x for x in R if x['kind'].startswith('planted')]
        ca=sum(dec(x,M,C,W)=='flag' for x in pl)/max(1,len(pl))
        ag_p=sum(dec(x,M,C,W)=='again' for x in pl)/max(1,len(pl))
        ay=collections.defaultdict(list)
        for x in R:
            if x['kind']=='ok' and not x['last']: ay[(x['who'],x['k'])].append(dec(x,M,C,W))
        wr=sum('flag' in v for v in ay.values())/max(1,len(ay))
        ag=sum('again' in v and 'flag' not in v for v in ay.values())/max(1,len(ay))
        real=[x for x in R if x['kind'].startswith('real')]
        rf=sum(dec(x,M,C,W)=='flag' for x in real)
        out[g]=dict(caught=round(ca*100,1),caught_again=round(ag_p*100,1),wrong_ayat=round(wr*100,1),again_ayat=round(ag*100,1),real=f"{rf}/{len(real)}",n_ayat=len(ay))
    return out
def score(s): return sum(v['caught']-3*v['wrong_ayat']-0.5*v['again_ayat'] for v in s.values())
for f in sys.argv[2:]:
    d=json.load(open(f)); tr=[x for x in d if x['who'] not in TW and x['g']!='tlog']; te=[x for x in d if x['who'] in TW or x['g']=='tlog']
    best=max(itertools.product([4,5,6,7,8,9,10,12],[-0.5,-1,-1.5,-2,-3,-99],[-1,-2,-3,-4,-99]),key=lambda p:score(stats(tr,*p)))
    print(f,'rule',best); print(' test',stats(te,*best)); print(' at (8,-1,-3)',stats(te,8,-1,-3))
