import subprocess
print(subprocess.run(['yt-dlp','--flat-playlist','--print','L\t%(playlist_index)s\t%(id)s\t%(duration)s\t%(title)s','https://www.youtube.com/playlist?list=PLU-ZPntr7KxbEv2sCOZ7uAk1zxpNkwV67'],capture_output=True,text=True).stdout)
