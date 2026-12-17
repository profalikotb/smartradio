import subprocess, urllib.parse
def yt(arg,tag,extra=[]):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG,ar;q=0.9','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(title)s']+extra+[arg],capture_output=True,text=True,timeout=400)
    L=r.stdout.splitlines(); print('YC',tag,len(L))
    for l in L: print('Y',tag,'\t',l)
for pl,tag in [('PLwwz6Y5EvKe2zdIvfkERA1GJu8g0wUxWy','faraj'),('PLkk-UQM-wpRtAsDb-2rcPxOMNItwJNzFl','yassir'),('PLfuYkH5QBVoPrqtVJ9t2PKsSXYF9m9ebm','khodair'),('PL99kTuBYz18mhMiedMXyBYsyimjlrGM2g','thaqafiya'),('PLwwz6Y5EvKe3Fcby4QEY836wPVxB2ISLJ','faraj2')]:
    yt('https://www.youtube.com/playlist?list='+pl,tag)
yt('https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A/search?query='+urllib.parse.quote('قل ولا تقل׃'),'EGqul2')
yt('https://www.youtube.com/@ارشيف-الاذاعات/search?query='+urllib.parse.quote('قول على قول'),'arsheef')
