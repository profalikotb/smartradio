import json, re, urllib.request, urllib.parse, concurrent.futures as cf
G=json.load(open('ghinaa.json'))
def norm(t):
    t=re.sub(r'[ً-ْـ]','',t); t=re.sub('[أإآٱ]','ا',t).replace('ة','ه').replace('ى','ي')
    t=re.sub(r'[_\-.()\[\]،,׃:|]+',' ',t); return re.sub(r'\s+',' ',t).strip().lower()
def get(u,t=40):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception as e: return None
def search(q,rows=60):
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('rows',rows),('output','json')])
    d=get(u,60); return [x['identifier'] for x in (d or {}).get('response',{}).get('docs',[])]
qs=[]
for g in G:
    c=re.sub(r'[ً-ْ]','',g['core'])
    qs.append(f'"{c}" AND mediatype:audio AND (اوبريت OR أوبريت OR غنائية OR غنائي OR الغنائي OR الغنائية OR اوبريتات OR أوبريتات OR الاذاعة OR الإذاعة OR صورة)')
    qs.append(f'title:("{c}") AND mediatype:audio')
for q in ['اوبريتات اذاعية','أوبريتات إذاعية','البرنامج الغنائي','البرامج الغنائية','صور غنائية','الصور الغنائية','الأوبريت الغنائي','اوبريت غنائي','أوبريتات','اوبريتات','صورة غنائية']:
    qs.append(f'({q}) AND mediatype:audio')
ids=set()
with cf.ThreadPoolExecutor(12) as ex:
    for r in ex.map(search,qs): ids.update(r)
print('items',len(ids),flush=True)
cores=[(g,norm(g['core'])) for g in G]
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return []
    return [(i,f['name'],f.get('title',''),float(f.get('length') or 0) if re.match(r'^[\d.]+$',str(f.get('length',''))) else 0) for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
hits=[]
with cf.ThreadPoolExecutor(16) as ex:
    for fl in ex.map(files,sorted(ids)):
        for it,n,t,l in fl:
            h=norm(n+' '+t)
            for g,c in cores:
                if len(c)>=3 and (' '+c+' ' in ' '+h+' ' or (len(c)>=6 and c in h)):
                    hits.append({'core':g['core'],'ytmin':g['min'],'item':it,'file':n,'title':t,'len':l})
for x in hits: print('H\t'+'\t'.join(str(x[k]) for k in ['core','ytmin','len','item','file','title']))
