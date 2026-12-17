import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
IT=['30_20261101_202611','moharramsalaheldin','1z3_202611hddllh','samy_tahawy_qulwalataqul_jawad','LisanALarab','1312019_20190114_0422','loghtonaalgmela','carmen1','AmeenNakhlaJan222013','LoghatonaAlgameela']
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=sorted([f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a)$',f['name'],re.I)],key=lambda f:f['name'])
    return i,m,fs
with cf.ThreadPoolExecutor(10) as ex:
    for i,m,fs in ex.map(files,IT):
        print('M',i,len(fs),re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' | ',str(m.get('description',''))))[:1500])
        for f in fs: print(f'F\t{i}\t{f.get("length","")}\t{f["name"]}\t{str(f.get("title",""))[:80]}')
ids={}
for q in ['ديوان العرب صوت العرب','ديوان العرب إذاعة','ديوان العرب برنامج','ديوان العرب فاروق','title:(ديوان) AND title:(العرب)']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('rows',100),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): ids.setdefault(x['identifier'],str(x.get('title')))
for i,t in ids.items(): print('D',i,t[:120])
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s',arg],capture_output=True,text=True,timeout=300)
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
for q in ['برنامج ديوان العرب صوت العرب','ديوان العرب إذاعة صوت العرب','برنامج قل ولا تقل الإذاعة المصرية','برنامج لسان العرب صوت العرب فراج الطيب','قول على قول حسن الكرمي']:
    yt('ytsearch12:'+q,q)
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('ديوان العرب'),'EG diwan')
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('قل ولا تقل'),'EG qul')
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('لسان العرب'),'EG lisan')
