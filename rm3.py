import subprocess, urllib.request, urllib.parse, json, concurrent.futures as cf
def h(u): return subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','40','-w','%{http_code}',u],capture_output=True,text=True).stdout
us=open('urls.txt').read().split()
with cf.ThreadPoolExecutor(16) as ex:
    for u,c in zip(us,ex.map(h,us)):
        if c!='206': print('BADH',c,u)
print('HDONE',len(us))
r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s','https://www.youtube.com/@RadioMaspero/search?query='+urllib.parse.quote('أولو العزم')],capture_output=True,text=True,timeout=300)
for l in r.stdout.splitlines():
    if 'العزم' in l: print('Y',l)
for i in ['dSTpfXe2e8M','pAJCE731Hqw']:
    try: print('OE',i,json.load(urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20))['title'])
    except Exception as e: print('OEBAD',i,e)
