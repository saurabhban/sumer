import json,subprocess,concurrent.futures as F
R=json.load(open('pool.json'));U=sorted({r['site'] for v in R.values() for r in v if r['site']});print(len(U))
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36'
def t(u):
    p=subprocess.run(['curl','-sSL','-m','20','-A',UA,'-o','/dev/null','-w','%{http_code} %{url_effective}',u],capture_output=True,text=True);return u,p.stdout.strip(),p.stderr.strip()[-90:]
with F.ThreadPoolExecutor(24) as ex: L=list(ex.map(t,U))
json.dump(L,open('urls.json','w'));import collections
print(collections.Counter(x[1].split()[0] if x[1] else '?' for x in L));print([x for x in L if not x[1].startswith('200')][:12])
