import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
Q={'dahaa':['دهاء على الصحراء','دهاء علي الصحراء','دهاء','قناة السويس مسلسل','ديليسبس'],'asr':['عصر الحب','عصر الحب نجيب محفوظ'],'qosh':['قشتمر','قشتمر نجيب محفوظ']}
ids={}
for k,qs in Q.items():
    for q in qs:
        u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',200),('output','json')])
        d=get(u)
        for x in (d or {}).get('response',{}).get('docs',[]): ids.setdefault(x['identifier'],(k,str(x.get('title')),x.get('downloads',0)))
print('items',len(ids))
def files(i):
    d=get(f'https://archive.org/metadata/{i}')
    if not d: return (i,[])
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    return (i,fs)
out=[]
with cf.ThreadPoolExecutor(16) as ex:
    for i,fs in ex.map(files,list(ids)):
        k,t,d=ids[i]
        hit=[f for f in fs if re.search(r'دهاء|قشتمر|عصر الحب|سويس',f['name']+str(f.get('title','')))]
        print(f'R\t{k}\t{i}\t{len(fs)}\t{len(hit)}\t{d}\t{t[:80]}')
        for f in hit: print(f'F\t{i}\t{f.get("length","")}\t{f["name"]}')
