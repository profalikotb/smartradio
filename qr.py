import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
R={'ismail':['مصطفى إسماعيل','مصطفى اسماعيل','Mostafa Ismail','Mustafa Ismail'],
   'minshawi':['محمد صديق المنشاوي','المنشاوي مجود','Minshawi','Menshawy'],
   'basit':['عبد الباسط عبد الصمد','عبدالباسط مجود','Abdul Basit','AbdulBaset'],
   'husary':['محمود خليل الحصري','الحصري مجود','Husary','Hussary','Hosary'],
   'shoaisha':['أبو العينين شعيشع','ابو العينين شعيشع','شعيشع','Shoaisha','Sho3esha']}
ids={}
def search(args):
    k,q=args
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q+' AND mediatype:audio'),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',250),('sort[]','downloads desc'),('output','json')])
    d=get(u); return k,[(x['identifier'],str(x.get('title')),x.get('downloads',0)) for x in (d or {}).get('response',{}).get('docs',[])]
jobs=[(k,q) for k,qs in R.items() for q in qs]
with cf.ThreadPoolExecutor(10) as ex:
    for k,res in ex.map(search,jobs):
        for i,t,d in res: ids.setdefault(i,(k,t,d))
print('items',len(ids))
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return (i,0,0,'')
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    tot=sum(float(f.get('length') or 0) if re.match(r'^[\d.]+$',str(f.get('length',''))) else 0 for f in fs)
    ex=' ¦ '.join((f.get('title') or f['name'])[:45] for f in fs[:3])
    return (i,len(fs),round(tot/3600,1),ex)
top=sorted(ids,key=lambda i:-(ids[i][2] or 0))[:400]
with cf.ThreadPoolExecutor(16) as ex:
    for i,n,h,s in ex.map(files,top):
        k,t,d=ids[i]
        if n>=5 and h>=3: print(f'R\t{k}\t{i}\t{n}\t{h}\t{d}\t{t[:70]}\t{s[:150]}')
