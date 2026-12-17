import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q','"نسخة الإذاعة بدون صدى مرتل محمود علي البنا"'),('fl[]','identifier'),('fl[]','title'),('rows',300),('output','json')])
docs=get(u)['response']['docs']
def one(x):
    d=get('https://archive.org/metadata/'+x['identifier']) or {}
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and f['name'].lower().endswith('.mp3')]
    out=[]
    for f in fs:
        url='https://archive.org/download/'+x['identifier']+'/'+urllib.parse.quote(f['name'])
        c=subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','40','-w','%{http_code}',url],capture_output=True,text=True).stdout
        out.append(f'L\t{x["identifier"]}\t{f["name"]}\t{f.get("length")}\t{f.get("size")}\t{c}\t{x["title"]}')
    return out or [f'E\t{x["identifier"]}\t{x["title"]}']
with cf.ThreadPoolExecutor(12) as ex:
    for o in ex.map(one,docs):
        for l in o: print(l)
