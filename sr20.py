import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['المفقود المنشاوي','"1967" المنشاوي','المرتل الجديد المنشاوي','المنشاوي النسخة الجديدة','ختمة المنشاوي الجديدة','minshawi 1967','minshawi lost','minshawi new murattal','منشاوي 1967','المنشاوى المفقود','addeddate:[2026-06-01 TO 2026-12-31] AND (المنشاوي OR المنشاوى OR minshawi OR menshawy OR minshawy)']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','addeddate'),('rows',200),('output','json')])
    r=(get(u) or {}).get('response',{}); print('Q',q,r.get('numFound'))
    for x in r.get('docs',[]): ids.setdefault(x['identifier'],(str(x.get('title')),x.get('addeddate','')))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    fs=[f for f in d.get('files',[]) if re.search(r'\.(mp3|m4a)$',f['name'],re.I) and f.get('source')=='original']
    return i,fs
with cf.ThreadPoolExecutor(16) as ex:
    for i,fs in ex.map(files,list(ids)):
        t,ad=ids[i]
        if ad>='2026-05': 
            kb=[round(int(f['size'])*8/float(f['length'])/1000) for f in fs if f.get('size') and f.get('length') and float(f['length'])>0]
            print(f'R\t{len(fs)}\t{ad[:10]}\t{i}\t{t[:90]}\tkbps={sorted(set(kb))[:5]}\t'+' | '.join(f['name'][:40] for f in fs[:3]))
def yt(arg,tag,n=None):
    cmd=['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s']
    if n: cmd+=['--playlist-end',str(n)]
    r=subprocess.run(cmd+[arg],capture_output=True,text=True,timeout=300)
    L=r.stdout.splitlines(); print('YC',tag,len(L))
    for l in L[:n or 400]: print('Y',tag,'\t',l)
for pl,tag in [('PL3N_tO9MNZ1jAFL2LDwXdIfnwBtzgWfB_','nawader'),('PLxBIReSk8J3SG-x8NwhoWVPePZVGjOBbL','islamragab'),('PLMOloA6pqL_7X7WTaDdk9OHHheN-tJQ2I','skytweets'),('PL6VXKqWv4lSaKPOkuSPnJpKMUahPyOaPr','abbouda'),('PLn9KQ4diImdGMfk_66Gi29S42jpB0CoRg','fabasharnahom')]:
    yt('https://www.youtube.com/playlist?list='+pl,tag,6)
for q in ['ختمة المنشاوي الجديدة إذاعة القرآن الكريم','المصحف المرتل الجديد المنشاوي 1967 سورة البقرة','الهيئة الوطنية للإعلام المنشاوي ختمة مرتلة']:
    yt('ytsearch15:'+q,'S '+q,15)
