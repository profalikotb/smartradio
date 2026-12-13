import json, re, urllib.request, urllib.parse, subprocess
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception as e: return None
for i in ['06-18_202404','01-18_202602','www.arabp-2p.net_20240612','naguib-mahfouz-asr-al-hob','moharram1000_gmail_20171106_0929','20200512_20200512_2209','Heliopolis1957_gmail_20180607_2143']:
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{}); fs=[f for f in d.get('files',[]) if f.get('source')=='original']
    print('I',i,m.get('mediatype'),str(m.get('title'))[:60],len(fs),'|',str(m.get('description'))[:200].replace('\n',' '))
    for f in fs[:400]:
        if i!='www.arabp-2p.net_20240612' or re.search(r'دهاء|قشتمر|عصر الحب|سويس',f['name']): print('  F',f.get('length',''),f.get('format',''),f['name'][:140])
# more archive queries
for q in ['title:(قشتمر)','قشتمر','title:(دهاء)','"على الصحراء"','"علي الصحراء"','title:(عصر الحب) AND mediatype:(audio OR movies)','ديلسبس','دليسبس','"حفر قناة السويس"']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','mediatype'),('rows',50),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): print('Q',q,'\t',x['identifier'],x.get('mediatype'),str(x.get('title'))[:80])
for q in ['مسلسل دهاء على الصحراء','مسلسل إذاعي دهاء على الصحراء','مسلسل عصر الحب نجيب محفوظ','مسلسل إذاعي عصر الحب','مسلسل قشتمر نجيب محفوظ','مسلسل إذاعي قشتمر']:
    r=subprocess.run(['yt-dlp','--flat-playlist','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s',f'ytsearch15:{q}'],capture_output=True,text=True,timeout=120)
    for l in r.stdout.splitlines(): print('Y',q,'\t',l)
    if r.returncode: print('YERR',r.stderr[-300:])
