import subprocess, urllib.parse, urllib.request, json, concurrent.futures as cf
def oe(i):
    try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20); return i,'ok'
    except Exception as e: return i,str(e)[:40]
with cf.ThreadPoolExecutor(8) as ex:
    for i,s in ex.map(oe,open('ids.txt').read().split()): 
        if s!='ok': print('BAD',i,s)
print('OEDONE')
r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s','ytsearch30:عبدالكريم العنزي قول على قول حسن الكرمي'],capture_output=True,text=True,timeout=300)
for l in r.stdout.splitlines(): print('Y',l)
