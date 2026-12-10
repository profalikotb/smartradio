#!/usr/bin/env python3
"""Weekly: add new «د. إبراهيم العسال» episodes from the official Takween channel to data/assal-episodes.json.

Reads the channel's full video list (newest first) with yt-dlp, keeps only videos newer than the newest
episode already listed, whose title names العسال and that are full episodes (>= 20 min, not clips),
and appends them oldest first. Prints what it added; exits 0 either way.
"""
import json, re, subprocess, sys, pathlib

CHANNEL = "https://www.youtube.com/channel/UCghhRXyt-Zzj7ebfKlFGUIQ/videos"
DATA = pathlib.Path(__file__).resolve().parent.parent / "data" / "assal-episodes.json"
NAME = re.compile(r"العس+ّ?ال")
MIN_SECONDS = 20 * 60

def clean(title: str) -> str:
    t = re.sub(r"\s*[-–—؛;:|]*\s*(?:القصة الكاملة\s+)?مع\s+(?:ال)?(?:د\.?|دكتور|الدكتور)\s*إبراهيم العس+ّ?ال\s*$", "", title)
    t = re.sub(r"\s*-?\s*(الجزء\s+\S+)\s*$", r" (\1)", t)
    return t.strip(" -–—؛") or title

def main() -> int:
    known = json.loads(DATA.read_text(encoding="utf-8"))
    ids = {e["id"] for e in known}
    out = subprocess.run(["yt-dlp", "--flat-playlist", "--playlist-end", "300", "--print", "%(id)s\t%(duration)s\t%(title)s", CHANNEL],
                         capture_output=True, text=True, check=False).stdout
    rows = [l.split("\t", 2) for l in out.splitlines() if l.count("\t") >= 2]
    if not rows:
        print("channel list unavailable; nothing changed", file=sys.stderr)
        return 0
    fresh = []
    for vid, dur, title in rows:  # newest first
        if vid in ids:
            break  # everything older is already handled
        try:
            seconds = float(dur)
        except ValueError:
            seconds = 0
        if NAME.search(title) and seconds >= MIN_SECONDS:
            fresh.append({"id": vid, "title": clean(title)})
    if not fresh:
        print("no new episodes")
        return 0
    known.extend(reversed(fresh))  # oldest first
    DATA.write_text(json.dumps(known, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for e in reversed(fresh):
        print(f"added {e['id']} {e['title']}")
    return 0

if __name__ == "__main__":
    sys.exit(main())
