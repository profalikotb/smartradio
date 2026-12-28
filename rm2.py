import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'p'}),timeout=t))
    except Exception: return None
ids=set()
for q in ['"أولو العزم"','"اولو العزم"','"زمزم والفداء"','"أولو العزم" أبوطالب','"أولو العزم" أبو طالب']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('rows',300),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): ids.add(x['identifier'])
SONGS=['Album_Ramadan.Old.Songs','Sama3almelouk_yahoo_20160518','Sama3almelouk_yahoo_20160518_1125','mp-3-320-k_202309','aho-geh-ya-welad_202404','el-kahka-om-sokkar','el-shams-nazla-arousa-methaneya','m-4-a-128-k_202309','20250207_20250207_1204','ramadan_zaman']
def one(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a)$',f['name'],re.I)]
    return i,m,fs
with cf.ThreadPoolExecutor(16) as ex:
    for i,m,fs in ex.map(one,sorted(ids)+SONGS):
        t=str(m.get('title'));desc=re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' | ',str(m.get('description',''))))[:400]
        kind='S' if i in SONGS else 'O'
        if kind=='O' and not re.search(r'العزم|زمزم',t): continue
        print(f'I\t{kind}\t{i}\t{m.get("uploader","")}\t{m.get("date","")}\t{t[:120]}\t{desc}')
        for f in fs: print(f'F\t{kind}\t{i}\t{f.get("length","")}\t{f["name"]}\t{str(f.get("title",""))[:80]}')
