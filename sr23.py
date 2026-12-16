import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
T={'afrah_ramadan':['أفراح رمضان','افراح رمضان'],'mayssa':['مايسة','على حافة البادية'],'ibn_masr':['ابن مصر'],'hashem':['هاشم وروجية','هاشم وروجيه'],'fagr':['فجر جديد'],'farhet_ommal':['فرحة العمال','فرحه العمال'],'ayam_ezz':['أيام العز','ايام العز'],'aziza':['عزيزة ويونس','عزيزه ويونس'],'set_eldar':['ست الدار'],'om_ezaat':['أم الإذاعات','ام الاذاعات'],'leila':['ليلة من ألف ليلة','ليله من الف ليله'],'mawsem':['موسم العز'],'tedallo':['وتضلوا بخير','تضلوا بخير'],'qalaa':['أوبريت القلعة','اوبريت القلعه'],'shallal':['أوبريت الشلال','اوبريت الشلال'],'homar':['حمار شهاب الدين'],'fart':['فرط الرمان']}
KW='|'.join(re.escape(x.replace('أوبريت ','').replace('اوبريت ','')) for v in T.values() for x in v)
ids={}
for k,qs in T.items():
    for q in qs:
        u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',f'"{q}"'),('fl[]','identifier'),('fl[]','title'),('rows',60),('output','json')])
        for x in ((get(u) or {}).get('response',{}).get('docs',[])): ids.setdefault(x['identifier'],(k,str(x.get('title'))))
print('items',len(ids))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    return i,m,[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for i,m,fs in ex.map(files,list(ids)):
        k,t=ids[i]
        hit=[f for f in fs if re.search(KW,f['name']+' '+str(f.get('title','')))]
        if len(fs)<=3: hit=fs
        desc=re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(m.get('description',''))))[:220]
        print(f'R\t{k}\t{i}\t{len(fs)}\t{t[:80]}\t{desc}')
        for f in hit[:10]: print(f'F\t{k}\t{i}\t{f.get("length","")}\t{f["name"][:140]}')
def yt(q,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s','ytsearch6:'+q],capture_output=True,text=True,timeout=200)
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
for k,qs in T.items(): yt(('أوبريت ' if 'وبريت' not in qs[0] else '')+qs[0]+' إذاعي',k)
