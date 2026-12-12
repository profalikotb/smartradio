import subprocess
def y(u,f='Y\t%(id)s\t%(duration)s\t%(channel)s\t%(title)s'): return subprocess.run(['yt-dlp','--flat-playlist','--print',f,u],capture_output=True,text=True).stdout
c='https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A'
print(y(c+'/playlists','P\t%(id)s\t%(title)s'))
out=y(c+'/search?query=كلمتين وبس')+y('ytsearch40:كلمتين وبس فؤاد المهندس')
print('\n'.join(sorted(set(l for l in out.splitlines() if 'كلمتين' in l or 'Two Words' in l or 'Just Two' in l))))
