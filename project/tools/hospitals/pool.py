import json,math
O=json.load(open('out.json'));K=['lung','breast','colorectal','stomach','ovarian','endometrial','cervical','prostate','pancreatic','headneck','thyroid','bladder','liver','melanoma','blood']
def forc(rows,k):
    if not k:return rows
    m=max([r['by'].get(k,0) for r in rows]+[1]);return sorted(rows,key=lambda r:(-(r['score']+math.sqrt(r['by'].get(k,0)/m))/2,r['name']))
R={}
for cc,rows in O.items():
    ids=set()
    for k in ['']+K: ids|={r['id'] for r in forc(rows,k)[:10]}
    R[cc]=[r for r in rows if r['id'] in ids]
json.dump(R,open('pool.json','w'),ensure_ascii=False);print(sum(map(len,R.values())),{c:len(v) for c,v in R.items()})
