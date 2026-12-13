import json, re, urllib.request, concurrent.futures as cf
def get(u,t=60):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'probe'}),timeout=t))
    except Exception: return None
IDS='''shofo-ramadan deiof-el-rahman tasabeeh-sobhanak adook-ya-manan ramadan-gana_202403 aqol-omaty hob-el-rasol-dawbny mn-nourak-ya-rab-ehdiny sebhet-ramadan el-7amdullah ament-bellah adook-le-tarham-aboaya khoshoy-lak heg-mabror adook-ya-raby ramadan-ya-shahr-el-seyam sobhan-allah_202404 fawanis-ramadan adook-ya-rahman hilal-ramadan wallah-be-ouda-ya-ramadan wasa-el-naby-ala-sabe-gar farhet-ramadan el-fajr-fel-ofk-lah sobhanak-raby-sobhanak sobhan-allah_202408 ensorna-ya-rab nawar-ala-el-dounia-ramadan lagl-el-naby sobhan-ely-sawar moshtaa-le-nour-el-naby el-naby-tabasam elik-ya-raby esa-we-saly mohamed-rasoul-el-insanya elahy-lays-ly-awnan wallah-zaman-ya-ramadan sobhan-alam-el-gheyob safinet-el-hogag ya-ein-saly-al-naby nabina-hadina la-elah-ela-allah_202411 ya-barket-ramadan ya-elahy-enta-alam-el-ghoyob ya-rab-fadlak-aleena ya-rab-ya-rahman ma-awhash ya-rab-sabah-be-hamdak-kol-shei-hay hato-el-fawanis ana-mn-torab ya-malek-el-molk'''.split()
def one(i):
    d=get(f'https://archive.org/metadata/{i}') or {}
    m=d.get('metadata',{})
    fs=[f for f in d.get('files',[]) if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    desc=re.sub(r'<[^>]+>','\n',str(m.get('description','')));desc=re.sub(r'\n\s*\n+','\n',desc).strip()
    return i,str(m.get('title')),desc,fs
with cf.ThreadPoolExecutor(12) as ex:
    for i,t,desc,fs in ex.map(one,IDS):
        print('I\t'+i+'\t'+t+'\t'+desc.replace('\n',' | ')[:300])
        for f in fs: print(f'F\t{i}\t{f.get("length","")}\t{f["name"]}')
