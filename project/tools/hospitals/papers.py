import json,time,urllib.request,urllib.parse,pickle,collections,sys
orgs=pickle.load(open('orgs.pkl','rb'));hit,miss=pickle.load(open('m.pkl','rb'))
def get(u):
    for k in range(6):
        try:return json.load(urllib.request.urlopen(u,timeout=60))
        except Exception as e:
            print('retry',str(e)[:90],file=sys.stderr);time.sleep(4*(k+1))
B='https://api.openalex.org/works?'
t=get(B+urllib.parse.urlencode({'filter':'primary_topic.subfield.id:2730|1306,authorships.institutions.country_code:in,publication_year:2022-2026','group_by':'authorships.institutions.ror','per-page':'200'}));print(t['meta'].get('count'),t['group_by'][:3] if t.get('group_by') else t)
P={}
ccs=sorted(hit,key=lambda c:-sum(len(x) for x in hit[c].values()))
for cc in ccs:
    d=get(B+urllib.parse.urlencode({'filter':f'primary_topic.subfield.id:2730|1306,authorships.institutions.country_code:{cc.lower()},publication_year:2022-2026','group_by':'authorships.institutions.ror','per-page':'200'}))
    if not d:continue
    P[cc]={g['key'][-9:]:g['count'] for g in d['group_by'] if g['key'][-9:] in orgs and orgs[g['key'][-9:]]['cc']==cc};time.sleep(.15)
pickle.dump(P,open('p.pkl','wb'));print(len(P),{c:len(P[c]) for c in ccs[:60]})
