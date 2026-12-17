import subprocess, json, urllib.request, urllib.parse, re
r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(title)s','https://www.youtube.com/playlist?list=PLU-ZPntr7Kxb1zV9RhVX4bb6j82xxZCem'],capture_output=True,text=True,timeout=600)
L=r.stdout.splitlines(); print('YC',len(L))
bad=0
for l in L:
    print('Y',l); i=l.split('\t')[0]
    try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20)
    except Exception: bad+=1; print('BAD',i)
print('BADN',bad)
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
for i in ['9ol-wa-la-ta9ol','kol_wala_takol','20250408_20250408_2036','20260305_20260305_2317','2_20260305_20260305_2318','samir_cat0304_yahoo_20160314','20250509_20250509_2141','elshandawily2809']:
    d=get('https://archive.org/metadata/'+i) or {}
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a)$',f['name'],re.I)]
    print('A',i,d.get('metadata',{}).get('mediatype'),len(fs),re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(d.get('metadata',{}).get('description',''))))[:200],[(f['name'][:60],f.get('length')) for f in fs[:3]])
