import subprocess, json, urllib.request, urllib.parse
def yt(arg,tag):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s',arg],capture_output=True,text=True,timeout=600)
    L=r.stdout.splitlines(); print('YC',tag,len(L))
    for l in L:
        print('Y',tag,'\t',l)
        i=l.split('\t')[0]
        try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20)
        except Exception as e: print('BAD',i,e)
for pl,tag in [('PLLKtYa66k8TOyYuAxjs3wSm8cEStrP3jw','hawa'),('PLLKtYa66k8TOqtXRJPOXAHTk40jEweX1E','studio'),('PLIPPNf0YFgJjWwMiL4ozRscIaXYNNXBKA','mategy'),('PLChWL3rg-pUsK2lyvB4S8RWWb6Tzet7FD','hawa2')]:
    yt('https://www.youtube.com/playlist?list='+pl,tag)
