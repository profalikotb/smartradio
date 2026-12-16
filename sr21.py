import json, re, urllib.request
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
for i in ['mushaf-1967-minshawi-compressed-mp3','a00ssssss260908ddd','minshawi-new-murattal','AlKamalAlManshood','quran-minshawi-murattal','2_20261114_20261114_2246']:
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=sorted([f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.mp3$',f['name'],re.I)],key=lambda f:f['name'])
    L=[float(f.get('length') or 0) for f in fs]
    print('M',i,len(fs),'total_h',round(sum(L)/3600,2),'uploader',m.get('uploader'),'|',re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(m.get('description',''))))[:500])
    for f in fs[:4]+fs[17:19]+fs[-3:]: print('F',i,f.get('length'),f.get('size'),f['name'][:80],f.get('title',''))
