import subprocess, urllib.request, urllib.parse
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s',arg],capture_output=True,text=True,timeout=300)
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
    if r.returncode: print('YERR',tag,r.stderr[-200:])
    return [l.split('\t') for l in r.stdout.splitlines()]
p=yt('https://www.youtube.com/playlist?list=PL_LNkzv1IxQ29Er4Sk3F8Gu7-iX8WV871','meshPL')
a=yt('https://www.youtube.com/playlist?list=PLU-ZPntr7KxbJoQ_r0_CCmEpuYnuhUgmS','agabyPL')
o=yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('البرنامج الدرامي مش معقول'),'egmesh')
t=yt('https://www.youtube.com/channel/UCzLM_EQg9Mpb2DQnegth6kA/search?query='+urllib.parse.quote('عجبى'),'tamerag')
bad=[]
for x in p+t:
    try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+x[0]),timeout=20)
    except Exception: bad.append(x[0])
print('BAD',bad)
