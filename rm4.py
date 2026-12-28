import json, urllib.request, urllib.parse, subprocess, concurrent.futures as cf
T=["الخواجة عبد القادر","محمد رسول الله","إمام الدعاة","لا إله إلا الله","على هامش السيرة","الكعبة المشرفة","عمر بن عبد العزيز","هارون الرشيد","الإمام الغزالي","أبو حنيفة النعمان","الإمام الشافعي","الإمام المراغي","رابعة العدوية","الأزهر الشريف منارة الإسلام","القضاء في الإسلام","الفرسان","ابن تيمية","الطريق إلى القدس","موسى بن نصير","ابن حزم","الإمام البخاري","صلاح الدين الأيوبي","الحسن البصري","قصص الأنبياء","الإمام محمد عبده","الأبطال","رجل الأقدار","فارس بلا جواد","محمد عبده","عمرو بن العاص","خالد بن الوليد","الإمام الحسين","ذي قار","جمال الدين الأفغاني","المرشد","بلال مؤذن الرسول","الوعد الحق","قمر الزمان"]
def get(u):
    try: return json.load(urllib.request.urlopen(u,timeout=60))
    except Exception as e: return {}
def arch(q):
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode({'q':q,'fl[]':['identifier','title'],'rows':80,'output':'json'},doseq=True)
    return [d['identifier'] for d in get(u).get('response',{}).get('docs',[])]
ids=set()
for q in ['title:(تتر) AND mediatype:audio','title:(تترات) AND mediatype:audio','title:(مقدمة مسلسل) AND mediatype:audio','(تتر مسلسل ديني)','title:(تترات المسلسلات الدينية)','title:(اغاني المسلسلات) AND mediatype:audio','(مسلسلات دينية تتر)','title:(شارة) AND mediatype:audio']:
    for i in arch(q): ids.add(i)
def meta(i):
    m=get('https://archive.org/metadata/'+i); return i,m
with cf.ThreadPoolExecutor(12) as ex:
    for i,m in ex.map(meta,sorted(ids)):
        t=(m.get('metadata') or {}).get('title','')
        fs=[f for f in m.get('files',[]) if f.get('name','').lower().endswith(('.mp3','.m4a','.ogg')) and f.get('source')=='original']
        print('I',i,len(fs),t,sep='\t')
        for f in fs: print('F',i,f.get('length',''),f['name'],sep='\t')
def yt(t):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(channel_id)s\t%(title)s','ytsearch8:تتر مسلسل '+t],capture_output=True,text=True,timeout=200)
    return t,r.stdout
with cf.ThreadPoolExecutor(6) as ex:
    for t,o in ex.map(yt,T):
        for l in o.splitlines(): print('Y',t,l,sep='\t')
