import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['عجبي','عجبى','"مش معقول"','حسن عابدين','عجبي حسن عابدين','مش معقول حسن عابدين','agaby']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','mediatype'),('rows',100),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): ids.setdefault(x['identifier'],(q,x.get('mediatype'),str(x.get('title'))))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    return i,[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg|mp4)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for i,fs in ex.map(files,list(ids)):
        q,mt,t=ids[i]
        hit=[f for f in fs if re.search(r'عجب|معقول|عابدين',f['name']+str(f.get('title','')))]
        if hit or re.search(r'عجب|معقول|عابدين',t): print(f'R\t{q}\t{i}\t{mt}\t{len(fs)}\t{len(hit)}\t{t[:80]}')
        for f in hit[:80]: print(f'F\t{i}\t{f.get("length","")}\t{f["name"][:150]}')
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s',arg],capture_output=True,text=True,timeout=240)
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
for q in ['المسلسل الإذاعي عجبي حسن عابدين','المسلسل الإذاعي مش معقول حسن عابدين','عجبي حسن عابدين الحلقة','مش معقول حسن عابدين الحلقة']:
    yt('ytsearch30:'+q,q)
for q in ['عجبي حسن عابدين','مش معقول حسن عابدين']:
    yt('https://www.youtube.com/results?search_query='+urllib.parse.quote(q)+'&sp=EgIQAw%253D%253D','PL '+q)
