import subprocess, json, urllib.request, urllib.parse
r=subprocess.run(['yt-dlp','--flat-playlist','--print','%(channel_id)s','https://www.youtube.com/watch?v=LV2QeXLdXy4'],capture_output=True,text=True,timeout=120)
cid=r.stdout.strip().splitlines()[0] if r.stdout.strip() else ''
print('CID',cid,r.stderr[-150:])
ids=['SrMmTsTfSC4','JRcAohSOMsY','xbef_Y_idAQ','M0gIkAUmHmQ','vt2MckUC8TY','LoOVD1vVpYc']
for tab in ['search?query='+urllib.parse.quote('قل ولا تقل'),'videos']:
    if not cid: break
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(title)s',f'https://www.youtube.com/channel/{cid}/{tab}'],capture_output=True,text=True,timeout=600)
    for l in r.stdout.splitlines():
        if 'تقل' in l: print('H',l); ids.append(l.split('\t')[0])
for i in sorted(set(ids)):
    try:
        t=json.load(urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20))
        print('OK',i,t['author_name'],'|',t['title'])
    except Exception as e: print('BAD',i,e)
