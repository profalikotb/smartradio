import json, re, urllib.request, random
for i in ['Mohammad_Seddik_Al-Minchaoui_uP_bY_mUSLEm','Mustafa_Ismaiil_uP_bY_mUSLEm','Abdel_Baset_Abd-Samad_TilawaT_Nadira_uP_bY_mUSLEm','rabieaaa2015_yahoo_144646','Torath_Abd-Baset-1_uP_bY_mUSLEm','Abou_Il_Ainin_Chiichaa_uP_bY_mUSLEm','Islamic_Tape-80_uP_bY_mUSLEm','Mahmood_Khaleel_Al-Husaree-M','Torath_Mensheoui-1_uP_bY_mUSLEm']:
    d=json.load(urllib.request.urlopen(f'https://archive.org/metadata/{i}',timeout=90))
    fs=[f for f in d['files'] if f.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',f['name'],re.I)]
    random.seed(1); s=sorted(random.sample(range(len(fs)),min(14,len(fs))))
    print('==',i,len(fs))
    for k in s: f=fs[k]; print('  N',f['name'][:90],'|',str(f.get('title',''))[:60],'|',f.get('length',''))
