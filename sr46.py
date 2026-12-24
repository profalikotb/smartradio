import subprocess, json, urllib.request, urllib.parse
def yt(arg,tag,n=None):
    cmd=['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(playlist_count)s\t%(title)s']
    r=subprocess.run(cmd+[arg],capture_output=True,text=True,timeout=600)
    L=r.stdout.splitlines(); print('YC',tag,len(L))
    for l in L[:n or 999]: print('Y',tag,'\t',l)
yt('https://www.youtube.com/results?search_query='+urllib.parse.quote('الكاميرا الخفية حسين الإمام')+'&sp=EgIQAw%253D%253D','PL',20)
yt('ytsearch40:الكاميرا الخفية حسين الإمام','S')
yt('ytsearch20:الكاميرا الخفية حسين الامام ماسبيرو زمان','MZ')
yt('ytsearch15:الكاميرا الخفية حسين الإمام الحلقة كاملة','F')
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'p'}),timeout=t))
    except Exception: return None
for q in ['الكاميرا الخفية حسين الإمام','الكاميرا الخفية حسين الامام','الكاميرا الخفية']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','mediatype'),('rows',50),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): print('A',x['identifier'],x.get('mediatype'),str(x.get('title'))[:100])
