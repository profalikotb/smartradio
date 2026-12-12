import json, re, urllib.request, urllib.parse, concurrent.futures as cf, subprocess
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['"الفردوس المفقود"','الفردوس المفقود','title:(الفردوس المفقود)','الفردوس المفقود مسلسل']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('rows',200),('output','json')])
    d=get(u)
    for x in (d or {}).get('response',{}).get('docs',[]): ids[x['identifier']]=str(x.get('title'))
for i,t in ids.items(): print('S\t'+i+'\t'+t[:150])
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return []
    return [(i,f['name'],f.get('title',''),f.get('length','')) for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for fl in ex.map(files,list(ids)):
        for it,n,t,l in fl:
            if 'فردوس' in n+t or 'فردوس' in ids[it]: print('F\t'+it+'\t'+str(l)+'\t'+n+'\t'+t)
for q in ['ytsearch20:المسلسل الإذاعي الفردوس المفقود','ytsearch10:الفردوس المفقود مسلسل اذاعي الحلقة']:
    print(subprocess.run(['yt-dlp','--flat-playlist','--print','Y\t%(id)s\t%(duration)s\t%(channel)s\t%(title)s',q],capture_output=True,text=True).stdout)
