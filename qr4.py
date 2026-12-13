import json, re, urllib.request
for i in ['Mustafa_Ismaiil_uP_bY_mUSLEm','Mohammad_Seddik_Al-Minchaoui_uP_bY_mUSLEm','Torath_Mensheoui-1_uP_bY_mUSLEm','Abdel_Baset_Abd-Samad_TilawaT_Nadira_uP_bY_mUSLEm','Islamic_Tape-80_uP_bY_mUSLEm','Mahmood_Khaleel_Al-Husaree-M','Abou_Il_Ainin_Chiichaa_uP_bY_mUSLEm']:
    raw=urllib.request.urlopen(f'https://archive.org/metadata/{i}',timeout=120).read()
    d=json.loads(raw)
    f=[{'n':x['name'],'t':x.get('title',''),'l':x.get('length',''),'s':x.get('source'),'fmt':x.get('format','')} for x in d['files'] if x.get('source')=='original' and re.search(r'\.(mp3|m4a|ogg)$',x['name'],re.I)]
    print('J '+json.dumps({'id':i,'bytes':len(raw),'f':f},ensure_ascii=False))
