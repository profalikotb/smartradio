import subprocess, json, urllib.request, urllib.parse, re
seen={}
for q in ['قل ولا تقل براء المطيعي','قل ولا تقل عزت سعد الدين','قل ولا تقل الاذاعة المصرية','قل ولا تقل البرنامج العام','البرنامج الاذاعي قل ولا تقل','قل ولا تقل اذاعة القاهرة','قل ولا تقل همس البيان','قل ولا تقل عبدالله محمد حسين اسماعيل']:
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s','ytsearch25:'+q],capture_output=True,text=True,timeout=300)
    for l in r.stdout.splitlines():
        i=l.split('\t')[0]
        if i not in seen: seen[i]=l
for l in seen.values(): print('Y',l)
d=json.load(urllib.request.urlopen(urllib.request.Request('https://archive.org/metadata/samir_cat0304_yahoo_20160314',headers={'User-Agent':'p'}),timeout=60))
for f in d['files']: print('A',f.get('format'),f.get('length'),f['name'][:80])
