import json, re, urllib.request, urllib.parse, subprocess
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
I='Mahmoud_Ali_Albanna_Radio-Masr_up-by-muslem'
d=get('https://archive.org/metadata/'+I)
print('M',re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',str(d['metadata'].get('description',''))))[:700])
fs=sorted([f for f in d['files'] if f.get('source')=='original' and f['name'].lower().endswith('.mp3')],key=lambda f:f['name'])
print('N',len(fs),'h',round(sum((lambda v:(sum(float(x)*60**i for i,x in enumerate(reversed(str(v).split(':')))) if v else 0))(f.get('length')) for f in fs)/3600,2))
for f in fs[:3]+fs[-3:]: print('F',f['name'],f.get('length'),f.get('size'))
for nm in ['014_20220515','112_20220515','002_20220515']:
    dd=get('https://archive.org/metadata/'+nm) or {}
    print('S',nm,str(dd.get('metadata',{}).get('title'))[:120],[(f['name'],f.get('length'),f.get('size')) for f in dd.get('files',[]) if f['name'].endswith('.mp3')][:2])
u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q','"نسخة الإذاعة بدون صدى مرتل محمود علي البنا"'),('fl[]','identifier'),('rows',300),('output','json')])
r=(get(u) or {}).get('response',{}); print('CNT',r.get('numFound'))
