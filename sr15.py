import json, re, urllib.request, urllib.parse, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
ids={}
for q in ['شادية','شاديه','shadia','نجاة الصغيرة','نجاة الصغيره','najat','nagat','"خد بإيدي"','"خد بايدي"','"خد بايدى"','"اللهم اقبل دعايا"','"ناديت بإيماني"','"ناديت بايماني"','"يا حبيب الله"','"يا طاعة الديان"','"ربي خلقني"','"قلوب هداها الله"','"أبدعت ملكك"','"ابدعت ملكك"','"الليلة المحمدية"','"قل ادعوا الله"','"يا رب توبة"']:
    u='https://archive.org/advancedsearch.php?'+urllib.parse.urlencode([('q',q+' AND mediatype:audio'),('fl[]','identifier'),('fl[]','title'),('rows',300),('output','json')])
    r=(get(u) or {}).get('response',{}); print('Q',q,r.get('numFound'))
    for x in r.get('docs',[]): ids.setdefault(x['identifier'],str(x.get('title')))
ids['karim-ya-shahr-el-seyam']='كريم'
KW=r'بإيد|بايد|ايدى|ايدي|دعايا|ادعوا|ادعو|سبحانك|توب|يا ?رب|حبيب الله|ناديت|ابدعت|أبدعت|طاعة|خلقن|هداها|اسرح|أسرح|الصيام|المحمدي|ilahi|rab|khod|tawba|sobhanak|nadait|hdaha'
def files(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{}); desc=re.sub(r'<[^>]+>',' | ',str(m.get('description','')))
    return i,m,desc,[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
print('items',len(ids))
with cf.ThreadPoolExecutor(16) as ex:
    for i,m,desc,fs in ex.map(files,list(ids)):
        t=ids[i]
        hit=[f for f in fs if re.search(KW,f['name']+' '+str(f.get('title','')),re.I) and re.search(r'شادي|نجا|shad|naga|naja',f['name']+t+str(f.get('artist',''))+str(m.get('creator','')),re.I)]
        if hit or (re.search(KW,t,re.I) and re.search(r'شادي|نجا',t+desc)):
            print(f'R\t{i}\t{len(fs)}\t{t[:90]}\t{desc[:250]}')
            for f in hit[:60]: print(f'F\t{i}\t{f.get("length","")}\t{f["name"][:150]}\t{str(f.get("title",""))[:60]}')
            if not hit:
                for f in fs[:5]: print(f'f\t{i}\t{f.get("length","")}\t{f["name"][:150]}')
