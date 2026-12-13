import json, re, urllib.request, urllib.parse, subprocess
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception as e: return None
for q in ['"دماء على الصحراء"','"دماء علي الصحراء"','دماء الصحراء مسلسل','title:(قشتمر) AND mediatype:audio','title:(عصر الحب) AND mediatype:audio']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','mediatype'),('rows',50),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): print('Q',q,'\t',x['identifier'],x.get('mediatype'),str(x.get('title'))[:80])
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--print','%(id)s\t%(duration)s\t%(channel)s\t%(channel_id)s\t%(title)s',arg],capture_output=True,text=True,timeout=240)
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
    if r.returncode: print('YERR',tag,r.stderr[-300:])
yt('ytsearch40:دماء على الصحراء مسلسل إذاعي','dima')
yt('ytsearch80:المسلسل الإذاعي قُشْتُمر الحلقة','qosh')
yt('ytsearch60:المسلسل الإذاعي عصر الحب الحلقة من 30','asr')
for q in ['قشتمر المسلسل الإذاعي','عصر الحب المسلسل الإذاعي','دماء على الصحراء']:
    yt('https://www.youtube.com/results?search_query='+urllib.parse.quote(q)+'&sp=EgIQAw%253D%253D','PL '+q)
