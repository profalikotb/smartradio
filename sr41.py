import subprocess, json, urllib.request, urllib.parse, re
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(title)s',arg],capture_output=True,text=True,timeout=1500)
    L=r.stdout.splitlines(); print('YC',tag,len(L),r.stderr[-200:] if r.returncode else '')
    for l in L:
        if re.search(r'قل ولا ?تقل|Say,? (and )?(Do not|Don.t)',l,re.I): print('Y',tag,'\t',l)
for tab in ['videos','shorts','playlists']:
    yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/'+tab,tab)
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
for q in ['"قل ولا تقل"','قل ولا تقل الإذاعة','قل ولا تقل البرنامج العام','title:(قل ولا تقل)']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('rows',100),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): print('A',x['identifier'],str(x.get('title'))[:120])
