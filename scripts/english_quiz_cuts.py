"""Matches each paragraph of a voice script to its place in the recording.
Usage: python scripts/english_quiz_cuts.py <script.txt> <voice.wav> <out.json>"""
import json, re, subprocess, sys
script, wav, out = sys.argv[1:4]
paras = [re.sub(r"^<[a-z]+>\s*", "", p.strip()) for p in open(script, encoding="utf8").read().split("\n\n") if p.strip()]
log = subprocess.run(["ffmpeg","-hide_banner","-i",wav,"-af","silencedetect=noise=-38dB:d=0.28","-f","null","-"], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
segs = []; a = 0.0
for s, e in zip(st, en + [None]):
    if s - a > .05: segs.append((a, s))
    a = e
n, m = len(segs), len(paras)
def want(p): return .16 + .062*len(p) + .42*len(re.findall(r"[.!?,](?=\s)", p))
INF = 1e9
best = [[INF]*(n+1) for _ in range(m+1)]; back = [[0]*(n+1) for _ in range(m+1)]; best[0][0] = 0
for i in range(1, m+1):
    for j in range(i, n+1):
        for k in range(max(i-1, j-9), j):
            if best[i-1][k] >= INF: continue
            d = segs[j-1][1] - segs[k][0]; w = want(paras[i-1])
            inner = sum(max(0, segs[q+1][0]-segs[q][1]-.5)*6 for q in range(k, j-1))
            outer = max(0, .6 - (segs[k][0]-segs[k-1][1]))*6 if k else 0
            c = best[i-1][k] + abs(d-w)/(w**.5) + inner + outer
            if c < best[i][j]: best[i][j] = c; back[i][j] = k
j = n; res = []
for i in range(m, 0, -1):
    k = back[i][j]; res.append((paras[i-1], round(segs[k][0], 3), round(segs[j-1][1], 3))); j = k
res.reverse(); json.dump(res, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=0)
print(m, "paragraphs,", n, "speech parts")
