import subprocess
U=['https://everyayah.com/data/Husary_128kbps/001001.mp3','https://everyayah.com/data/Husary_128kbps/002255.mp3','https://everyayah.com/data/Husary_Muallim_128kbps/001001.mp3','https://everyayah.com/data/Husary_128kbps_Mujawwad/001001.mp3','https://everyayah.com/data/warsh/warsh_husary_128kbps/001001.mp3','https://verses.quran.com/Husary/mp3/001001.mp3','https://mirrors.quranicaudio.com/everyayah/Husary_128kbps/001001.mp3']
for u in U:
    r=subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','30','-w','%{http_code} %{content_type} %{size_download}','-H','Origin: https://smartradio-alpha.vercel.app',u],capture_output=True,text=True)
    print('H',r.stdout,u)
r=subprocess.run(['curl','-sS','-D','-','-o','/tmp/t.json','-m','30','-H','Origin: https://smartradio-alpha.vercel.app','https://api.alquran.cloud/v1/surah/112/quran-uthmani'],capture_output=True,text=True)
print('API',[l for l in r.stdout.splitlines() if l.lower().startswith(('http/','access-control'))]); print('T',open('/tmp/t.json').read()[:300])
