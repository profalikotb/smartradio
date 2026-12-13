import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['السرجاني الأندلس','السرجاني الاندلس','قصة الأندلس السرجاني','قصة الاندلس','"قصة الأندلس"','sergany andalus','elsergany andalus','raghib sergany','راغب السرجاني']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',300),('output','json')])
    d=get(u)
    for x in (d or {}).get('response',{}).get('docs',[]): ids[x['identifier']]=(str(x.get('title')),x.get('downloads',0))
cand=[i for i,(t,d) in ids.items() if re.search(r'ندلس|andalus|andalos|sergany|sergani|سرجان',t+i,re.I)]
print('cands',len(cand))
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return (i,0,0,'')
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    tot=sum(float(f.get('length') or 0) if re.match(r'^[\d.]+$',str(f.get('length',''))) else 0 for f in fs)
    return (i,len(fs),round(tot/3600,1),(fs[0]['name'] if fs else '')+' ¦ '+(fs[-1]['name'] if fs else ''))
with cf.ThreadPoolExecutor(16) as ex:
    for i,n,h,s in ex.map(files,cand):
        if n: print(f'R\t{i}\t{n}\t{h}\t{ids[i][1]}\t{ids[i][0][:90]}\t{s[:140]}')
