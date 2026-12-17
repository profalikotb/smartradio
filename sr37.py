import json, re, urllib.request, urllib.parse, subprocess
def yt(arg,tag,extra=[]):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s']+extra+[arg],capture_output=True,text=True,timeout=400)
    L=r.stdout.splitlines(); print('YC',tag,len(L))
    for l in L: print('Y',tag,'\t',l)
for q,tag in [('قل ولا تقل','PLqul'),('قول على قول حسن الكرمي','PLqawl'),('لسان العرب فراج الطيب','PLlisan')]:
    yt('https://www.youtube.com/results?search_query='+urllib.parse.quote(q)+'&sp=EgIQAw%253D%253D','S'+tag,['--playlist-end','15'])
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('قل ولا تقل'),'EGqul')
yt('ytsearch40:فراج الطيب لسان العرب ياسر شبيكة','lisanS')
yt('ytsearch40:قول على قول حسن الكرمي الحلقة كاملة','qawlS')
