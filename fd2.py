import subprocess
def y(u): return subprocess.run(['yt-dlp','--flat-playlist','--print','Y\t%(id)s\t%(duration)s\t%(channel)s\t%(title)s',u],capture_output=True,text=True).stdout
out=''
for c in ['UCAQnc1YhLYYXa0JLhqRH01A','UColf1L4k9OVGwzuwNkzEOLg','UC-5zGN67QWRnoGPGiuS_qOg','UCIHhtureK28q9ehzIj3C3Mw']:
    out+=y(f'https://www.youtube.com/channel/{c}/search?query=الفردوس المفقود')
for q in ['ytsearch30:الفردوس المفقود الحلقة','ytsearch20:الفردوس المفقود مسلسل اذاعي كامل','ytsearch15:مسلسل الفردوس المفقود','ytsearch15:الفردوس المفقود راديو ماسبيرو','ytsearch15:الفردوس المفقود اذاعة البرنامج العام']:
    out+=y(q)
print('\n'.join(sorted(set(l for l in out.splitlines() if 'فردوس' in l or 'Paradise' in l))))
