"""English quiz 08, a secret letter in each of 26 flags: timeline and sound.
Writes src/english/quiz08.json and public/quiz08/voice.mp3, effects.mp3
Usage: python scripts/english-quiz-08.py [--no-sound]"""
import json, re, sys
from english_quiz_audio import load, mix
SECS = [7, 8, 9, 10]
HINT = 2  # the first letter of the country shows this many seconds before the answer
C = json.load(open("assets/english-08/cuts.json", encoding="utf8"))
# letter: flag file, middle of the letter (x, y from 0 to 1), size (part of the flag height), turn, colour
W, K = (lambda a: f"rgba(255,255,255,{a})"), (lambda a: f"rgba(0,0,0,{a})")
HIDE = {
"K": ("ca", .875, .70, .30, -8, W(.24)), "B": ("jp", .17, .30, .28, 8, K(.11)), "G": ("fr", .165, .72, .28, -6, W(.20)), "T": ("it", .83, .28, .28, 10, W(.22)),
"X": ("se", .78, .80, .25, 0, W(.18)), "A": ("jm", .13, .50, .24, 0, W(.22)), "M": ("de", .30, .50, .24, 0, K(.30)),
"E": ("gr", .296, .444, .17, 0, W(.20)), "W": ("tr", .84, .22, .18, 10, K(.15)), "D": ("za", .78, .86, .17, -8, W(.16)), "C": ("ar", .17, .84, .18, 12, K(.11)),
"N": ("ua", .69, .76, .17, -10, K(.10)), "H": ("pt", .12, .83, .17, 8, W(.14)), "R": ("vn", .50, .53, .15, 0, K(.13)),
"P": ("ke", .16, .88, .14, 8, W(.12)), "I": ("fi", .361, .84, .15, 0, W(.14)), "Z": ("co", .80, .34, .14, -12, K(.09)), "O": ("my", .455, .50, .11, 0, W(.15)),
"J": ("pk", .125, .78, .14, 0, K(.08)), "V": ("cl", .66, .84, .14, 10, K(.12)),
"U": ("lk", .25, .80, .12, 0, K(.11)), "Y": ("mn", .58, .17, .12, 8, W(.11)), "L": ("bt", .88, .85, .12, -8, K(.095)), "F": ("sc", .86, .91, .11, 0, W(.12)),
"S": ("kz", .82, .84, .12, 8, K(.09)), "Q": ("ki", .11, .16, .12, 0, K(.11))}
ROWS = re.findall(r"^\| (\d) \(\d+ s\) \| (\w) \| (.+?) \| (yes)?", open("voiceovers/notes-english-08-hidden-letters.md", encoding="utf8").read(), re.M)
assert len(ROWS) == 26 == len(HIDE)
voice, sfx, scenes = [], [], []
t = 0.0; pos = 0; n = 0; lvl = 0; gold = 0
def fx(name, at, vol=1.0): sfx.append((name, at, vol))
def say(at, start):
    """Returns the end, and when the last phrase starts"""
    global pos
    c, a, b, last = C[pos]; assert c.startswith(start), (start, c); pos += 1; voice.append((a, b, at)); return at + b - a, at + last - a
def scene(kind, after, clips, lead=.35, **kw):
    global t
    s = t; at = t + lead; marks = []
    for w, gap in clips:
        at += gap; marks.append(round(at - s, 3)); at = say(at, w)[0]
    t = at + after
    scenes.append(dict(kind=kind, start=round(s, 3), end=round(t, 3), marks=marks, **kw)); return s, [s + m for m in marks]
def level(first):
    global lvl, t, n, gold
    lvl += 1; s, m = scene("level", .35, [(first, 0)], level=lvl); fx("whoosh", s, .8); fx("clang" if lvl > 2 else "chime", m[0], .55)
    rows = [r for r in ROWS if int(r[0]) == lvl]; secs = SECS[lvl-1]
    for k, (_, c, name, g) in enumerate(rows):
        s = t; n += 1; fx("whoosh", s, .5); fx("pop", s+.15, .6)
        cd = s + .8; rev = cd + secs
        for i in range(secs): fx("tick-fast" if i >= secs-3 else "tick", cd + i, .8)
        fx("pop", rev - HINT, .6); fx("chime" if g else "ding", rev, .7 if g else .6)
        assert f" {c}" in C[pos][0] and name in C[pos][0], C[pos]
        e, at = say(rev + .15, C[pos][0][:8]); fx("pop", at - .05, .6); end = e + .75
        code, x, y, size, turn, color = HIDE[c]
        scenes.append(dict(kind="flag", start=round(s, 3), end=round(end, 3), count=round(cd, 3), secs=secs, hint=round(rev-HINT, 3), reveal=round(rev, 3), nameAt=round(at - .05, 3), level=lvl, n=n, k=k, of=len(rows), code=code, name=name, letter=c, x=x, y=y, size=size, turn=turn, color=color, gold=bool(g), stars=gold)); t = end
        gold += bool(g)
s, m = scene("intro", .45, [("There's a secret",0),("You get",.3),("Find the letter",.3),("And watch",.35),("Ready",.35)], lead=.15)
fx("riser", s, .45); fx("pop", m[1]+.2, .8); fx("pop", m[1]+2.2, .8)
for x in (.1, 2.3, 4.8): fx("pop", m[2]+x, .8)
fx("chime", m[3]+.6, .5); fx("clang", m[3]+4.8, .4); fx("whoosh", m[4]+.6, .8)
level("Level one")
s, m = scene("message", .3, [("Seven down",0)], text="7 down!", sub="Did you write down the gold letter?", emoji="🎉"); fx("cheer", s, .35)
level("Level two")
s, m = scene("subscribe", .35, [("Halfway",0)], text="Halfway there!", pct=54); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
level("Level three")
s, m = scene("message", .3, [("Still here",0)], text="Still here? Great!", sub="Now come the letters that almost nobody finds.", emoji="💪"); fx("cheer", s, .3)
level("Level four")
s, m = scene("scores", .5, [("That's all",0),("Under",.3),("Twenty",.25),("Thirty-five",.25),("Forty-seven",.25)]); fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", 1.0, [("And now",0),("Write",.35)]); fx("riser", s+.2, .5)
for i in range(6): fx("pop", m[0]+.9+i*.15, .6)
fx("pop", m[1]+1.2, .8)
s, m = scene("end", 11.0, [("Thanks",0)]); fx("chime", s, .5)
assert pos == len(C) and n == 26 and gold == 6
json.dump(dict(duration=round(t, 3), scenes=scenes), open("src/english/quiz08.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
if "--no-sound" not in sys.argv: mix(load("assets/english-08/8.wav"), voice, sfx, t, "quiz08")
print("duration", int(t//60), "min", round(t % 60), "s;", n, "flags;", len(voice), "clips;", round(t*30), "frames")
for x in scenes:
    if x["kind"] != "flag": print(f"{int(x['start']//60)}:{int(x['start']%60):02d}", x["kind"], x.get("text", ""))
