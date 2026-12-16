import json, re, urllib.request, urllib.parse, subprocess
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception as e: return None
for i in ['mushaf-murtal-1967-minshawi-96kbps-complete-mp3','mushaf-1967-minshawi-compressed-mp3','2_20261114_20261114_2246','minshawi-murattal-youtube']:
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    print('M',i,re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(m.get('description',''))))[:900])
    fs=[f for f in d.get('files',[]) if f.get('source')=='original']
    tot=0
    for f in fs[:200]:
        print('F',i,f.get('format'),f.get('size'),f.get('length'),f['name'][:90])
    z=[f['name'] for f in fs if f['name'].lower().endswith('.zip')]
    for zz in z:
        u=f'https://archive.org/download/{i}/{urllib.parse.quote(zz)}/'
        try:
            h=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=120).read().decode('utf-8','replace')
            names=re.findall(r'<a href="([^"]+\.mp3)"',h)
            print('Z',zz,len(names)); 
            for n in names[:6]: print('ZN',n)
            if names:
                tu=u.rstrip('/')+'/'+names[0].split('/')[-1] if not names[0].startswith('//') else 'https:'+names[0]
                tu='https:'+names[0] if names[0].startswith('//') else (names[0] if names[0].startswith('http') else u+names[0])
                r=subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','60','-w','%{http_code} %{size_download} %{content_type}',tu],capture_output=True,text=True)
                print('ZH',r.stdout,tu)
        except Exception as e: print('ZERR',zz,e)
