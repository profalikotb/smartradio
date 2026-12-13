import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['title:("مش معقول")','"مش معقول" AND creator:*','title:(عجبي) AND mediatype:audio','title:(عجبى) AND mediatype:audio','"حسن عابدين" AND mediatype:audio','"خيرية أحمد"','uploader:hazem* AND "حسن عابدين"']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('rows',300),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): ids.setdefault(x['identifier'],str(x.get('title')))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    return i,d.get('metadata',{}).get('uploader',''),[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for i,up,fs in ex.map(files,list(ids)):
        hit=[f for f in fs if re.search(r'عجب|معقول',f['name']+str(f.get('title','')))]
        if hit: print(f'R\t{i}\t{up}\t{len(fs)}\t{len(hit)}\t{ids[i][:80]}')
        for f in hit[:200]: print(f'F\t{i}\t{f.get("length","")}\t{f["name"][:150]}')
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--print','%(id)s\t%(duration)s\t%(channel)s\t%(channel_id)s\t%(title)s',arg],capture_output=True,text=True,timeout=300)
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
    if r.returncode: print('YERR',tag,r.stderr[-200:])
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('عجبي'),'EG-agaby')
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('مش معقول'),'EG-mesh')
yt('ytsearch60:كنوز الإذاعة والتليفزيون عجبي حسن عابدين خيرية أحمد','KZ-agaby')
yt('ytsearch40:مش معقول حسن عابدين خيرية أحمد الإذاعة المصرية','mesh2')
