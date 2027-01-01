"""English quiz 05, 197 countries on the map: timeline and sound.
Writes src/english/quiz05.json and public/quiz05/voice.mp3, effects.mp3
Usage: python scripts/english-quiz-05.py"""
import json
import numpy as np
from english_quiz_audio import SR, load, mix
REG = json.load(open("src/english/quiz05-countries.json", encoding="utf8"))
# Corrected by hand from the pauses and a transcript: {part: {first words: (start, end)}}
FIX = {
1: {"Saint Kitts": (66.93, 70.21), "Did you": (71.04, 72.95)},
2: {"Part two": (0, 5.82), "Brazil": (6.42, 9.82), "Argentina": (10.43, 11.31), "Chile": (12.06, 13.86), "Peru": (14.57, 15.11), "Colombia": (15.84, 16.61), "Venezuela": (17.3, 18.28), "Ecuador": (19.08, 19.78), "Bolivia": (20.43, 21.28), "Uruguay": (22.02, 22.94), "Paraguay": (23.78, 26.27), "Guyana": (27.05, 27.88), "Suriname": (28.54, 32.14), "Thirty-five": (32.78, 35.85)},
3: {"Lithuania": (63.21, 66.91), "Luxembourg": (68.08, 68.86), "Malta": (69.67, 70.15), "Monaco": (71.01, 71.62), "Andorra": (72.48, 73.07), "Liechtenstein": (73.93, 74.72), "San Marino": (75.4, 76.17), "Vatican": (77.06, 79.68), "Eighty": (80.81, 84.6)},
4: {"Part four": (0, 3.17), "China": (3.3, 3.89), "India.": (4.65, 5.24), "Japan": (6.09, 6.77), "That's one": (85.06, 88.35)},
5: {"Mauritius": (114.79, 119.12), "Only fourteen": (119.97, 121.3)},
6: {"Kiribati": (30.69, 33.14), "You made": (33.81, 38.6), "Under": (39.41, 42.91), "Fifty to": (43.5, 46.06), "One hundred to": (46.82, 49.94), "One hundred and fifty": (50.31, 54.3), "One bonus": (54.87, 64.25), "Which": (64.8, 69.02), "Thanks": (69.37, 72.0)},  # the spoken tag "Amazed" before Kiribati is cut
}
C, raws, off = [], [], 0.0
for k in range(1, 7):
    c = [list(x) for x in json.load(open(f"assets/english-05/cuts-{k}.json", encoding="utf8"))]
    for w, (a, b) in FIX[k].items():
        m = [x for x in c if x[0].startswith(w)]; assert len(m) == 1, (k, w, len(m)); m[0][1:] = [a, b]
    r = load(f"assets/english-05/5.{k}.wav"); d = len(r)/SR
    for x, y in zip(c, c[1:]): assert x[2] < y[1], (k, x, y)
    for x in c:
        assert .3 < x[2] - x[1] and x[2] <= d + .01, (k, x, d)
        per = (x[2]-x[1]) / len(x[0]); assert .03 < per < .17, ("odd length", k, x, round(per, 3))
        C.append([x[0], x[1] + off, min(x[2], d - .11) + off])
    raws.append(r); off += d
raw = np.concatenate(raws)
voice, sfx, scenes = [], [], []
t = 0.0; pos = 0; n = 0; part = 0
def fx(name, at, vol=1.0): sfx.append((name, at, vol))
def scene(kind, after, clips, lead=.35, **kw):
    """clips: [(first words, gap before)]"""
    global t, pos
    s = t; at = t + lead; marks = []
    for w, gap in clips:
        c, a, b = C[pos]; assert c.startswith(w), (w, c); pos += 1
        at += gap; marks.append(round(at - s, 3)); voice.append((a, b, at)); at += b - a
    t = at + after
    scenes.append(dict(kind=kind, start=round(s, 3), end=round(t, 3), marks=marks, **kw)); return s, [s + m for m in marks]
def rounds(first):
    global t, pos, n, part
    r = REG[part]; part += 1; of = len(r["countries"])
    s, m = scene("level", .35, [(first, 0)], level=part, text=r["region"], count=of); fx("whoosh", s, .8); fx("chime", m[0], .5)
    for k, (code, name) in enumerate(r["countries"]):
        ans, a, b = C[pos]; pos += 1; n += 1
        assert name.lower() in ans.lower(), (name, ans)
        fact = ans.split("! ", 1)[1] if "! " in ans else ""
        s = t; fx("whoosh", s, .28); cd = s + .3
        for i in range(3): fx("tick-fast" if i else "tick", cd + i, .6)
        fx("pop", cd + 2, .4); rev = cd + 3; fx("ding", rev, .45)
        at = rev + .12; voice.append((a, b, at)); end = max(at + b - a + .35, rev + 1.35)
        d = dict(start=s, end=end, count=cd, reveal=rev)
        scenes.append({"kind": "map", **{x: round(v, 3) for x, v in d.items()}, "part": part, "region": r["region"], "n": n, "k": k, "of": of, "code": code, "name": name, "fact": fact}); t = end
def message(first, text, sub, emoji):
    s, m = scene("message", .4, [(first, 0)], text=text, sub=sub, emoji=emoji); fx("cheer", s, .3)
s, m = scene("intro", .45, [("One hundred and ninety",0),("Most people",.3),("A country",.3),("Ready",.35)], lead=.25)
fx("riser", s, .45); fx("pop", m[0], .8); fx("pop", m[0]+2.4, .8); fx("clang", m[1]+.6, .4); fx("whoosh", m[2]-.1, .6); fx("whoosh", m[3]+.7, .8)
rounds("Part one"); message("Did you", "All those islands?", "Be honest.", "🏝️")
rounds("Part two"); message("Thirty-five", "35 down!", "Count your points so far.", "🎉")
rounds("Part three"); s, m = scene("subscribe", .45, [("Eighty",0)], text="80 done!", pct=41); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
rounds("Part four"); message("That's one", "129 done!", "Take a deep breath.", "😮")
rounds("Part five"); message("Only fourteen", "Only 14 left!", "You're almost there.", "💪")
rounds("The last part")
s, m = scene("scores", .5, [("You made",0),("Under",.3),("Fifty",.25),("One hundred to",.25),("One hundred and",.25)]); fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", .6, [("One bonus",0),("Which",.35)]); fx("riser", s+.6, .5); fx("clang", m[0]+2.2, .4); fx("pop", m[1]+1.2, .8)
s, m = scene("end", 11.0, [("Thanks",0)]); fx("chime", s, .5)
assert pos == len(C) and n == 197, (pos, len(C), n)
json.dump(dict(duration=round(t, 3), scenes=scenes), open("src/english/quiz05.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
mix(raw, voice, sfx, t, "quiz05")
print("duration", int(t//60), "min", round(t % 60), "s;", n, "countries;", len(voice), "clips;", round(t*30), "frames")
for x in scenes:
    if x["kind"] in ("level", "scores", "bonus"): print(f"{int(x['start']//60)}:{int(x['start']%60):02d}", x["kind"], x.get("text", ""))
