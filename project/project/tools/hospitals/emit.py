import json,re,collections,subprocess,pickle,concurrent.futures as F
from urllib.parse import urlsplit
import os
SITE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','site','js','')
O=json.load(open('out.json'));R=json.load(open('pool.json'));Z={z[0]:z for z in json.load(open('urls2.json'))};orgs=pickle.load(open('orgs.pkl','rb'))
K=['lung','breast','colorectal','stomach','ovarian','endometrial','cervical','prostate','pancreatic','headneck','thyroid','bladder','liver','melanoma','blood']
R['IN']=O['IN']
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140 Safari/537.36'
new=[r['site'] for r in R['IN'] if r['site'] and r['site'] not in Z]
def t(u):
    p=subprocess.run(['curl','-sSL','-m','20','-A',UA,'-w','\n%{http_code} %{url_effective}',u],capture_output=True);s=p.stdout.decode('utf8','replace');b,_,m=s.rpartition('\n');c,_,e=m.partition(' ')
    ti=re.search(r'<title[^>]*>(.*?)</title>',b,re.S|re.I);return [u,'ok' if c=='200' else 'maybe' if c in('403','429') else 'no',e,re.sub(r'\s+',' ',ti.group(1)).strip()[:70] if ti else '']
with F.ThreadPoolExecutor(12) as ex:
    for z in ex.map(t,new):Z[z[0]]=z;print(z)
BAD={'http://www.bjmc.org/','http://www.idclasamericas.co','http://kghvisakhapatnam.org/','http://sjmc.ramsaysimedarby.asia/'}
OV={'03v76x132':'https://medicine.yale.edu/cancer/','000e0be47':'https://www.cancer.northwestern.edu/','043mz5j54':'https://www.ucsfhealth.org/','04teye511':'https://www.ucchristus.cl/','04kwvgz42':'https://hastane.hacettepe.edu.tr/','02eaafc18':'https://hastane.ege.edu.tr/'}
NOSITE={'00jzwgz36','03a5qrr21','054xkpr46','01dzn5f42','00xa0xn82','01sf06y89','00c879s84','03q21mh05','00mzz1w90','02wgx3e98'}  # only a whole-university or government address is known
def site(r):
    if r['id'] in OV:return OV[r['id']]
    if r['id'] in NOSITE or r['site'] in BAD:return ''
    z=Z.get(r['site'])
    if not z or z[1]=='no':return ''
    if z[1]=='maybe':u=z[2]
    else:
        u=z[0] if re.search('security-check|lang=|splitoption',z[2]) else z[2]
        if len(u)>110:u=z[0]
    return u.replace(':443','')
CITY={'Ernakulam':'Kochi','Tlalpan':'Mexico City','Santiago de Cali':'Cali','City of Muntinlupa':'Muntinlupa','Pátrai':'Patras','Chaïdári':'Athens','Goyang-si':'Goyang','Shatin':'Hong Kong','Tuen Mun':'Hong Kong','Al Mansurah':'Mansoura','Lisboa':'Lisbon'}
CID={'00k87m820':'Medellín','05dwj7825':'Milan'}
NM={'009nfym65':'PGIMER (Postgraduate Institute of Medical Education and Research)','05ahcwz21':'Amrita Hospital','00c7kvd80':'Christian Medical College (CMC)','02fq2px14':'JIPMER','02dwcqs71':'All India Institute of Medical Sciences (AIIMS)','05dwj7825':'Istituto Nazionale dei Tumori','011azg567':'Regional Cancer Centre','022yvqh08':'University College Hospital','03szqv745':'Grigoriev Institute for Medical Radiology and Oncology','01a4hbq44':'St. Olavs Hospital','02fw5vr12':'Tam Anh General Hospital','0197t7j38':'Bon Secours Hospital'}
js=lambda s:json.dumps(s,ensure_ascii=False)
out=[];n=ns=0
for cc in sorted(R):
    rows=[]
    for r in R[cc]:
        name=NM.get(r['id'],r['name']);name=re.sub(r'\s*\((India|United States)\)$','',name);city=CID.get(r['id']) or CITY.get(r['city'],r['city']);s=site(r);n+=1;ns+=bool(s)
        by=[r['by'].get(k,0) for k in K]
        while by and by[-1]==0:by.pop()
        row=[name,city,s,r['trials'],r['papers'],by]
        if cc=='IN':
            row+=['@'+r['id']]
        rows.append(row)
    out.append((cc,rows))
# places in India: hospital positions from the towns list
T=[l.rstrip('\n').split('\t') for l in open('geo/cities5000.txt') if '\tIN\t' in l]
T=[x for x in T if x[8]=='IN' and x[7] in('PPL','PPLA','PPLA2','PPLA3','PPLA4','PPLC') and (int(x[14])>=12000 or x[7]!='PPL')]
import unicodedata
asc=lambda s:''.join(c for c in unicodedata.normalize('NFKD',s) if not unicodedata.combining(c))
byname=collections.defaultdict(list)
for x in T:byname[asc(x[2]).lower()].append((int(x[14]),float(x[4]),float(x[5])))
ALIAS={'bengaluru':'bengaluru','gurugram':'gurugram','new delhi':'new delhi','mumbai':'mumbai'}
def pos(c):
    k=asc(c).lower()
    if k in byname:return max(byname[k])[1:]
    for x in T:
        if k in [a.lower() for a in x[3].split(',')]:return float(x[4]),float(x[5])
    return None
for cc,rows in out:
    if cc!='IN':continue
    for r in rows:
        p=pos(r[1]);r.pop()
        if p:r+=[round(p[0],2),round(p[1],2)]
        else:print('no position',r[1])
P=collections.defaultdict(list)
for l in open('geo/pin/IN.txt'):
    x=l.split('\t')
    try:P[x[1][:3]].append((float(x[9]),float(x[10])))
    except: pass
med=lambda v:sorted(v)[len(v)//2]
pins=';'.join(f"{k},{med([a for a,_ in v]):.1f},{med([b for _,b in v]):.1f}" for k,v in sorted(P.items()))
towns={}
for x in sorted(T,key=lambda x:-int(x[14])):
    nm=asc(x[2]);hi=[a for a in x[3].split(',') if re.fullmatch(r'[\u0900-\u097F ]+',a)] if int(x[14])>60000 else []
    alt=[a for a in x[3].split(',') if re.fullmatch(r"[A-Za-z ]{4,20}",a) and a.lower()!=nm.lower()][:3] if int(x[14])>300000 else []
    towns.setdefault((nm.lower(),x[10]),'|'.join([nm]+alt+hi[:1])+f",{float(x[4]):.2f},{float(x[5]):.2f}")
tw=';'.join(towns.values())
head='''/*
  Sumer: cancer hospitals by country, best supported first.

  Made from open data on 21 December 2026, not copied from a published ranking.
  - `trials`: cancer treatment trials running or recruiting at the hospital.
    ClinicalTrials.gov, US National Library of Medicine, data of 18 December 2026.
  - `papers`: cancer research papers since 2022 with an author at the hospital. OpenAlex (CC0).
  - names, cities and websites: Research Organization Registry, release 2.17 (CC0).
    Every website was opened. Dead ones, and three taken over by strangers, were removed.
  Hospital names in the trial register are free text. They were matched by script and
  the lists were then cleaned by hand, so small errors are possible.
  A row is [name, city, website, trials, papers, [trials per cancer, in the order of
  `cancers`], latitude, longitude]. The position is only there for India.
  engine.js sets the order. To refresh, see "Hospitals" in README.md.
*/
(function (root) {
  "use strict";
  root.RQ_HOSPITALS = {
    checked: "2026-12-21",
    trialsDate: "2026-12-18",
    staleAfterDays: 180,
    cancers: %s,
    countries: {
'''%js(K)
body=',\n'.join(f"      {cc}: [\n"+',\n'.join('        '+json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in rows)+'\n      ]' for cc,rows in out)
open(SITE+'hospitals.js','w').write(head+body+'\n    }\n  };\n})(typeof window !== "undefined" ? window : globalThis);\n')
open(SITE+'towns.js','w').write('''/*
  Sumer: towns and PIN code areas in India, to work out distances on the device.
  A town typed on the finder page is looked up here and is not sent anywhere for this.
  Source: GeoNames (www.geonames.org), CC BY 4.0. "Name|other names,latitude,longitude".
*/
(function (root) {
  "use strict";
  root.RQ_TOWNS = {
    towns: %s,
    pins: %s
  };
})(typeof window !== "undefined" ? window : globalThis);
'''%(js(tw),js(pins)))
print(n,'hospitals',ns,'with website',len(towns),'towns',len(P),'pin areas')
