import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'p'}),timeout=t))
    except Exception: return None
ids={}
QS=['"أولو العزم"','"اولو العزم"','"أولي العزم"','"اولى العزم"','olo al azm','"وحوي يا وحوي"','"وحوى يا وحوى"','"مرحب شهر الصوم"','"أهو جه يا ولاد"','"اهو جه يا ولاد"','"افرحوا يا بنات"','"لسه بدري يا شهر الصيام"','"تم البدر بدري"','"حالو يا حالو"','"أغاني رمضان"','"اغاني رمضان"','"أغانى رمضان"','"اغانى رمضان"','"رمضان كريم" أغنية','"ramadan songs" egypt']
for q in QS:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('rows',80),('output','json')])
    r=(get(u) or {}).get('response',{}); print('Q',q,r.get('numFound'))
    for x in r.get('docs',[]): ids.setdefault(x['identifier'],(q,str(x.get('title'))))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    return i,m,[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for i,m,fs in ex.map(files,list(ids)):
        q,t=ids[i]
        if not fs: continue
        desc=re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(m.get('description',''))))[:200]
        print(f'R\t{len(fs)}\t{i}\t{t[:90]}\t{q}\t{desc}')
        for f in fs[:150]: print(f'F\t{i}\t{f.get("length","")}\t{f["name"][:140]}')
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s',arg],capture_output=True,text=True,timeout=400)
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
yt('ytsearch25:مسلسل أولو العزم الإذاعي','olo')
yt('https://www.youtube.com/results?search_query='+urllib.parse.quote('مسلسل أولو العزم')+'&sp=EgIQAw%253D%253D','oloPL')
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('أولو العزم'),'EGolo')
