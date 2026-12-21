import json,re,unicodedata,collections,pickle,sys
def norm(s):
    s=unicodedata.normalize('NFKD',s.replace('ø','o').replace('Ø','O').replace('ł','l').replace('Ł','L').replace('ß','ss').replace('ı','i').replace('đ','d'))
    s=''.join(c for c in s if not unicodedata.combining(c)).lower().replace('&',' and ').replace("'",'').replace('’','')
    s=re.sub(r'\(\s*site\s*[-#:]?\s*\w+\s*\)|\bsite\s*(?:number|no|id|#)?\s*[-#:]?\s*[\d-]+\b|\blocal institution\s*[-#]*\s*\w*|\binvestigat\w+ (?:site|center)\b.*|\bresearch (?:site|facility)\b|/id#.*|\bid#.*',' ',s)
    s=s.replace('universitaets','universitats').replace('muenster','munster').replace('tuebingen','tubingen').replace('wuerzburg','wurzburg').replace('koeln','koln')
    s=re.sub(r'\b(?:centre|center|centro|centrum|zentrum)\b','center',s).replace('hospitals','hospital').replace('saint ','st ')
    return re.sub(r'\s+',' ',re.sub(r'[^\w]+',' ',s)).strip()
STOP=set('the of and for de la del di do da dos des du le les a in at et y e der die das fur und van het pour st'.split())
toks=lambda s:frozenset(w for w in s.split() if w not in STOP)
GEN=set('hospital university center medical clinic cancer institute national health general clinical oncology foundation regional research school medicine college department comprehensive central system healthcare care group trust nhs private limited ltd pvt llc inc teaching'.split())
CODE={}
d=json.load(open('rorraw/v2.17-2026-12-14-ror-data.json'))
orgs={}
for o in d:
    if o['status']!='active':continue
    g=o['locations'][0]['geonames_details']
    nm=[(n['value'],n['types']) for n in o['names']]
    disp=next(v for v,t in nm if 'ror_display' in t)
    en=next((n['value'] for n in o['names'] if n['lang']=='en' and 'label' in n['types']),None)
    site=next((l['value'] for l in o['links'] if l['type']=='website'),'')
    orgs[o['id'][-9:]]=dict(id=o['id'][-9:],name=disp,en=en or disp,names=nm,city=g['name'],cc=g['country_code'],cn=g['country_name'],types=o['types'],site=site,rel=[(r['type'],r['id'][-9:]) for r in o['relationships']])
pickle.dump(orgs,open('orgs.pkl','wb'))
by=collections.defaultdict(list)
for o in orgs.values(): by[o['cc']].append(o)
name2cc={o['cn']:o['cc'] for o in orgs.values()}
name2cc.update({'Turkey (Türkiye)':'TR','Czechia':'CZ','Russia':'RU','South Korea':'KR','Hong Kong':'HK','Taiwan':'TW','Vietnam':'VN','Moldova':'MD','Iran':'IR','North Macedonia':'MK','Côte d’Ivoire':'CI','United States':'US','Laos':'LA','Netherlands':'NL','Reunion':'RE','Syria':'SY'})
idx={}
def index(cc):
    if cc in idx:return idx[cc]
    ex=collections.defaultdict(list);tk=[]
    for o in by[cc]:
        for v,t in o['names']:
            n=norm(v)
            if not n:continue
            if 'acronym' in t and len(n)<5:continue
            ex[n].append(o)
            T=toks(n)
            if len(T)>=2 and len(T-GEN)>=1: tk.append((T,o))
    inv=collections.defaultdict(list)
    for i,(T,o) in enumerate(tk):
        for w in T-GEN: inv[w].append(i)
    idx[cc]=(ex,tk,inv);return idx[cc]
R=lambda o:('healthcare' in o['types'])*2-('company' in o['types'])
cache={}
def match(f,c,cc):
    k=(f,c,cc)
    if k in cache:return cache[k]
    ex,tk,inv=index(cc);n=norm(f);segs=[n]+[norm(x) for x in re.split(r'\s[-–/|]\s|[,;/(]',f)];cy=norm(c);r=None
    best=[]
    for s in segs:
        for o in ex.get(s,()): best.append((R(o)+ (norm(o['city'])==cy)*2+len(s)/200+1,o['id']))
    if best: r=max(best)[1]
    if r is None or R(orgs[r])<2:
        T=toks(n);cand=[]
        for w in T-GEN:
            for i in inv.get(w,())[:4000]:
                U,o=tk[i]
                if U<=T and R(o)>=2:
                    same=norm(o['city'])==cy or bool(toks(norm(o['city']))&toks(cy))
                    if same or len(U-GEN)>=2: cand.append((len(U)+same*1.5+len(U-GEN),o['id']))
        if cand: r=max(cand)[1]
    cache[k]=r;return r
if __name__=='__main__':
    hit=collections.defaultdict(lambda:collections.defaultdict(set));miss=collections.defaultdict(lambda:collections.defaultdict(set))
    for line in open('trials.jsonl'):
        s=json.loads(line)
        if s['p']!='TREATMENT':continue
        for f,c,k in s['l']:
            cc=name2cc.get(k)
            if not cc or not f:continue
            r=match(f,c,cc)
            if r: hit[cc][r].add(s['id'])
            else: miss[cc][norm(f)+' @'+norm(c)].add(s['id'])
    pickle.dump(({k:dict(v) for k,v in hit.items()},{k:dict(v) for k,v in miss.items()}),open('m.pkl','wb'))
    print(sum(len(x) for v in hit.values() for x in v.values()),sum(len(x) for v in miss.values() for x in v.values()))
