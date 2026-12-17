import json, re, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
I='002_20220514zzzzzz'
d=get('https://archive.org/metadata/'+I)
print('M',json.dumps(d['metadata'],ensure_ascii=False)[:1200])
fs=sorted([f for f in d['files'] if f.get('source')=='original' and f['name'].endswith('.mp3')],key=lambda f:f['name'])
for f in fs[:3]+fs[-3:]: print('F',f['name'],f.get('length'),f.get('size'),f.get('format'))
for f in [fs[0],fs[111],fs[1]]:
    u='https://archive.org/download/'+I+'/'+urllib.parse.quote(f['name'])
    subprocess.run(['curl','-sSL','-o','/tmp/x.mp3','-r','0-4000000',u])
    r=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,bit_rate:stream=sample_rate,channels,bit_rate','-of','json','/tmp/x.mp3'],capture_output=True,text=True)
    print('P',f['name'],r.stdout.replace('\n',' ')[:400])
# full download of al-ikhlas to measure exact
u='https://archive.org/download/'+I+'/'+urllib.parse.quote(fs[111]['name'])
subprocess.run(['curl','-sSL','-o','/tmp/ikh.mp3',u])
r=subprocess.run(['ffmpeg','-i','/tmp/ikh.mp3','-f','null','-'],capture_output=True,text=True)
print('D',re.findall(r'time=\S+',r.stderr)[-1:])
u2='https://archive.org/download/002_20200806/'+urllib.parse.quote('112 -  الإخلاص.mp3')
subprocess.run(['curl','-sSL','-o','/tmp/ikh2.mp3',u2])
r=subprocess.run(['ffmpeg','-i','/tmp/ikh2.mp3','-f','null','-'],capture_output=True,text=True)
print('D2',re.findall(r'time=\S+',r.stderr)[-1:])
ids={}
for q in ['البنا بدون صدى','البنا نسخة الإذاعة','البنا نسخة الاذاعة','albanna radio','البنا الإذاعة المصرية مرتل','البنا الاذاعة المصرية']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q),('fl[]','identifier'),('fl[]','title'),('rows',60),('output','json')])
    for x in ((get(u) or {}).get('response',{}).get('docs',[])): ids.setdefault(x['identifier'],str(x.get('title')))
for i,t in ids.items():
    if re.search(r'صدى|اذاع|إذاع|radio',t): print('C',i,t[:140])
