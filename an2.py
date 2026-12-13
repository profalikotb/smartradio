import json, re, urllib.request
for i in ['AndalosR-QN','012_20260710','1_20220310_20220310_1413']:
    d=json.load(urllib.request.urlopen(f'https://archive.org/metadata/{i}',timeout=60))
    for f in d['files']:
        if f.get('source')=='original' and re.search(r'\.mp3$',f['name'],re.I): print('F\t'+i+'\t'+str(f.get('length',''))+'\t'+f['name'])
