import json, re, urllib.request, urllib.parse, subprocess
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
for i in ['20201127_20201127_2033','puppet-show-shihab-el-dins-donkey-arabic','1312017_20170114_2311','689043','348709','57894']:
    d=get(f'https://archive.org/metadata/{i}') or {}
    print('M',i,re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(d.get('metadata',{}).get('description',''))))[:500])
    for f in d.get('files',[]):
        if f.get('format') not in ('Metadata','Item Tile','JPEG Thumb','Thumbnail','Archive BitTorrent','PNG','JSON','Text'): print('F',i,f.get('source'),f.get('format'),f.get('length'),f['name'][:120])
for i in ['kHhCjrQlODc','KUd20k3PTXw','DXZTQ82u3O4','2uczALncxRQ','S5zheGRNGrs','igyQnjg5998','f5HrA_hs_rc']:
    try: print('OE ok',i,json.load(urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20))['title'][:90])
    except Exception as e: print('OE bad',i,e)
for q in ['أوبريت هاشم وروجية','أوبريت فرحة العمال','أوبريت أم الإذاعات','أوبريت القلعة إذاعة','أوبريت الشلال إذاعي','أوبريت وتضلوا بخير','أوبريت ابن مصر إذاعي','أوبريت أيام العز إذاعي','أوبريت فجر جديد شادية','الأوبريت الإذاعي ليلة من ألف ليلة']:
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s','ytsearch10:'+q],capture_output=True,text=True,timeout=200)
    for l in r.stdout.splitlines(): print('Y',q,'\t',l)
