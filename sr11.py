import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
QS=['"أغاني دينية"','"اغاني دينية"','"الأغاني الدينية"','"اغانى دينية"','"أغانى دينية"','"الاغاني الدينية"','"اغاني دينيه"','sama3y','سماعي','"سماعي للطرب"','"أرشيف الإذاعة" دينية','"قصائد دينية"','"أناشيد دينية" مصر','"ديني" AND subject:(إذاعة)','"البرنامج العام" دينية','"أغنية دينية"','"اغنية دينية"','religious egyptian songs','"islamic songs" egypt classic']
for q in QS:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','mediatype'),('fl[]','downloads'),('rows',200),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])):
        if x.get('mediatype') in ('audio','etree',None): ids.setdefault(x['identifier'],(q,str(x.get('title')),x.get('downloads',0)))
print('items',len(ids))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    return i,m.get('uploader',''),str(m.get('description',''))[:150].replace('\n',' '),fs
with cf.ThreadPoolExecutor(16) as ex:
    for i,up,desc,fs in ex.map(files,list(ids)):
        q,t,dl=ids[i]
        print(f'R\t{len(fs)}\t{dl}\t{i}\t{up}\t{t[:90]}\t{q}\t{desc}')
        for f in fs: print(f'F\t{i}\t{f.get("length","")}\t{f["name"][:160]}\t{str(f.get("title",""))[:60]}\t{str(f.get("artist",""))[:40]}')
