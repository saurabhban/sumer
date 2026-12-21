import json,re,collections,math,pickle,sys
from match import match,norm,name2cc,toks,GEN
orgs=pickle.load(open('orgs.pkl','rb'));P=pickle.load(open('p.pkl','rb'))
# pre: (regex on "facility @city", id or custom key) ; same: merged ids ; allow: not typed healthcare in ROR but treats patients ; drop ; name: shown name
X={} # custom entries: key -> (name, city)
def c(k,n,city): X[k]=(n,city);return k
CFG={
'IN':dict(allow='02dwcqs71 009nfym65 029mnbn96 00gvw6327 02ys8pq62 02fq2px14 05qjwb041 00c7kvd80 03ht2bz32',same={'05b9pgt88':'010842375','0560xr487':'02dwcqs71','0473r3056':'x-varanasi'},
  pre=[('hcg manav',c('x-hcgm','HCG Manavata Cancer Centre','Nashik')),('madan mohan mal',c('x-varanasi','Mahamana Pandit Madan Mohan Malaviya Cancer Centre','Varanasi')),('max (super|smart|institute|hospital|healthcare)','02vdjrg05'),('apollo (speciality|hospital|cancer|proton|main).*@(chennai|teynampet)','02ew45630'),('amrita','05ahcwz21'),('christian medical college.*@vellore|^cmc.*vellore|cmc vellore','00c7kvd80'),('(aiims|all india institute).*@(new )?delhi','02dwcqs71')],
  name={'02dwcqs71':'All India Institute of Medical Sciences (AIIMS), Delhi','009nfym65':'PGIMER, Chandigarh','010842375':'Tata Memorial Hospital and ACTREC','02fq2px14':'JIPMER, Puducherry','029mnbn96':'AIIMS Bhubaneswar','05qjwb041':'AIIMS Rishikesh','02ys8pq62':'AIIMS Raipur','05ahcwz21':'Amrita Hospital, Kochi','03zj0ps89':'Safdarjung Hospital and Vardhman Mahavir Medical College','02vdjrg05':'Max Healthcare hospitals'}),
'US':dict(allow='02jzgtq86 007ps6h72 0499dwk57 043mz5j54 000e0be47 03v76x132',drop='04py2rh25',same={'0599cs764':'01d88se56','04k3jt835':'01d88se56','04vq5kb54':'01d88se56','04pwc8466':'05cb1k848','037zgn354':'05cb1k848','042wftp98':'0076kfe04','02p4far57':'000e0be47','009543z50':'000e0be47','04fzwnh64':'000e0be47','03j7sze86':'03v76x132','05q3szf80':'03v76x132','01x55sj80':'03v76x132','02917wp91':'01hvpjq66','04h81rw26':'01hvpjq66','05dm4ck87':'02aknh966','028t46f04':'00c01js51','009tqys91':'007ps6h72'},
  pre=[(r'm ?d anderson cancer|university of texas m ?d anderson','04twxam07'),('siteman|washington university school of med|barnes jewish','03jrmgg47'),('hopkins|sidney kimmel comprehensive cancer center','05cb1k848'),('university of chicago','0076kfe04'),('lurie comprehensive|northwestern (university|memorial)','000e0be47'),('yale|smilow','03v76x132'),('abramson|hospital of the university of penn|university of pennsylvania','01hvpjq66'),('winship|emory','02aknh966'),('fred hutch|university of washington|seattle cancer care','007ps6h72'),('ucsf|university of california san francisco','043mz5j54'),('ucla','01d88se56'),('mayo clinic','02qp3tb03')],
  name={'02aknh966':'Winship Cancer Institute of Emory University','05cb1k848':'Johns Hopkins Hospital','043mz5j54':'UCSF Health','000e0be47':'Northwestern Medicine, Lurie Cancer Center','03v76x132':'Yale Cancer Center and Smilow Cancer Hospital','0076kfe04':'UChicago Medicine','00c01js51':'The Ohio State University, James Cancer Hospital','05byvp690':'UT Southwestern Medical Center','01hvpjq66':'Penn Medicine, Abramson Cancer Center','03jrmgg47':'Siteman Cancer Center','007ps6h72':'Fred Hutch Cancer Center'}),
'GB':dict(pre=[('clatterbridge','05gcq4j10'),('weston park','018hjpz25'),('christie','03v9efr22'),('st james.*@leeds','00v4dac24'),('royal marsden','0008wzh48')],name={'0008wzh48':'The Royal Marsden','03v9efr22':'The Christie','00b31g692':"Barts Health (St Bartholomew's and Royal London)",'00j161312':"Guy's and St Thomas'",'04v54gj93':"Cambridge University Hospitals (Addenbrooke's)",'042fqyp44':'University College London Hospitals','03h2bh287':'Oxford University Hospitals'},same={'01dqhdd78':'05gcq4j10'}),
'CA':dict(same={'042xt5161':'03zayce58','02ww1s787':'03wefcv03'},pre=[('sunnybrook|odette','03wefcv03'),('bc cancer|bcca|british columbia cancer','03sfybe47'),('tom baker|arthur j ?e child','05w495036'),('chu de quebec|hotel dieu de quebec','05qn5kv73')],name={'03sfybe47':'BC Cancer','03wefcv03':'Sunnybrook, Odette Cancer Centre'}),
'AU':dict(allow='00qeks103 02jxrhq31 01sf06y89',same={'00carf720':'02r40rn49','000t0j841':'02r40rn49'},name={'01sf06y89':'Macquarie University Hospital','02r40rn49':'Royal Adelaide Hospital and Central Adelaide','012nkbb42':"St Vincent's Hospital Melbourne"}),
'DE':dict(allow='00f2yqf98',drop='04fjkxc67',pre=[('thoraxklinik','013czdx64')]),
'FR':dict(allow='0321g0743 01cmnjq37 04t0gwh46 04s3t1g37 00pjqzf38 05hmfw828',drop='00pg5jh14',pre=[('gustave roussy','0321g0743'),('oncopole','014hxhm89')],name={'0321g0743':'Gustave Roussy','04t0gwh46':'Institut Curie','04s3t1g37':'Institut Paoli-Calmettes','01m6as704':"Institut de Cancérologie de l'Ouest"}),
'ES':dict(allow='01j1eb875',same={'054xx3904':'03ba28x55','03qwghy04':'01j1eb875'},pre=[(r'vall ?d ?hebron|vall dhebron','03ba28x55'),('12 de octubre','00qyh5r35')],name={'03ba28x55':"Vall d'Hebron University Hospital",'00qyh5r35':'Hospital Universitario 12 de Octubre'}),
'IT':dict(drop='04tfzc498',pre=[('romagnolo|irst|meldola',c('x-irst','Istituto Romagnolo per lo Studio dei Tumori (IRST)','Meldola')),('humanitas.*@rozzano','05d538656'),('pascale','0506y2b23'),('careggi','02crev113'),('istituto nazionale dei tumori|national cancer institute.*@milan','05dwj7825'),('bologna|orsola','00t4vnv68')],name={'05dwj7825':'Istituto Nazionale dei Tumori, Milan','00rg70c39':'Policlinico Universitario A. Gemelli','00t4vnv68':'IRCCS Azienda Ospedaliero-Universitaria di Bologna','0506y2b23':'Istituto Nazionale Tumori "G. Pascale"','015rhss58':'ASST Spedali Civili di Brescia','00htrxv69':'ASST Grande Ospedale Metropolitano Niguarda'}),
'NL':dict(same={'0286p1c86':'05grdyy37'},pre=[('erasmus','018906e22'),('leeuwenhoek|netherlands cancer institute','03xqtf034'),('radboud','05wg1m734')],name={'03xqtf034':'Netherlands Cancer Institute (Antoni van Leeuwenhoek)'}),
'JP':dict(same={'00bv64a69':'03md8p445'},pre=[('jfcr|cancer institute hospital.*japanese foundation|ariake','03md8p445')],name={'00fb90w44':'Osaka International Cancer Institute','03md8p445':'Cancer Institute Hospital of JFCR','00mce9b34':'National Hospital Organization Kyushu Cancer Center'}),
'CN':dict(name={'03x937183':'Cancer Hospital, Chinese Academy of Medical Sciences','0152hn881':'Tianjin Medical University Cancer Institute and Hospital'},pre=[('fujian (provincial )?cancer hospital','058ms9w43')]),
'KR':dict(same={'04sze3c15':'044kjp413','0005vby86':'044kjp413'},pre=[('severance.*@(seoul|seodaemun)|yonsei','044kjp413'),('seoul st mary','03qg6r976')],name={'044kjp413':'Severance Hospital and Yonsei Cancer Center','03qg6r976':"Seoul St. Mary's Hospital, Catholic University of Korea",'02tsanh21':'National Cancer Center Korea'},drop='01gysn705'),
'TW':dict(pre=[('chang gung.*@kaohsiung','00k194y12')],name={'02verss31':'Linkou Chang Gung Memorial Hospital'},city={'02verss31':'Taoyuan'}),
'HK':dict(drop='00p36v374',same={}),
'SG':dict(same={'025yypj46':'04fp9fm22'},drop='03d58dr58',pre=[('national cancer center','03bqk3e80'),('raffles hospital',c('x-raff','Raffles Hospital','Singapore')),('national university hospital','04fp9fm22')],name={'04fp9fm22':'National University Hospital and National University Cancer Institute'}),
'MY':dict(allow='044ybef51',pre=[('sultan ismail.*@johor','043e82c76'),('sunway medical',c('x-sunway','Sunway Medical Centre','Petaling Jaya')),('beacon hospital',c('x-beacon','Beacon Hospital','Petaling Jaya'))],name={'044ybef51':'National Cancer Institute (Institut Kanser Negara)'}),
'TH':dict(same={'028wp3y58':'05jd2pj53','03cq4gr50':'02cxmnp18','05m2fqn25':'01ze6tn69','0575ycz84':'01svaca56'},pre=[('siriraj','0331zs648'),('chulalongkorn','05jd2pj53'),('ramathibodi','04884sy85'),('vajira','04evmpa20'),('chiang mai','01ze6tn69')],name={'02cxmnp18':'Srinagarind Hospital, Khon Kaen University'}),
'PH':dict(pre=[],name={}),
'VN':dict(pre=[(r'\bk hospital|vietnam national cancer',c('x-k','K Hospital (Vietnam National Cancer Hospital)','Hanoi')),('oncology hospital.*@ho chi minh|ho chi minh.*oncology hospital',c('x-hcmo','Ho Chi Minh City Oncology Hospital','Ho Chi Minh City')),('university medical center.*@ho chi minh','0154qvp54')],name={'02ktys508':'National Lung Hospital'}),
'TR':dict(allow='04kwvgz42 01dzn5f42 03a5qrr21 054xkpr46 00dbd8b73 02eaafc18 00jzwgz36 028k5qw24 0257dtg16 00xa0xn82 01wntqw50 047g8vk19',same={'01r05t925':'02nj8cq30'},pre=[('adana.*(city|sehir)',c('x-adana','Adana City Hospital','Adana')),('hacettepe','04kwvgz42'),('^ege |ege uni','02eaafc18'),('goztepe',c('x-goz','Göztepe Prof. Dr. Süleyman Yalçın City Hospital','Istanbul')),('cerrahpasa','01dzn5f42'),('gazi uni','054xkpr46'),('dokuz eylul','00dbd8b73'),('liv hosp.*ankara',c('x-liva','Liv Hospital Ankara','Ankara'))],name={'04kwvgz42':'Hacettepe University Hospitals','01dzn5f42':'Istanbul University-Cerrahpaşa Hospital','03a5qrr21':'Istanbul University Oncology Institute','054xkpr46':'Gazi University Hospital','00dbd8b73':'Dokuz Eylül University Hospital','02eaafc18':'Ege University Hospital','00jzwgz36':'Koç University Hospital','028k5qw24':'Ondokuz Mayıs University Hospital','0257dtg16':'Dicle University Hospital','00xa0xn82':'Trakya University Hospital','01wntqw50':'Ankara University Hospital','047g8vk19':'Erciyes University Hospital','02nj8cq30':'Dr. Abdurrahman Yurtaslan Ankara Oncology Hospital','0086skx40':'Başkent University Adana Hospital'}),
'IL':dict(pre=[('sourasky|ichilov','04nd58p63'),('rambam','01fm87m50'),('hadassah','01cqmqj90')],name={'02722hp10':'Shamir (Assaf Harofeh) Medical Center'}),
'SA':dict(pre=[('king fahad medical',c('x-kfmc','King Fahad Medical City','Riyadh')),('faisal specialist','05n0wgt02')]),
'AE':dict(pre=[('burjeel',c('x-burj','Burjeel Medical City','Abu Dhabi')),('sha?i?ei?kh shakhbout|ssmc','00gk5fa11'),('tawam','007a5h107'),('mediclinic',c('x-mc','Mediclinic City Hospital','Dubai'))]),
'EG':dict(allow='03q21mh05 00mzz1w90 01jaj8n65 02wgx3e98',same={'058djb788':'03q21mh05','02w5pxz31':'01jaj8n65'},pre=[('national cancer institute|cairo uni|kasr','03q21mh05'),('sohag','02wgx3e98'),('assiut|asyut','01jaj8n65'),('ain shams','00p59qs14'),('mansoura','00c8rjz37'),('alexandria','00mzz1w90')],name={'03q21mh05':'Cairo University, National Cancer Institute and hospitals','00mzz1w90':'Alexandria University Hospitals','01jaj8n65':'Assiut University Hospitals','02wgx3e98':'Sohag University Hospital'}),
'ZA':dict(name={'047x96110':'Charlotte Maxeke Johannesburg Academic Hospital','015gtm372':'Steve Biko Academic Hospital'}),
'PK':dict(name={'03btpnr35':'Shaukat Khanum Memorial Cancer Hospital'},pre=[('aga khan',c('x-aku','Aga Khan University Hospital','Karachi'))]),
'LB':dict(same={'04pznsd21':'00wmm6v75'},pre=[('american univ','00wmm6v75')]),
'BR':dict(allow='02d7mxj93',pre=[('liga norte',c('x-liga','Liga Norte Riograndense Contra o Câncer','Natal')),('sao jose do rio preto','04qbxyj42'),('santa casa de mis.*porto alegre',c('x-scpa','Santa Casa de Misericórdia de Porto Alegre','Porto Alegre')),('pio xii|barretos','00f2kew86'),('sirio libanes','03r5mk904')],name={'055n68305':'Instituto Nacional de Câncer (INCA)','00f2kew86':'Hospital de Amor (Barretos)','03025ga79':'A.C.Camargo Cancer Center','03r5mk904':'Hospital Sírio-Libanês','04cwrbc27':'Hospital Israelita Albert Einstein','02d7mxj93':'BP, Beneficência Portuguesa de São Paulo','03se9eg94':'Hospital das Clínicas, University of São Paulo'}),
'AR':dict(allow='04czhsq43',name={'04czhsq43':'CEMIC','02hscsw24':'Instituto Oncológico de Córdoba','04qtr9c10':'Hospital Privado Universitario de Córdoba'},city={'02hscsw24':'Córdoba'}),
'MX':dict(allow='04z3afh10 00xgvev73',name={'00xgvev73':'Instituto Nacional de Ciencias Médicas y Nutrición','04z3afh10':'Instituto Nacional de Cancerología','030ms0x66':'Hospital Universitario Dr. José Eleuterio González'}),
'CL':dict(allow='04teye511',pre=[('falp|arturo lopez perez','03r4w0b84'),('universidad catolica','04teye511')],name={'04teye511':'Red de Salud UC CHRISTUS'}),
'CO':dict(allow='00xdnjz02',pre=[('fundacion valle del lili','00xdnjz02'),('colsanitas',c('x-colsa','Clínica Universitaria Colombia (Colsanitas)','Bogotá'))],name={'01524r080':'CTIC, Luis Carlos Sarmiento Angulo Cancer Center'}),
'PE':dict(pre=[('oncosalud|auna',c('x-onco','Oncosalud (Clínica Delgado Auna)','Lima'))],name={'02fd0xw02':'Hospital Nacional Edgardo Rebagliati Martins','04qp98b92':'IREN Centro'}),
'BE':dict(pre=[('st luc','03s4khd80'),('university hospital leuven|uz leuven','0424bsv16'),(r'\buza\b','01hwamj44')],name={'0424bsv16':'University Hospitals Leuven (UZ Leuven)'}),
'CH':dict(pre=[('inselspital','01q9sj412'),('universitatsspital zu','01462r250'),('graubu','04wpn1218')],name={'01q9sj412':'Inselspital, University Hospital of Bern','00gpmb873':'Cantonal Hospital St. Gallen','04tty5b50':'Oncology Institute of Southern Switzerland'}),
'AT':dict(same={'05n3x4p02':'05f0zr486','02n0bts35':'00pw0pp06','03pt86f80':'x-inn','03z3mg085':'03jt4wj37','02pes1a77':'028rf7391'},pre=[('elisabethinen|ordensklinikum','028rf7391'),('innsbruck',c('x-inn','Innsbruck University Hospital','Innsbruck')),('@salzburg','03jt4wj37'),('universi.*graz','00pw0pp06'),('allgemeines krankenhaus|medizinische universitat wien|medical university of vienna','05f0zr486')],name={'05f0zr486':'Vienna General Hospital (AKH), Medical University of Vienna','028rf7391':'Ordensklinikum Linz','03jt4wj37':'Salzburg University Hospital'},cc={'x-inn':'03pt86f80'}),
'SE':dict(pre=[('lund university hosp|skanes','02z31g829'),('norrland|umea','012k96e85')]),
'NO':dict(pre=[('st olavs','01a4hbq44'),('oslo universitets|radiumhosp','00j9c2840'),('stavanger','04zn72g03')],name={'01a4hbq44':"St. Olavs Hospital, Trondheim"}),
'DK':dict(same={'05bpbnx46':'03mchdq19','04jewc589':'00e8ar137','04gs6xd08':'00363z010'},pre=[('odense','00ey0ed83'),('aarhus univ','040r8fr65')],name={'00e8ar137':'Vejle Hospital (Lillebaelt)'}),
'FI':dict(pre=[('tampere|tays','02hvt5f17'),('satakunta|satakunnan','020rvjj03')],name={'020cpqb94':'Helsinki University Hospital (HUS)'},same={'05fscjm95':'020cpqb94','01vf7he45':'02hvt5f17','036bxpj43':'05dbzj528'}),
'IE':dict(pre=[('st james','04c6bry31'),('mater mis','040hqpc16'),('beacon hospital',c('x-beaconie','Beacon Hospital','Dublin'))]),
'PT':dict(allow='03g001n57',same={'031xaae12':'05bz1tw26'},pre=[('oncologia.*(porto|coimbra).*|oncologia.*@porto','P'),('champalimaud','03g001n57'),('santa maria.*@lis','05bz1tw26'),('oncologia.*@lis','00r7b5b77')],name={'00r7b5b77':'IPO Lisbon (Portuguese Oncology Institute)','027ras364':'IPO Porto (Portuguese Oncology Institute)','03g001n57':'Champalimaud Clinical Centre'}),
'GR':dict(pre=[('univ.*patra','03c3d1v10')],name={'036h9st94':'Saint Savvas Cancer Hospital'}),
'PL':dict(allow='0243nmr44',pre=[('uniwersyteckie center kliniczne @gdansk','02kyzv273'),('szpital kliniczny w poznaniu',c('x-poz','University Clinical Hospital in Poznań','Poznań')),('mikulicza',c('x-wro','Jan Mikulicz-Radecki University Clinical Hospital','Wrocław')),('narodowy instytut onkologii|national research institute of oncology','04qcjsm24'),('wielkopolskie center onk|greater poland cancer','0243nmr44')],name={'04qcjsm24':'Maria Skłodowska-Curie National Research Institute of Oncology','03vzf8p77':'Oncology Centre in Bydgoszcz','04zvqhj72':'Military Institute of Medicine','02vw9ek23':'Lower Silesian Oncology Centre'}),
'CZ':dict(allow='0270ceh40',pre=[('motol','02y1m5f30'),('masaryk','0270ceh40')],name={'0270ceh40':'Masaryk Memorial Cancer Institute'}),
'HU':dict(allow='01g9ty582 02xf66n48 01pnej532 037b5pv06 051mrhb02',pre=[('orszagos onkologiai|national institute of oncology','02kjgsq44'),('debrecen','02xf66n48'),('koranyi','051mrhb02'),('petz','03vqk1b90'),('semmelweis','01g9ty582'),('pecs','037b5pv06'),('szeged','01pnej532')],name={'01g9ty582':'Semmelweis University Hospitals','02xf66n48':'University of Debrecen Clinical Center','01pnej532':'University of Szeged Clinical Center','037b5pv06':'University of Pécs Clinical Center','051mrhb02':'Korányi National Institute for Pulmonology'}),
'RO':dict(allow='00nrbsf87 021zg3m87',pre=[('chiricuta|oncologic cluj','00nrbsf87'),('oncologic.*bucuresti|trestioreanu','021zg3m87'),('coltea',c('x-colt','Colțea Clinical Hospital','Bucharest'))],name={'00nrbsf87':'Prof. Dr. Ion Chiricuță Institute of Oncology','021zg3m87':'Prof. Dr. Alexandru Trestioreanu Institute of Oncology','006w57p51':'Regional Institute of Oncology Iași'}),
'HR':dict(pre=[('dubrava','00mgfdc89'),('sestre|sisters of char','024a8dx81'),('rijeka','027wyhf03')]),
'RS':dict(allow='0194xa029',pre=[('oncology and radiology of serbia',c('x-iors','Institute for Oncology and Radiology of Serbia','Belgrade')),(r'\bnis\b','01strh679'),('oncology.*vojvodina','0194xa029'),('bezanijska','05svdww41')],name={'02122at02':'University Clinical Centre of Serbia','01strh679':'University Clinical Centre Niš'}),
'BG':dict(pre=[('complex oncology center plovdiv',c('x-plo','Complex Oncology Center Plovdiv','Plovdiv')),('stranski','00w7fxv12'),('rilski','01akc7468'),('nadezhda',c('x-nad','Nadezhda Hospital','Sofia'))],drop='002rp9w47 020eh2733'),
'SK':dict(allow='00gfv6v51 01yf7sx51',pre=[('alzbety',c('x-alz','St. Elizabeth Cancer Institute','Bratislava')),('roosevelt',c('x-roo','F. D. Roosevelt University Hospital','Banská Bystrica')),('vychodoslov','01yf7sx51')],name={'00gfv6v51':'National Cancer Institute (Národný onkologický ústav)','01yf7sx51':'East Slovak Oncology Institute'}),
'NZ':dict(drop='01jvwvd85 01q7qpe08',pre=[('starship','04sh9kd82'),('auckland hospital','05e8jge82')]),
'NG':dict(),'SI':dict(allow='00y5zsg21',pre=[('institute of oncology','00y5zsg21')]),'EE':dict(),
'UA':dict(allow='02t771148',name={'02t771148':'National Cancer Institute of Ukraine'},drop='0469ncz24'),
}
for r in CFG['PT']['pre']: pass
CFG['PT']['pre'][0]=(r'oncologia.*porto|oncologia.*@porto','027ras364')
KEY={'lung':r'lung|nsclc|sclc|thoracic neoplasm','breast':r'breast|tnbc','colorectal':r'colorectal|colon|rectal|rectum|\bcrc\b|bowel','stomach':r'gastric|stomach|gastro ?-?(o?esophageal)','ovarian':r'ovar|fallopian','endometrial':r'endometri|uterine (cancer|corpus|neo|carc)|uterus','cervical':r'cervical (cancer|carc|neo|intra|squam|aden)|cervix|cancer of the cervix','prostate':r'prostat','pancreatic':r'pancrea','headneck':r'head and neck|head & neck|\bhnscc\b|oral (cancer|cavity|squam)|orophar|larynx|laryn|nasophar|hypophar','thyroid':r'thyroid','bladder':r'bladder|urotheli','liver':r'hepatocellular|liver (cancer|neo|carc|met)|\bhcc\b|hepatobil','melanoma':r'melanom','blood':r'leuk|lymphom|myelom|myelodys|\baml\b|\bcll\b|\bdlbcl\b|hodgkin'}
KEY={k:re.compile(v,re.I) for k,v in KEY.items()}
def parent(r,cc):
    if r.startswith('x-'):return r
    o=orgs[r]
    for t,p in o['rel']:
        if t=='parent' and p in orgs and orgs[p]['cc']==cc and 'healthcare' in orgs[p]['types']:
            if cc=='GB' or (toks(norm(orgs[p]['en']))-GEN)&(toks(norm(o['en']))-GEN): return p
    return r
RULE={cc:[(re.compile(p),k) for p,k in v.get('pre',[])] for cc,v in CFG.items()}
def canon(r,cc):
    s=CFG[cc].get('same',{});r=s.get(r,r);p=parent(r,cc)
    if cc=='IN' and p!=r and r in('01h7phh70',):p=r
    return s.get(p,p)
T={cc:collections.defaultdict(lambda:collections.defaultdict(set)) for cc in CFG};tot=collections.defaultdict(set)
memo={}
for line in open('trials.jsonl'):
    s=json.loads(line)
    if s['p']!='TREATMENT':continue
    cs=' | '.join(s['c']);ks=[k for k,rx in KEY.items() if rx.search(cs)]
    for f,ci,k in s['l']:
        cc=name2cc.get(k)
        if cc not in CFG or not f:continue
        m=(f,ci,cc)
        if m not in memo:
            t=norm(f)+' @'+norm(ci);r=next((v for rx,v in RULE[cc] if rx.search(t)),None) or match(f,ci,cc)
            memo[m]=canon(r,cc) if r else None
        r=memo[m]
        if r:
            T[cc][r]['all'].add(s['id'])
            for k2 in ks:T[cc][r][k2].add(s['id'])
        tot[cc].add(s['id'])
OUT={}
for cc,cfg in CFG.items():
    allow=set(cfg.get('allow','').split());drop=set(cfg.get('drop','').split());Q=collections.Counter()
    for r,n in P.get(cc,{}).items():
        k=canon(r,cc);Q[k]=max(Q[k],n)
    keep=[r for r in T[cc] if r not in drop and (r.startswith('x-') or 'healthcare' in orgs[r]['types'] or r in allow)]
    keep=[r for r in keep if len(T[cc][r]['all'])>=2 or (len(T[cc][r]['all'])>=1 and Q[r]>=20)]
    if len(keep)<3: print('skip',cc,len(keep));continue
    mt=max(len(T[cc][r]['all']) for r in keep);mq=max([Q[r] for r in keep]+[1]);rows=[]
    for r in keep:
        n=len(T[cc][r]['all']);sc=(math.sqrt(n/mt)+math.sqrt(Q[r]/mq))/2
        name=cfg.get('name',{}).get(r) or (X[r][0] if r in X else orgs[r]['en']);city=cfg.get('city',{}).get(r) or (X[r][1] if r in X else orgs[r]['city'])
        site='' if r in X else orgs[r]['site']
        rows.append(dict(id=r,name=name,city=city,site=site,trials=n,papers=Q[r],score=round(sc,4),by={k:len(v) for k,v in T[cc][r].items() if k!='all'}))
    rows.sort(key=lambda x:(-x['score'],-x['trials'],x['name']));OUT[cc]=rows
json.dump(OUT,open('out.json','w'),ensure_ascii=False)
if __name__=='__main__':
    print(len(OUT),'countries')
    for cc in (sys.argv[1:] or OUT):
        print('##',cc,len(OUT[cc]),' ; '.join(f"{i+1}. {r['name']}, {r['city']} {r['trials']}/{r['papers']}" for i,r in enumerate(OUT[cc][:11])))
