import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['"العلم والإيمان"','العلم والايمان مصطفى محمود','"العلم و الإيمان"','"العلم و الايمان"','title:(العلم والإيمان)','el elm wal iman','science and faith mostafa mahmoud','mostafa mahmoud elm','مصطفى محمود العلم']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',400),('output','json')])
    d=get(u)
    for x in (d or {}).get('response',{}).get('docs',[]): ids[x['identifier']]=(str(x.get('title')),x.get('downloads',0))
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return (i,0,0,'','')
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    tot=sum(float(f.get('length') or 0) if re.match(r'^[\d.]+$',str(f.get('length',''))) else 0 for f in fs)
    vid=sum(1 for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp4|avi|mkv|flv|webm)$',f['name'],re.I))
    return (i,len(fs),round(tot/3600,1),vid,(fs[0]['name'] if fs else '')+' ¦ '+(fs[-1]['name'] if fs else ''))
cand=[i for i,(t,d) in ids.items() if re.search(r'العلم\s*و\s*ال[اإ]يمان|elm|iman|eman|science|مصطفى محمود|mostafa|mahmoud',t,re.I)]
print('cands',len(cand))
with cf.ThreadPoolExecutor(16) as ex:
    for i,n,h,v,sample in ex.map(files,cand):
        print(f'R\t{i}\t{n}\t{h}\t{v}\t{ids[i][1]}\t{ids[i][0][:90]}\t{sample[:120]}')
