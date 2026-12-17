import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def chk(u): return subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','40','-w','%{http_code}',u],capture_output=True,text=True).stdout
for i in ['quran--full---radio-recording---high--quality--by---alhosari---morattal----qsr_8','Khitma_Warsh_Narration']:
    d=json.load(urllib.request.urlopen(urllib.request.Request('https://archive.org/metadata/'+i,headers={'User-Agent':'probe'}),timeout=60))
    print('M',i,re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(d['metadata'].get('description',''))))[:600])
    fs=sorted([f for f in d['files'] if f.get('source')=='original' and f['name'].lower().endswith('.mp3')],key=lambda f:f['name'])
    urls=['https://archive.org/download/'+i+'/'+urllib.parse.quote(f['name']) for f in fs]
    with cf.ThreadPoolExecutor(12) as ex: codes=list(ex.map(chk,urls))
    for f,c in zip(fs,codes): print(f'L\t{i}\t{f["name"]}\t{f.get("length")}\t{c}')
