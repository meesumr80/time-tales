"""English quiz 09, 50 US states without vowels: timeline and sound.
Writes src/english/quiz09.json and public/quiz09/voice.mp3, effects.mp3
Usage: python scripts/english-quiz-09.py [--no-sound]"""
import json, re, sys
from english_quiz_audio import load, mix
SECS = [4, 5, 6, 7]
HINT = 1  # the first letter of the name shows this many seconds before the answer
# The spoken tag "Confident" is left out twice: before "No A" and before "Level two"
C = json.load(open("assets/english-09/cuts.json", encoding="utf8"))
ROWS = re.findall(r"^\| (\d) \(\d s\) \| (.+?) \| (.+?) \|", open("voiceovers/notes-english-09-states-without-vowels.md", encoding="utf8").read(), re.M)
assert len(ROWS) == 50
NOTE = {"Mississippi": "11 letters, but only 4 different ones", "Tennessee": "4 E's were missing", "Missouri": "Not Mississippi!", "Arkansas": "Kansas is hiding inside", "Louisiana": "6 of the 9 letters were missing", "Alabama": "All 4 vowels were A's", "Maine": "Not Minnesota! We already had that one", "Hawaii": "Only 2 letters were left", "Ohio": "Only the H was left", "Iowa": "3 vowels and one lonely W"}
voice, sfx, scenes = [], [], []
t = 0.0; pos = 0; n = 0; lvl = 0
def fx(name, at, vol=1.0): sfx.append((name, at, vol))
def say(at, start):
    global pos
    c, a, b = C[pos]; assert c.startswith(start), (start, c); pos += 1; voice.append((a, b, at)); return at + b - a
def scene(kind, after, clips, lead=.35, **kw):
    global t
    s = t; at = t + lead; marks = []
    for w, gap in clips:
        at += gap; marks.append(round(at - s, 3)); at = say(at, w)
    t = at + after
    scenes.append(dict(kind=kind, start=round(s, 3), end=round(t, 3), marks=marks, **kw)); return s, [s + m for m in marks]
def level(first):
    global lvl, t, n
    lvl += 1; s, m = scene("level", .35, [(first, 0)], level=lvl); fx("whoosh", s, .8); fx("clang" if lvl > 2 else "chime", m[0], .55)
    rows = [r for r in ROWS if int(r[0]) == lvl]; secs = SECS[lvl-1]
    for k, (_, short, name) in enumerate(rows):
        assert re.sub("[AEIOU]", "", name.upper()) == short, (short, name)
        s = t; n += 1; fx("whoosh", s, .4); fx("pop", s+.15, .6)
        cd = s + .7; rev = cd + secs
        for i in range(secs): fx("tick-fast" if i >= secs-3 else "tick", cd + i, .8)
        fx("pop", rev - HINT, .5); fx("ding", rev, .6)
        e = say(rev + .15, name); end = max(e + .55, rev + 2.2)
        scenes.append(dict(kind="state", start=round(s, 3), end=round(end, 3), count=round(cd, 3), secs=secs, hint=round(rev-HINT, 3), reveal=round(rev, 3), level=lvl, n=n, k=k, of=len(rows), state=name, note=NOTE.pop(name, None))); t = end
s, m = scene("intro", .45, [("I took",0),("No A",.3),("You get",.35),("The last",.35),("Ready",.35)], lead=.15)
fx("riser", s, .45); fx("whoosh", m[0]+1.2, .7)
for x in (.15, .85, 1.6, 2.35, 3.4): fx("pop", m[1]+x, .8)
fx("chime", m[1]+4.5, .5); fx("pop", m[2]+.2, .8); fx("pop", m[2]+2.3, .8); fx("clang", m[3]+1.6, .4); fx("whoosh", m[4]+.7, .8)
level("Level one")
s, m = scene("message", .3, [("Thirteen down",0)], text="13 down!", sub="If you're still perfect, don't celebrate yet.", emoji="🎉"); fx("cheer", s, .35)
level("Level two")
s, m = scene("subscribe", .35, [("Halfway",0)], text="Halfway there!", pct=52); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
level("Level three")
s, m = scene("message", .3, [("Still here",0)], text="Still here? Great!", sub="Now come the shortest ones.", emoji="💪"); fx("cheer", s, .3)
level("Level four")
s, m = scene("scores", .5, [("That's all",0),("Under",.3),("Twenty",.25),("Thirty-five",.25),("Forty-five",.25)]); fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", 1.0, [("One bonus",0),("Which",.35)]); fx("riser", s+.4, .5); fx("whoosh", m[0]+3.0, .7); fx("clang", m[0]+5.9, .4); fx("pop", m[1]+1.5, .8)
s, m = scene("end", 11.0, [("Thanks",0)]); fx("chime", s, .5)
assert pos == len(C) and n == 50 and not NOTE
json.dump(dict(duration=round(t, 3), scenes=scenes), open("src/english/quiz09.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
if "--no-sound" not in sys.argv: mix(load("assets/english-09/9.wav"), voice, sfx, t, "quiz09")
print("duration", int(t//60), "min", round(t % 60), "s;", n, "states;", len(voice), "clips;", round(t*30), "frames")
for x in scenes:
    if x["kind"] != "state": print(f"{int(x['start']//60)}:{int(x['start']%60):02d}", x["kind"], x.get("text", ""))
