import json,time,urllib.request,urllib.parse,sys
B='https://clinicaltrials.gov/api/v2/studies?'
q={'query.cond':'cancer OR neoplasm OR carcinoma OR lymphoma OR leukemia OR myeloma OR melanoma OR sarcoma OR glioma',
 'filter.overallStatus':'RECRUITING|NOT_YET_RECRUITING|ACTIVE_NOT_RECRUITING|ENROLLING_BY_INVITATION',
 'filter.advanced':'AREA[StudyType]INTERVENTIONAL','fields':'NCTId,Condition,LocationFacility,LocationCity,LocationCountry,LocationStatus,InterventionType,DesignPrimaryPurpose','pageSize':'1000','countTotal':'true'}
tok=None;n=0;out=open('trials.jsonl','w')
while True:
    u=B+urllib.parse.urlencode({**q,**({'pageToken':tok} if tok else {})})
    for k in range(6):
        try: d=json.load(urllib.request.urlopen(u,timeout=90)); break
        except Exception as e: print('retry',e,file=sys.stderr); time.sleep(3*(k+1))
    if n==0: print('total',d.get('totalCount'))
    for s in d['studies']:
        p=s['protocolSection'];n+=1
        out.write(json.dumps({'id':p['identificationModule']['nctId'],'c':p.get('conditionsModule',{}).get('conditions',[]),'p':p.get('designModule',{}).get('designInfo',{}).get('primaryPurpose'),'l':[(l.get('facility',''),l.get('city',''),l.get('country','')) for l in p.get('contactsLocationsModule',{}).get('locations',[])]})+'\n')
    tok=d.get('nextPageToken');print(n,end=' ',flush=True)
    if not tok: break
print('\ndone',n)
