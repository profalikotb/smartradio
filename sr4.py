import subprocess, json, urllib.request, urllib.parse
P={'dima':'PLU-ZPntr7KxZGwyH2jEXvWtKshhhOM0Ff','asr':'PLU-ZPntr7KxaN3ELlbMqQhiY-NqSYvPgH','qosh':'PLy10wxjLJugqI8j71p-xU6XbWLax9yx-s'}
for k,p in P.items():
    r=subprocess.run(['yt-dlp','--flat-playlist','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s','https://www.youtube.com/playlist?list='+p],capture_output=True,text=True,timeout=300)
    ids=[]
    for l in r.stdout.splitlines(): print('P',k,'\t',l); ids.append(l.split('\t')[0])
    if r.returncode: print('ERR',k,r.stderr[-300:])
    bad=0
    for i in ids:
        try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20)
        except Exception as e: bad+=1; print('NOEMBED',k,i,e)
    print('SUM',k,len(ids),'bad',bad)
for i in ['gfnTZb06Vn4','SkM_zpbfFkc','AJ9ywHY-HLg']:
    try: print('OE',i,json.load(urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20))['title'])
    except Exception as e: print('OE',i,e)
