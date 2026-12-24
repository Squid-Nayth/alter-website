#!/usr/bin/env python3
"""Two or more music tracks under the same picture, at the same loudness, names hidden. Needs only ffmpeg and ffprobe.

    python3 scripts/music_ab.py film.mp4 out/ calm.wav bright.mp3@8 [--level -18] [--over]

Writes out/index.html and one audio file per track, cut to the film's length and brought to --level LUFS by one fixed gain
(no compression, so a track keeps its dynamics). @8 enters the track at 8 s. --over keeps the film's own sound under each one (its effects,
when the film was rendered without music). The page plays the film with A, B..., switches without stopping the picture, and
shows the names only on request: a louder track always seems better, and so does the one you already like.
"""
import argparse
import html
import json
import os
import random
import re
import shutil
import subprocess
import sys


def run(args):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *args], capture_output=True, text=True)
    if r.returncode:
        sys.exit("music_ab: ffmpeg failed: " + r.stderr.strip().splitlines()[-1])
    return r.stderr


def loudness(path):
    return float(re.findall(r"I:\s+(-?[\d.]+|-inf) LUFS", run(["-i", path, "-af", "ebur128", "-f", "null", "-"]))[-1])


PAGE = """<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Music, same picture</title>
<style>body{margin:0;padding:24px;background:#111;color:#f4f4f0;font:500 17px/1.5 system-ui;text-align:center}video{width:min(1100px,100%);border-radius:10px}
button{font:600 18px system-ui;padding:12px 22px;margin:14px 6px;border:0;border-radius:10px;cursor:pointer}button[aria-pressed=true]{background:#c8f542}</style>
<video src="film.mp4" muted playsinline controls loop></video><div id="p"></div><button id="r">Show the names</button><p id="n" hidden></p>
<script>const T=%TRACKS%,v=document.querySelector("video"),A=T.map(t=>Object.assign(new Audio(t.file),{preload:"auto",loop:true}));let on=0;
const sync=()=>A.forEach((a,i)=>{if(i===on&&!v.paused){if(Math.abs(a.currentTime-v.currentTime)>.06)a.currentTime=v.currentTime;a.play()}else a.pause()});
T.forEach((t,i)=>{const b=document.createElement("button");b.textContent=t.letter;b.onclick=()=>{on=i;document.querySelectorAll("#p button").forEach((x,k)=>x.setAttribute("aria-pressed",k===i));v.paused?v.play():sync()};p.append(b)});
p.firstChild.setAttribute("aria-pressed",true);["play","pause","seeked","timeupdate"].forEach(e=>v.addEventListener(e,sync));
r.onclick=()=>{n.hidden=false;n.textContent=T.map(t=>t.letter+" = "+t.name).join("  ·  ")}</script>
"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("film")
    ap.add_argument("out")
    ap.add_argument("tracks", nargs="+", help="file or file@seconds")
    ap.add_argument("--level", type=float, default=-18.0)
    ap.add_argument("--over", action="store_true")
    o = ap.parse_args()
    if len(o.tracks) < 2:
        ap.error("give at least two tracks")
    os.makedirs(o.out, exist_ok=True)
    length = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", o.film], capture_output=True, text=True, check=True).stdout.strip()
    order = o.tracks[:]
    random.Random(len(length) + sum(map(len, order))).shuffle(order)
    tracks = []
    for i, spec in enumerate(order):
        m = re.match(r"(.+?)(?:@([\d.]+))?$", spec)
        src, start, letter = m.group(1), m.group(2) or "0", "ABCDEFGH"[i]
        raw, dst = os.path.join(o.out, f"_{letter}.wav"), os.path.join(o.out, f"{letter}.wav")
        run(["-ss", start, "-t", length, "-i", src, "-vn", "-ac", "2", "-ar", "48000", raw])
        gain = o.level - loudness(raw)
        if o.over:
            run(["-i", raw, "-i", o.film, "-filter_complex", f"[0:a]volume={gain}dB[m];[m][1:a]amix=inputs=2:normalize=0", "-ar", "48000", dst])
        else:
            run(["-i", raw, "-af", f"volume={gain}dB", dst])
        os.remove(raw)
        tracks.append({"letter": letter, "file": f"{letter}.wav", "name": html.escape(os.path.basename(src)) + (f" from {start} s" if start != "0" else "")})
        print(f"{letter}: gain {gain:+.1f} dB, {loudness(dst):.1f} LUFS")
    shutil.copy(o.film, os.path.join(o.out, "film.mp4"))
    open(os.path.join(o.out, "index.html"), "w", encoding="utf-8").write(PAGE.replace("%TRACKS%", json.dumps(tracks)))
    print("open", os.path.join(o.out, "index.html"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
