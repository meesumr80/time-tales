"""English quiz 04, 60 flags: timeline and sound.
Writes src/english/quiz04.json and public/quiz04/voice.mp3, effects.mp3
Usage: python scripts/english-quiz-04.py"""
import json
from english_quiz_audio import load, mix
raw = load("assets/english-04/voice-raw.wav")
C = [list(x) for x in json.load(open("assets/english-04/cuts.json", encoding="utf8"))]
def fix(start, a, b):
    m = [c for c in C if c[0].startswith(start)]; assert len(m) == 1, start; m[0][1:] = [a, b]
# Corrected by hand from the pauses and the SRT
fix("That's all sixty", 256.243, 258.79); fix("Under twenty", 259.114, 262.802)
fix("Which country", 284.116, 289.055); fix("Thanks", 289.714, 292.884)
for x, y in zip(C, C[1:]): assert x[2] < y[1], (x, y)
# code, name, fact on screen, flags to compare it with
F = """us|United States|50 stars for 50 states
ca|Canada|The maple leaf has 11 points
jp|Japan
gb|United Kingdom
br|Brazil|27 stars in the blue circle
fr|France
it|Italy
de|Germany
cn|China
mx|Mexico|An eagle eating a snake
au|Australia
in|India|The wheel has 24 spokes
es|Spain
kr|South Korea
ch|Switzerland|Yes, the flag is a square
se|Sweden
ar|Argentina|The sun has a face
gr|Greece|9 stripes
tr|Turkey
jm|Jamaica|No red, no white, no blue
ie|Ireland
pt|Portugal
za|South Africa|6 colors in one flag
ua|Ukraine|Blue sky over yellow wheat fields
vn|Vietnam
sa|Saudi Arabia|Never flown at half-mast
nl|Netherlands|Remember this one!
np|Nepal|The only one that isn't a rectangle or a square
no|Norway
nz|New Zealand|Look for the red stars|au:Australia
pl|Poland|Upside down, it's another country|id:Indonesia,mc:Monaco
cl|Chile|Sorry, Texas!
is|Iceland|Swap red and blue, and it's Norway|no:Norway
cu|Cuba|Swap red and blue, and it's Puerto Rico|pr:Puerto Rico
hu|Hungary|The colors of Italy, lying down|it:Italy
ci|Ivory Coast|Ireland in reverse|ie:Ireland
at|Austria|Latvia's red is much darker|lv:Latvia
lu|Luxembourg|The Netherlands has a darker blue|nl:Netherlands
co|Colombia
ec|Ecuador|Look for the coat of arms|co:Colombia
bd|Bangladesh|Not Japan, and not Palau|jp:Japan,pw:Palau
qa|Qatar|Bahrain's flag is bright red|bh:Bahrain
sk|Slovakia|Look for the double cross|si:Slovenia
ml|Mali|With a green star, it's Senegal|sn:Senegal
hn|Honduras|5 stars and 2 blue stripes
lk|Sri Lanka|A lion holding a sword
bt|Bhutan|The land of the thunder dragon
pg|Papua New Guinea|A bird of paradise
mz|Mozambique|Yes, that's a rifle
sc|Seychelles
ki|Kiribati|A bird flying over the ocean
ls|Lesotho|A traditional hat
bz|Belize|Two men standing under a tree
kg|Kyrgyzstan|The middle shows the roof of a yurt
tm|Turkmenistan|Real carpet patterns
sz|Eswatini|A shield and two spears
vu|Vanuatu|A pig's tusk
nr|Nauru|The star is just below the line, like Nauru below the equator
km|Comoros|4 stripes and 4 stars for 4 islands
dm|Dominica|A purple parrot: very rare on a flag""".split("\n")
F = [(x.split("|") + ["", ""])[:4] for x in F]; assert len(F) == 60
SECS = [3, 3, 4, 5]
voice, sfx, scenes = [], [], []
t = 0.0; pos = 0; n = 0; lvl = 0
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
def level(first):
    global lvl
    lvl += 1; s, m = scene("level", .35, [(first, 0)], level=lvl); fx("whoosh", s, .8); fx("clang" if lvl > 2 else "chime", m[0], .55)
def rounds():
    """The flag is silent: nothing is said until the answer"""
    global t, pos, n
    secs = SECS[lvl-1]
    for k in range(15):
        ans, a, b = C[pos]; pos += 1; code, name, fact, like = F[n]; n += 1
        assert name.lower() in ans.lower(), (name, ans)
        s = t; fx("whoosh", s, .4); cd = s + .45
        for i in range(secs): fx("tick-fast" if i >= secs - 2 else "tick", cd + i, .8)
        fx("pop", cd + secs - 1, .6); rev = cd + secs; fx("ding", rev, .6)
        voice.append((a, b, rev + .15)); end = max(rev + .15 + b - a + .55, rev + (2.6 if fact else 1.9))
        d = dict(start=s, end=end, count=cd, reveal=rev)
        scenes.append({"kind": "flag", **{x: round(v, 3) for x, v in d.items()}, "secs": secs, "level": lvl, "n": n, "k": k, "code": code, "name": name, "fact": fact, "like": [x.split(":") for x in like.split(",") if x]}); t = end
s, m = scene("intro", .45, [("Sixty flags",0),("Level three",.3),("You see",.3),("Ready",.35)], lead=.25)
fx("riser", s, .45); fx("pop", m[0], .8); fx("clang", m[1]+.1, .45); fx("whoosh", m[2]-.1, .6); fx("whoosh", m[3]+.7, .8)
level("Level one"); rounds()
s, m = scene("message", .3, [("Fifteen down",0)], text="15 down!", sub="Don't celebrate yet.", emoji="🎉"); fx("cheer", s, .35)
level("Level two"); rounds()
s, m = scene("subscribe", .35, [("Halfway",0)]); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
level("Level three"); rounds()
s, m = scene("message", .3, [("Still here",0)], text="Still here?", sub="Almost nobody knows the next ones.", emoji="💪"); fx("cheer", s, .3)
level("Level four"); rounds()
s, m = scene("scores", .5, [("That's all",0),("Under",.3),("Twenty",.25),("Forty",.25),("Fifty-five",.25)]); fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", .6, [("One bonus",0),("Which",.35)]); fx("riser", s+.6, .5); fx("clang", m[0]+2.4, .4); fx("pop", m[0]+6.8, .7); fx("pop", m[1]+1.3, .8)
s, m = scene("end", 11.0, [("Thanks",0)]); fx("chime", s, .5)
assert pos == len(C) and n == 60, (pos, n)
json.dump(dict(duration=round(t, 3), scenes=scenes), open("src/english/quiz04.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
mix(raw, voice, sfx, t, "quiz04")
print("duration", int(t//60), "min", round(t % 60), "s;", n, "flags;", len(voice), "clips;", round(t*30), "frames")
