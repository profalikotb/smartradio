import json, re, urllib.request, urllib.parse, subprocess
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
for i in ['ward2u_031','karim-ya-shahr-el-seyam','shadia_khod_beeidi_live','shadia_khod_beeidi_studio']:
    d=get(f'https://archive.org/metadata/{i}') or {}
    print('I',i,re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' | ',str(d.get('metadata',{}).get('description',''))))[:400])
    for f in d.get('files',[]):
        if f.get('source')=='original' and re.search(r'\.mp3$',f['name']): print('F',i,f.get('length'),f['name'],f.get('title',''))
Q=['شادية يا رب توبة','شادية سبحانك','شادية خد بإيدي الليلة المحمدية','نجاة الصغيرة يا رب رياض السنباطي','نجاة الصغيرة يا حبيب الله والناس','نجاة الصغيرة ناديت بإيماني','نجاة الصغيرة يا رب أبدعت ملكك','نجاة الصغيرة يا طاعة الديان','نجاة الصغيرة ربي خلقني','نجاة الصغيرة قلوب هداها الله','نجاة الصغيرة أسرح وأفكر']
for q in Q:
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s','ytsearch8:'+q],capture_output=True,text=True,timeout=200)
    for l in r.stdout.splitlines(): print('Y',q,'\t',l)
