import subprocess, urllib.parse, urllib.request, json, concurrent.futures as cf
def oe(i):
    try: urllib.request.urlopen('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),timeout=20); return i,'ok'
    except Exception as e: return i,str(e)[:40]
with cf.ThreadPoolExecutor(8) as ex:
    for i,s in ex.map(oe,open('ids.txt').read().split()): 
        if s!='ok': print('BAD',i,s)
print('OEDONE')
