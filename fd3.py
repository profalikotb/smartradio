import subprocess,re
def y(u,fmt='Y\t%(id)s\t%(duration)s\t%(playlist_index)s\t%(title)s'): return subprocess.run(['yt-dlp','--flat-playlist','--print',fmt,u],capture_output=True,text=True).stdout
c=subprocess.run(['yt-dlp','--flat-playlist','--print','%(channel_url)s','ytsearch3:موسوعة الراديو مسلسل الفردوس المفقود صفحات من تاريخ الأندلس'],capture_output=True,text=True).stdout.split()
print('C',c)
ch=[x for x in c if x.startswith('http')][0]
out=y(ch+'/search?query=الفردوس المفقود')+y(ch+'/videos')
print('\n'.join(sorted(set(l for l in out.splitlines() if 'فردوس' in l))))
print(y(ch+'/playlists','P\t%(id)s\t%(title)s'))
