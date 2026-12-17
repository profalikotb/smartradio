import subprocess, json, urllib.request, urllib.parse
H=['LV2QeXLdXy4','j2tWKdGX7Ec','HZ_3mZ-sE3Y','Qc5berWplOU','OxLWeiz5x0c','_mMBoQe3bcU','5TQJ951FU34','2fq3gPH65xI','j3LRVxDgdtU']
au=None;ids=set(H)
for i in H:
    try:
        t=json.load(urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20)); au=t['author_url']; print('OK',i)
    except Exception as e: print('BAD',i,e)
print('AU',au)
if au:
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--print','%(id)s\t%(duration)s\t%(title)s',au+'/search?query='+urllib.parse.quote('قل ولا تقل')],capture_output=True,text=True,timeout=600)
    for l in r.stdout.splitlines():
        if 'تقل' in l:
            print('H',l); i=l.split('\t')[0]
            if i not in ids:
                ids.add(i)
                try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20); print('OK',i)
                except Exception as e: print('BAD',i,e)
