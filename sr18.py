import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['المنشاوي الإذاعة المصرية','المنشاوى الاذاعة المصرية','المنشاوي مرتل الإذاعة','ختمة المنشاوي','المنشاوي ختمة','minshawi egyptian radio','minshawi radio','menshawy radio','Minshawi murattal','المنشاوي الاذاعه','منشاوي اذاعة القران الكريم','"Al-Minshawi" Quran radio Egypt']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','addeddate'),('fl[]','downloads'),('rows',100),('sort[]','addeddate desc'),('output','json')])
    r=(get(u) or {}).get('response',{}); print('Q',q,r.get('numFound'))
    for x in r.get('docs',[]): ids.setdefault(x['identifier'],(str(x.get('title')),x.get('addeddate',''),x.get('downloads',0)))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    return i,m,fs
with cf.ThreadPoolExecutor(16) as ex:
    for i,m,fs in ex.map(files,list(ids)):
        t,ad,dl=ids[i]
        desc=re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(m.get('description',''))))[:200]
        print(f'R\t{len(fs)}\t{ad[:10]}\t{dl}\t{i}\t{m.get("uploader","")}\t{t[:80]}\t{desc}')
        if 8<=len(fs): print('S\t'+i+'\t'+' | '.join(f['name'][:50] for f in fs[:4]))
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--print','%(id)s\t%(playlist_count)s\t%(duration)s\t%(channel)s\t%(title)s',arg],capture_output=True,text=True,timeout=300)
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('المنشاوي'),'EGsearch')
yt('https://www.youtube.com/results?search_query='+urllib.parse.quote('ختمة المنشاوي الإذاعة المصرية')+'&sp=EgIQAw%253D%253D','PL')
yt('ytsearch20:ختمة المنشاوي المرتلة الإذاعة المصرية','S')
