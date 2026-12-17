import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['title:(الحصري) AND title:(ورش)','title:(الحصرى) AND title:(ورش)','title:(husary) AND title:(warsh)','title:(hussary) AND title:(warsh)','title:(husari) AND title:(warsh)','title:(hosary) AND title:(warsh)','title:(alhusary)','title:(husary) AND title:(murattal)','title:(الحصري) AND title:(مرتل)','title:(الحصري) AND title:(الإذاعة)','title:(الحصري) AND title:(الاذاعة)','title:(الحصرى) AND title:(مرتل)','title:(hussary)','title:(husary)','title:(al-husary)','title:(hosary)','title:(husari)']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q+' AND mediatype:audio'),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',150),('output','json')])
    r=(get(u) or {}).get('response',{}); print('Q',q,r.get('numFound'))
    for x in r.get('docs',[]): ids.setdefault(x['identifier'],(str(x.get('title')),x.get('downloads',0)))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=sorted([f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.mp3$',f['name'],re.I)],key=lambda f:f['name'])
    return i,m,fs
with cf.ThreadPoolExecutor(16) as ex:
    for i,m,fs in ex.map(files,list(ids)):
        if len(fs)<60: continue
        t,dl=ids[i]
        L=[float(f.get('length') or 0) for f in fs]
        kb=sorted(set(round(int(f['size'])*8/float(f['length'])/1000) for f in fs if f.get('size') and f.get('length') and float(f['length'])>0))
        desc=re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(m.get('description',''))))[:300]
        bq=[f.get('length') for f in fs if re.search(r'(^|/|\D)002(\D|$)|البقرة|Baqar',f['name'])][:1]
        print(f'R\t{len(fs)}\t{dl}\t{i}\t{t[:90]}\th={round(sum(L)/3600,1)}\tkbps={kb[:2]}..{kb[-1:]}\tbaqara={bq}\t{desc}')
        print('S\t'+i+'\t'+' | '.join(f'{f["name"][:45]}' for f in fs[:3]))
