import subprocess
for u in open('urls.txt').read().split():
    print('H',subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','40','-w','%{http_code} %{content_type}',u],capture_output=True,text=True).stdout,u[-30:])
