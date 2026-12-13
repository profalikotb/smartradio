import urllib.request, urllib.parse, json, subprocess
IDS='lfALAm-XYKg HTd00VvG5-Q 6pB_xtia1U8 IDExmRqYU8M hXkih4Nzxrs 6IRd7noTimE dpqPdOZ6t8M obPxlWcHOms 5NfAGxMLGmo cXkDfyV2SXE U9rulpUMHY0 Kd9xwpsHVuA kITNU3nMGHI'.split()
for i in IDS:
    try: print('OE ok',i,json.load(urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20))['author_name'])
    except Exception as e: print('OE bad',i,e)
for u in open('urls.txt').read().split():
    print('H',subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','40','-w','%{http_code}',u],capture_output=True,text=True).stdout,u[-40:])
