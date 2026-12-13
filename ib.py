import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
Q={'naqshabandi':['النقشبندي','نقشبندي','naqshabandi','nakshabandi','Naqshbandi'],'tobar':['نصر الدين طوبار','طوبار','tobar','toubar'],'fashny':['طه الفشني','الفشني','الفشنى','fashny','fashni']}
ids={}
for k,qs in Q.items():
    for q in qs:
        u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q+' AND mediatype:audio'),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',200),('output','json')])
        d=get(u)
        for x in (d or {}).get('response',{}).get('docs',[]): ids.setdefault(x['identifier'],(k,str(x.get('title')),x.get('downloads',0)))
print('items',len(ids))
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return (i,0,0,'')
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    tot=sum(float(f.get('length') or 0) if re.match(r'^[\d.]+$',str(f.get('length',''))) else 0 for f in fs)
    ex=' ¦ '.join((f.get('title') or f['name'])[:40] for f in fs[:4])
    return (i,len(fs),round(tot/3600,1),ex)
with cf.ThreadPoolExecutor(16) as ex:
    for i,n,h,s in ex.map(files,list(ids)):
        k,t,d=ids[i]
        if n>=3 and re.search(r'نقشبند|naq|nak|طوبار|tob|tou|فشن|fash',t+i+s,re.I): print(f'R\t{k}\t{i}\t{n}\t{h}\t{d}\t{t[:70]}\t{s[:160]}')
