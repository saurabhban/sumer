import json,subprocess,re,concurrent.futures as F
from urllib.parse import urlsplit
L=json.load(open('urls.json'));UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36'
def t(u):
    p=subprocess.run(['curl','-sSL','-m','20','-A',UA,'-w','\n%{http_code} %{url_effective}',u],capture_output=True);s=p.stdout.decode('utf8','replace');b,_,m=s.rpartition('\n');c,_,e=m.partition(' ')
    ti=re.search(r'<title[^>]*>(.*?)</title>',b,re.S|re.I);return c,e,re.sub(r'\s+',' ',ti.group(1)).strip()[:80] if ti else ''
def best(x):
    u,r,_=x;h=urlsplit(u).netloc;tries=[u,'https://'+h+'/']+(['https://www.'+h+'/'] if not h.startswith('www.') else ['https://'+h[4:]+'/'])
    if r.startswith(('200','403','202')):tries=[u]+tries[1:2]
    out=None
    for v in tries:
        c,e,ti=t(v)
        if c=='200' and not re.search(r'domain.*(sale|parked)|404|not found|page introuvable|error',ti,re.I):return u,'ok',e.replace(':443',''),ti
        if c in('403','429','202','412','406') and not out:out=(u,'maybe',v,c)
    return out or (u,'no','','')
with F.ThreadPoolExecutor(24) as ex:Z=list(ex.map(best,L))
json.dump(Z,open('urls2.json','w'),ensure_ascii=False);import collections;print(collections.Counter(z[1] for z in Z))
d=lambda x:'.'.join(urlsplit(x).netloc.split(':')[0].split('.')[-3:]).replace('www.','')
ch=[z for z in Z if z[1]=='ok' and d(z[0]).split('.')[-2:]!=d(z[2]).split('.')[-2:]];print(len(ch))
for z in ch:print(z[0][:60],'->',z[2][:70],'|',z[3][:50])
print('MAYBE',[z[2][:60] for z in Z if z[1]=='maybe'])
