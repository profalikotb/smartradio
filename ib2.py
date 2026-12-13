import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids=set(['20230816_20230816_1516','Sheikh-Sayed-Al-Naqshbandi-Ibtihalat','ibtihalat-nasr-el-din-tobar-radio','nasr-el-din-tobar','nasr-el-din-tobar_202209','20251201_20251201_0114','Sheikh-Taha-Al-Fashni-Ibtihalat'])
for q in ['title:(ابتهالات) AND (النقشبندي OR النقشبندى OR طوبار OR الفشني OR الفشنى)','title:(ابتهالات النقشبندي)','title:(النقشبندى)','title:("سيد النقشبندي")','title:(طوبار)','title:(الفشني) AND title:(ابتهال*)','Naqshbandi ibtihalat','Nakshabandi ibtihalat','sayed naqshabandi','Sayed Al Naqshabandi']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('rows',200),('output','json')])
    d=get(u); ids.update(x['identifier'] for x in (d or {}).get('response',{}).get('docs',[]))
print('items',len(ids))
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return []
    t=str((d.get('metadata') or {}).get('title',''))
    return [(i,t,f['name'],str(f.get('title','')),str(f.get('length',''))) for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for fl in ex.map(files,sorted(ids)):
        for i,t,n,ft,l in fl:
            if re.search(r'نقشبند|طوبار|فشن|naqsh|naksh|tobar|fashn|ابتهال',t+n+ft+i,re.I): print('F\t'+i+'\t'+l+'\t'+n+'\t'+ft+'\t'+t[:60])
