import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['الحصري ورش','الحصرى ورش','husary warsh','hussary warsh','husari warsh','الحصري حفص مرتل','الحصري مرتل الإذاعة','husary murattal','hussary murattal','al-husary hafs','الحصري المصحف المرتل','الحصرى مرتل','mahmoud khalil al-husary']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('fl[]','downloads'),('rows',100),('sort[]','downloads desc'),('output','json')])
    r=(get(u) or {}).get('response',{}); print('Q',q,r.get('numFound'))
    for x in r.get('docs',[]): ids.setdefault(x['identifier'],(str(x.get('title')),x.get('downloads',0)))
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=sorted([f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.mp3$',f['name'],re.I)],key=lambda f:f['name'])
    return i,m,fs
with cf.ThreadPoolExecutor(16) as ex:
    for i,m,fs in ex.map(files,list(ids)):
        if len(fs)<100: continue
        t,dl=ids[i]
        L=[float(f.get('length') or 0) for f in fs]
        kb=sorted(set(round(int(f['size'])*8/float(f['length'])/1000) for f in fs if f.get('size') and f.get('length') and float(f['length'])>0))
        desc=re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(m.get('description',''))))[:250]
        print(f'R\t{len(fs)}\t{dl}\t{i}\t{t[:90]}\th={round(sum(L)/3600,1)}\tkbps={kb[:3]}..{kb[-2:]}\t{desc}')
        print('S\t'+i+'\t'+' | '.join(f'{f["name"][:40]}={f.get("length")}' for f in fs[:3]))
