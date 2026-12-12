import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids=set('04._20211116 moharram1000_gmail_20170925 moharram1000_gmail_20170925_1542 moharram1000_gmail_20170925_1609 moharram1000_gmail_20170925_1757 moharram1000_gmail_20170925_1850 moharram1000_gmail_20171004_1814 moharram1000_gmail_20170730_0923 moharram1000_gmail_20170730_0955'.split())
for q in ['"البرنامج الغنائي"','"الصورة الغنائية"','"الأوبريت الغنائي"','"البرامج الغنائية"','"الصور الغنائية"','"الأوبريتات الغنائية"','uploader:moharram1000@gmail.com AND (غنائي OR غنائية OR أوبريت)']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('rows',300),('output','json')])
    d=get(u); ids.update(x['identifier'] for x in (d or {}).get('response',{}).get('docs',[]))
print('items',len(ids))
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return []
    return [(i,(d.get('metadata') or {}).get('title',''),f['name'],f.get('length','')) for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
with cf.ThreadPoolExecutor(16) as ex:
    for fl in ex.map(files,sorted(ids)):
        for it,t,n,l in fl:
            if re.search(r'الغنائي|الغنائية|أوبريت|اوبريت|الشعبية׃|الملحمة',n): print('F\t'+it+'\t'+str(l)+'\t'+n)
