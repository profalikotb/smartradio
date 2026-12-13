import subprocess, json, urllib.request, urllib.parse
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--print','%(id)s\t%(duration)s\t%(channel)s\t%(channel_id)s\t%(title)s',arg],capture_output=True,text=True,timeout=300)
    out=[l.split('\t') for l in r.stdout.splitlines()]
    for l in r.stdout.splitlines(): print('Y',tag,'\t',l)
    if r.returncode: print('YERR',tag,r.stderr[-200:])
    return out
a=yt('https://www.youtube.com/playlist?list=PLU-ZPntr7KxbJoQ_r0_CCmEpuYnuhUgmS','agaby')
# find TAMER channel id
s=yt('ytsearch5:برنامج مش معقول دنيا المسلسلات حسن عابدين TAMER_EMAM','find')
cid=[x[3] for x in s if 'TAMER' in x[2]]
print('CID',cid)
t=[]
if cid:
    t=yt(f'https://www.youtube.com/channel/{cid[0]}/search?query='+urllib.parse.quote('مش معقول'),'tamer-mesh')
    yt(f'https://www.youtube.com/channel/{cid[0]}/search?query='+urllib.parse.quote('عجبى'),'tamer-agaby')
yt('ytsearch60:برنامج مش معقول الحلقة كاملة حسن عابدين','mesh3')
bad=[]
for x in a+t:
    try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+x[0]),timeout=20)
    except Exception as e: bad.append(x[0])
print('BAD',bad)
