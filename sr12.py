import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
d=get('https://archive.org/metadata/moharram1965_gmail_26')
print('DESC', re.sub(r'<[^>]+>',' ',str(d['metadata'].get('description')))[:1500])
ids={}
QS=['uploader:moharram1965@gmail.com AND (ديني OR دينية OR رمضان OR النبي OR المولد OR ابتهال OR تواشيح OR الحج)',
'uploader:abdelrehimmansour@gmail.com',
'"سماعي للطرب العربي"','"سماعى للطرب"','"sama3y"','"منتدى سماعي"','"موقع سماعي"','description:(سماعي) AND (دينية OR ديني OR النبي)',
'(title:(الدينية) OR title:(دينيه) OR title:(دينية)) AND mediatype:audio',
'title:(تواشيح) AND mediatype:audio','title:(المولد النبوي) AND mediatype:audio','title:(أغاني رمضان) AND mediatype:audio','title:(الكحلاوي)','title:(مدائح نبوية) AND mediatype:audio']
for q in QS:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('fl[]','uploader'),('rows',400),('output','json')])
    r=(get(u) or {}).get('response',{})
    print('Q',q,r.get('numFound'))
    for x in r.get('docs',[]): ids.setdefault(x['identifier'],(q,str(x.get('title')),x.get('downloads',0),x.get('uploader','')))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    return i,[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for i,fs in ex.map(files,list(ids)):
        q,t,dl,up=ids[i]
        print(f'R\t{len(fs)}\t{dl}\t{i}\t{up}\t{t[:100]}\t{q[:40]}')
        for f in fs[:300]: print(f'F\t{i}\t{f.get("length","")}\t{f["name"][:160]}\t{str(f.get("title",""))[:70]}')
