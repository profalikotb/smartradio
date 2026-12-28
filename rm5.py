import subprocess, urllib.parse, concurrent.futures as cf
CH={'maspero_drama':'UCrIy5XTmRPwZPOlilXDWacA','maspero_zaman':'UColf1L4k9OVGwzuwNkzEOLg','maspero_dini':'UC4ORh_gFh2L9WAI0uJemPBg','empc':'UC8NzMl_1Y50qjLYPoxW17MA','radio':'UCAQnc1YhLYYXa0JLhqRH01A','sawt_cairo':'UCgkH50NKdaL1aK7XEx-Bk1w','nmn':'UCcqvVTlbfsG3DIhSivSVP3w'}
Q=['تتر','تتر البداية','تتر النهاية','تتر بداية المسلسل الديني','تتر مسلسل ديني','مقدمة مسلسل','الإمام','محمد رسول الله','الخواجة عبد القادر','لا إله إلا الله','تترات لا تنسى','المسلسل الإذاعي الديني','تتر المسلسل الإذاعي']
jobs=[(c,q) for c in CH for q in Q]
def run(a):
    c,q=a
    r=subprocess.run(['yt-dlp','--flat-playlist','--playlist-end','120','--add-headers','Accept-Language:ar-EG','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(title)s',f'https://www.youtube.com/channel/{CH[c]}/search?query='+urllib.parse.quote(q)],capture_output=True,text=True,timeout=400)
    return c,q,r.stdout
seen=set()
with cf.ThreadPoolExecutor(6) as ex:
    for c,q,o in ex.map(run,jobs):
        for l in o.splitlines():
            if (c,l) in seen: continue
            seen.add((c,l)); print('C',c,l,sep='\t')
def ys(q):
    r=subprocess.run(['yt-dlp','--flat-playlist','--add-headers','Accept-Language:ar-EG','--extractor-args','youtube:lang=ar','--print','%(id)s\t%(duration)s\t%(channel)s\t%(channel_id)s\t%(title)s','ytsearch15:'+q],capture_output=True,text=True,timeout=300)
    return q,r.stdout
with cf.ThreadPoolExecutor(4) as ex:
    for q,o in ex.map(ys,['تتر الخواجة عبد القادر عمر خيرت','والله ما طلعت شمس الخواجة عبد القادر','تتر مسلسل محمد رسول الله ياسمين الخيام','تتر مسلسل لا إله إلا الله محمد رشدي','تتر مسلسل إذاعي ديني قديم','تترات المسلسلات الدينية المصرية','تتر مسلسل الكعبة المشرفة','تتر مسلسل على هامش السيرة']):
        for l in o.splitlines(): print('S',q,l,sep='\t')
