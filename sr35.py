import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
T={'qawl':['"قول على قول"','"قول علي قول"','qawl ala qawl','حسن الكرمي'],'qul':['"قل ولا تقل"','"قل و لا تقل"','"قل ولاتقل"'],'lisan':['"لسان العرب" صوت العرب','"لسان العرب" إذاعة','"لسان العرب" برنامج'],'diwan':['"ديوان العرب"'],'lughatuna':['"لغتنا الجميلة"','فاروق شوشة']}
ids={}
for k,qs in T.items():
    for q in qs:
        u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',200),('output','json')])
        r=(get(u) or {}).get('response',{}); print('Q',q,r.get('numFound'))
        for x in r.get('docs',[]): ids.setdefault(x['identifier'],(k,str(x.get('title')),x.get('downloads',0)))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    return i,m,fs
KW=r'قول على قول|قول علي قول|قل ولا ?تقل|قل و ?لا ?تقل|لسان العرب|ديوان العرب|لغتنا الجميلة|qawl|kawl'
with cf.ThreadPoolExecutor(16) as ex:
    for i,m,fs in ex.map(files,list(ids)):
        k,t,dl=ids[i]
        if not fs: continue
        hit=[f for f in fs if re.search(KW,f['name']+' '+str(f.get('title','')),re.I)] or (fs if re.search(KW,t,re.I) else [])
        if not hit: continue
        desc=re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(m.get('description',''))))[:200]
        print(f'R\t{k}\t{len(fs)}\t{len(hit)}\t{dl}\t{i}\t{m.get("uploader","")}\t{t[:90]}\t{desc}')
        for f in hit[:4]: print(f'F\t{k}\t{i}\t{f.get("length","")}\t{f["name"][:120]}')
