import urllib.request, urllib.parse, subprocess
for i in ['8feM_rMBhfk','Uv-0fGkvZmg','qvjQd4y490E','7iky8qqfCk0','51nsARD9III','sEEe8Sep0jg']:
    try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20); print('OE ok',i)
    except Exception as e: print('OE bad',i,e)
for u in open('urls.txt').read().split('\n'):
    if u: print('H',subprocess.run(['curl','-sS','-o','/dev/null','-L','-r','0-1023','-m','40','-w','%{http_code}',u],capture_output=True,text=True).stdout,u)
