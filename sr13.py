import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q','uploader:abdelrehimmansour@gmail.com'),('fl[]','identifier'),('fl[]','title'),('fl[]','subject'),('rows',2000),('output','json')])
docs=(get(u,120) or {}).get('response',{}).get('docs',[])
print('N',len(docs))
for x in docs: print('A\t'+x['identifier']+'\t'+str(x.get('title'))+'\t'+str(x.get('subject'))[:80])
ITEMS=['Ebtehalat_Ramadan','Haliem','moharram1000_gmail_20170727','moharram1000_gmail_6.84','55._20211116']
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    return i,d.get('metadata',{}),[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(8) as ex:
    for i,m,fs in ex.map(files,ITEMS):
        print('M',i,re.sub(r'<[^>]+>',' ',str(m.get('description')))[:300])
        for f in fs: print(f'F\t{i}\t{f.get("length","")}\t{f["name"][:160]}\t{str(f.get("title",""))[:70]}')
