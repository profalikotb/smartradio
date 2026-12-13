import json, re, urllib.request
for i in ['078-1_202312','078-1']:
    d=json.load(urllib.request.urlopen(f'https://archive.org/metadata/{i}',timeout=60))
    for f in d['files']:
        if f.get('source')=='original' and f['name'].lower().endswith('.mp3'): print('F\t'+i+'\t'+str(f.get('length',''))+'\t'+str(f.get('size',''))+'\t'+f['name'])
