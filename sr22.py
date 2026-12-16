import json, re, urllib.request, urllib.parse, subprocess
d=json.load(urllib.request.urlopen(urllib.request.Request('https://archive.org/metadata/a00ssssss260908ddd',headers={'User-Agent':'probe'}),timeout=60))
fs=sorted([f for f in d['files'] if f.get('source')=='original' and f['name'].endswith('.mp3')],key=lambda f:f['name'])
for f in fs:
    u='https://archive.org/download/a00ssssss260908ddd/'+urllib.parse.quote(f['name'])
    c=subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','40','-w','%{http_code}',u],capture_output=True,text=True).stdout
    print(f'L\t{f["name"]}\t{f.get("length")}\t{c}')
