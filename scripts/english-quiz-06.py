"""English quiz 06, 50 states from 3 clues: timeline and sound.
Writes src/english/quiz06.json and public/quiz06/voice.mp3, effects.mp3
Usage: python scripts/english-quiz-06.py"""
import json
import numpy as np
from english_quiz_audio import SR, load, mix
WAIT = 2.0  # seconds to think after clue 1 and clue 2. Clue 3 gets the 3 second timer
raw = load("assets/english-06/6.wav")
C = [list(x) for x in json.load(open("assets/english-06/cuts.json", encoding="utf8"))]
def fix(start, a, b):
    m = [c for c in C if c[0].startswith(start)]; assert len(m) == 1, (start, len(m)); m[0][1:] = [a, b]
# Corrected by hand from the pauses and a transcript
fix("Eight other states", 129.35, 130.84)   # said twice, the first one was wrong
fix("Dolly Parton", 131.78, 132.99); fix("Elvis lived here", 133.86, 135.55)
fix("I grow more corn", 393.41, 395.53)     # the spoken tag "Cheerful" is cut
fix("They call me Big Sky", 412.37, 414.05)  # the spoken tag "Excited" is cut
fix("One bonus", 563.88, 569.74); fix("Which four", 570.53, 576.13); fix("Thanks", 577.0, 579.28)
for x, y in zip(C, C[1:]): assert x[2] < y[1], (x, y)
# The voice says "Maine" instead of "New Hampshire", so that word comes from video 2 (same voice)
nh = [c for c in json.load(open("assets/english-02/cuts.json", encoding="utf8")) if c[0] == "New Hampshire."]; assert len(nh) == 1
v2 = load("assets/english-02/voice-raw.wav")[int((nh[0][1]-.15)*SR):int((nh[0][2]+.15)*SR)]
fix("New Hampshire", len(raw)/SR + .15, (len(raw)+len(v2))/SR - .15); raw = np.concatenate([raw, v2*1.1])

EMOJI = {
"Texas":"🤠⭐🏙️","Florida":"🐊🚀🏰","California":"📉🌲🎬","Arizona":"🕰️🌵🏜️","Hawaii":"🔤⚓🏝️","New York":"💦🏙️🎭","Nevada":"☀️🌊🎰","Alaska":"💰🏔️📏","Louisiana":"⛪🎷🎉","Georgia":"✊🍑✈️","Washington":"🍎☕🎩","Tennessee":"🧩🎤🕺",
"Colorado":"🏅🏔️🏙️","Illinois":"🎩🏢💨","Massachusetts":"🏀⛵🎓","Michigan":"💧🗺️🚗","Pennsylvania":"🐹📜🔔","Ohio":"👨‍🚀🎸🏙️","Utah":"🧂🏜️🏙️","Kentucky":"🦇🥃🏇","Minnesota":"🌊🎵🏞️","Wisconsin":"🏍️🧀🏈","Virginia":"🎩⛵🏢","North Carolina":"🥤🏀✈️","New Jersey":"👥🎲🌉",
"Missouri":"📖🐎🌉","Maryland":"🎶🦀🏙️","Oregon":"💧👟🌹","Alabama":"🚌🚀🎸","Indiana":"🕺🗣️🏎️","Kansas":"✈️🌻👠","New Mexico":"🌶️💥🛸","Oklahoma":"🐎🍳🎭","South Carolina":"💣🌴🏖️","Idaho":"🏈💎🥔","Iowa":"🐖⚾🌽","Mississippi":"🎤🎷🌊","Montana":"⛰️🧊🌌",
"Arkansas":"💎🛒🏛️","Maine":"🗣️👻🦞","Nebraska":"🥤💵🏙️","Connecticut":"📞📺🎓","Delaware":"3️⃣🥇🏛️","South Dakota":"🏍️🏜️🗿","West Virginia":"⚔️⛰️🎸","New Hampshire":"🏖️🌬️🦅","Vermont":"1️⃣🍦🍁","North Dakota":"📍🤠🏙️","Rhode Island":"📜🏰🤏","Wyoming":"🗳️🌋👤"}
TEXT = [("Martin Luther King Junior","Martin Luther King Jr."),("only thirteen letters","only 13 letters"),("about two cents","about 2 cents"),("More than fifty of","More than 50 of"),("fourteen thousand feet","14,000 feet"),("land of ten thousand lakes","Land of 10,000 Lakes"),("five-hundred-mile","500-mile"),("sweet home","Sweet Home"),("thirty-six years","36 years"),("original thirteen","original 13"),("live free or die","Live Free or Die")]
used = set()
def show(x):
    for a, b in TEXT:
        if a in x: x = x.replace(a, b); used.add(a)
    return x
def split(e):
    out = []
    for c in e:
        if out and (c in "\ufe0f\u20e3\u200d" or out[-1].endswith("\u200d")): out[-1] += c
        else: out.append(c)
    assert len(out) == 3, (e, out); return out
voice, sfx, scenes = [], [], []
t = 0.0; pos = 0; n = 0; lvl = 0
def fx(name, at, vol=1.0): sfx.append((name, at, vol))
def say(at, start=""):
    global pos
    c, a, b = C[pos]; assert c.startswith(start), (start, c); pos += 1; voice.append((a, b, at)); return c, at + b - a
def scene(kind, after, clips, lead=.35, **kw):
    """clips: [(first words, gap before)]"""
    global t
    s = t; at = t + lead; marks = []
    for w, gap in clips:
        at += gap; marks.append(round(at - s, 3)); at = say(at, w)[1]
    t = at + after
    scenes.append(dict(kind=kind, start=round(s, 3), end=round(t, 3), marks=marks, **kw)); return s, [s + m for m in marks]
def level(first):
    global lvl
    lvl += 1; s, m = scene("level", .35, [(first, 0)], level=lvl); fx("whoosh", s, .8); fx("clang" if lvl > 2 else "chime", m[0], .55)
def rounds(count):
    global t, n
    for k in range(count):
        s = t; n += 1; fx("whoosh", s, .4); at = s + .4; clues = []
        for i in range(3):
            fx("pop", at - .12, .45); c, e = say(at); clues.append([show(c).rstrip("."), round(at, 3), round(e, 3)])
            if i < 2: fx("tick", e + .1, .35); fx("tick", e + 1.05, .35); at = e + WAIT
        cd = e + .15
        for i in range(3): fx("tick-fast" if i else "tick", cd + i, .8)
        fx("pop", cd + 2, .6); rev = cd + 3; fx("ding", rev, .6)
        name, e = say(rev + .15); name = name.rstrip("!"); end = max(e + .6, rev + 2.3)
        em = split(EMOJI.pop(name))
        scenes.append(dict(kind="clue", start=round(s, 3), end=round(end, 3), count=round(cd, 3), reveal=round(rev, 3), level=lvl, n=n, k=k, of=count, state=name, clues=[x + [y] for x, y in zip(clues, em)])); t = end
s, m = scene("intro", .45, [("I'm thinking",0),("Get it after",.35),("The first clue",.35),("Ready",.35)], lead=.25)
fx("riser", s, .45); fx("pop", m[0]+1.5, .8)
for x in (.2, 3.1, 5.3): fx("pop", m[1]+x, .8)
fx("clang", m[2]+1.2, .4); fx("chime", m[2]+4.2, .5); fx("whoosh", m[3]+.7, .8)
level("Level one"); rounds(12)
s, m = scene("message", .3, [("Twelve down",0)], text="12 down!", sub="How many points do you have?", emoji="🎉"); fx("cheer", s, .35)
level("Level two"); rounds(13)
s, m = scene("subscribe", .35, [("That's half",0)], text="Halfway there!", pct=50); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
level("Level three"); rounds(13)
s, m = scene("message", .3, [("Still here",0)], text="Still here? Great!", sub="Now come the hardest ones.", emoji="💪"); fx("cheer", s, .3)
level("Level four"); rounds(12)
s, m = scene("scores", .5, [("That's all",0),("Under",.3),("Fifty",.25),("Ninety",.25),("One hundred",.25)]); fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", .6, [("One bonus",0),("Which",.35)]); fx("riser", s+.6, .5); fx("clang", m[0]+2.2, .4); fx("pop", m[1]+1.5, .8)
s, m = scene("end", 11.0, [("Thanks",0)]); fx("chime", s, .5)
assert pos == len(C) and n == 50 and not EMOJI and len(used) == len(TEXT), (pos, len(C), n, EMOJI, [a for a, _ in TEXT if a not in used])
json.dump(dict(duration=round(t, 3), scenes=scenes), open("src/english/quiz06.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
mix(raw, voice, sfx, t, "quiz06")
print("duration", int(t//60), "min", round(t % 60), "s;", n, "states;", len(voice), "clips;", round(t*30), "frames")
for x in scenes:
    if x["kind"] != "clue": print(f"{int(x['start']//60)}:{int(x['start']%60):02d}", x["kind"], x.get("text", ""))
