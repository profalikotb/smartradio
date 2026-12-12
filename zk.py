import json, re, urllib.request, urllib.parse, concurrent.futures as cf, subprocess
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['"مع الذاكرين"','مع الذاكرين','title:(الذاكرين)','ma3a el zakereen','"مع الذاكرين" برنامج']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('rows',300),('output','json')])
    d=get(u)
    for x in (d or {}).get('response',{}).get('docs',[]): ids[x['identifier']]=str(x.get('title'))
for i,t in ids.items():
    if 'ذاكر' in t: print('S\t'+i+'\t'+t)
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return []
    return [(i,f['name'],f.get('title',''),f.get('length','')) for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for fl in ex.map(files,list(ids)):
        for it,n,t,l in fl:
            if 'ذاكر' in n+t or 'ذاكر' in ids[it]: print('F\t'+it+'\t'+str(l)+'\t'+n+'\t'+t)
out=subprocess.run(['yt-dlp','--flat-playlist','--print','Y\t%(id)s\t%(duration)s\t%(channel)s\t%(title)s','ytsearch20:برنامج مع الذاكرين','ytsearch10:مع الذاكرين إذاعة القرآن الكريم'],capture_output=True,text=True).stdout
print(out)
