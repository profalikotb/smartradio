import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
qs=['identifier:*uP_bY_mUSLEm* AND (title:(تلاوات) OR title:(تلاوة) OR title:(القارئ) OR title:(الشيخ))',
    'title:("مصطفى إسماعيل") AND mediatype:audio','title:("مصطفى اسماعيل") AND mediatype:audio','title:("Mustafa Ismail") AND mediatype:audio','title:("Moustafa Ismail")',
    'title:("عبد الباسط") AND (title:(تلاوات) OR title:(حفلات) OR title:(نوادر) OR title:(نادرة) OR title:(خارجية))','title:("عبدالباسط") AND (title:(تلاوات) OR title:(حفلات) OR title:(نوادر))',
    'title:("الحصري") AND (title:(تلاوات) OR title:(حفلات) OR title:(نوادر) OR title:(مجود) OR title:(المجود))',
    'title:("المنشاوي") AND (title:(تلاوات) OR title:(حفلات) OR title:(نوادر))','title:("شعيشع")']
ids={}
for q in qs:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',400),('output','json')])
    d=get(u)
    for x in (d or {}).get('response',{}).get('docs',[]): ids[x['identifier']]=(str(x.get('title')),x.get('downloads',0))
print('items',len(ids))
pat=re.compile(r'إسماعيل|اسماعيل|ismail|عبد ?الباسط|basit|baset|الحصر[يى]|husar|hosar|hussar|المنشاو|minsha|mencha|minchaoui|شعيشع|chiichaa|shoaisha|abou_il',re.I)
cand=[i for i,(t,d) in ids.items() if pat.search(t+' '+i)]
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return (i,0,0,'')
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    tot=sum(float(f.get('length') or 0) if re.match(r'^[\d.]+$',str(f.get('length',''))) else 0 for f in fs)
    ex=' ¦ '.join((f.get('title') or f['name'])[:40] for f in fs[:3])
    return (i,len(fs),round(tot/3600,1),ex)
with cf.ThreadPoolExecutor(16) as ex:
    for i,n,h,s in ex.map(files,cand):
        t,d=ids[i]
        if n>=8 and h>=4: print(f'R\t{i}\t{n}\t{h}\t{d}\t{t[:80]}\t{s[:130]}')
