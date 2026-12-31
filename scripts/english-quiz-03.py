"""English quiz 03, geography test: timeline and sound.
Writes src/english/quiz03.json and public/quiz03/voice.mp3, effects.mp3
Usage: python scripts/english-quiz-03.py"""
import json
from english_quiz_audio import load, mix
raw = load("assets/english-03/voice-raw.wav")
C = [list(x) for x in json.load(open("assets/english-03/cuts.json", encoding="utf8"))]
def fix(start, a, b):
    m = [c for c in C if c[0].startswith(start)]; assert len(m) == 1, (start, len(m)); m[0][1:] = [a, b]
# Corrected by hand. Istanbul and the driest desert start later, because the voice read the tag "curious" aloud
fix("And most", 5.12, 10.11); fix("You get one", 10.39, 14.14); fix("Ready?", 14.66, 16.28); fix("Round one", 16.87, 20.31)
fix("Istanbul", 142.15, 144.70); fix("What is the driest", 268.73, 272.38); fix("Which country has the most people", 39.18, 41.34)
fix("Australia is", 93.62, 95.90); fix("Under twenty", 359.22, 361.98)
fix("One bonus", 374.21, 383.23); fix("Write all", 383.81, 388.36); fix("Thanks", 389.21, 391.70)
for x, y in zip(C, C[1:]): assert x[2] < y[1], (x, y)
# (emoji, options, right answer, short fact, map)
Q = [
 ("🌊","Atlantic|Pacific|Indian|Arctic","Pacific","Bigger than all the land on Earth","pacific"),
 ("🤏","Monaco|San Marino|Vatican City|Malta","Vatican City","","vatican"),
 ("🎡","Seine|Thames|Danube|Rhine","Thames","","thames"),
 ("👥","China|USA|India|Indonesia","India","It passed China in 2023","india"),
 ("🍁","Toronto|Vancouver|Montreal|Ottawa","Ottawa","Not Toronto!","canada"),
 ("🐪","Sahara|Gobi|Kalahari|Mojave","Sahara","Almost as big as the United States","sahara"),
 ("🗽","Italy|UK|France|Spain","France","","france"),
 ("🏔️","India|Nepal|Bhutan|Pakistan","Nepal","","nepal"),
 ("🦅","Texas|California|Montana|Alaska","Alaska","More than twice the size of Texas","alaska"),
 ("🐫","Asia|Africa|Europe","Africa","One part, the Sinai, is in Asia","egypt"),
 ("🌕","","True","By more than 300 miles","moon"), ("🦘","","False","It's Canberra","canberra"), ("🧱","","False","That's a myth","wall"),
 ("🌍","","True","Africa has 54","africa"), ("🤝","","True","Two small islands sit between them","bering"), ("🧊","","False","The names are misleading","greenland"),
 ("🎰","","True","Check the map!","reno"), ("🕌","","True","Europe and Asia","istanbul"), ("🛶","","False","More than 100 small islands","venice"), ("🧂","","True","A very salty one","deadsea"),
 ("","Texas:268,600|France:248,600","Texas","",""), ("","Alaska:665,400|Mexico:758,400","Mexico","",""), ("","Japan:145,900|Germany:137,800","Japan","Surprised?",""),
 ("","UK:94,100|Italy:116,300","Italy","",""), ("","California:163,700|Spain:195,100","Spain","",""), ("","Lake Superior:31,700|Switzerland:15,900","Lake Superior","Yes, a lake!",""),
 ("","Brazil:3,288,000|Australia:2,989,000","Brazil","",""), ("","Argentina:1,073,500|India:1,269,200","India","",""), ("","Canada:3,855,100|USA:3,796,700","Canada","Only just!",""),
 ("","Greenland:836,300|Africa:11,700,000","Africa","About 14 times bigger",""),
 ("🥝","Auckland|Hamilton|Christchurch|Wellington","Wellington","Not Auckland","wellington"),
 ("🤿","Lake Superior|Lake Baikal|Lake Victoria|Lake Titicaca","Lake Baikal","More than a mile deep","baikal"),
 ("💦","Canada|Zambia|Venezuela|Brazil","Venezuela","It's called Angel Falls","venezuela"),
 ("⛰️","Himalayas|Rockies|Alps|Andes","Andes","","andes"),
 ("⛴️","Gibraltar|Bosphorus|Hormuz|Malacca","Gibraltar","Only about 9 miles wide","gibraltar"),
 ("📜","Iran|Ethiopia|Sudan|Turkey","Ethiopia","","ethiopia"),
 ("🌿","Sargasso Sea|Coral Sea|Aral Sea|Tasman Sea","Sargasso Sea","Surrounded only by ocean currents","sargasso"),
 ("🕐","Russia|USA|France|UK","France","12 of them, one more than Russia","france"),
 ("🏖️","Uruguay|Ecuador|Paraguay|Guyana","Paraguay","","paraguay"),
 ("🌵","Sahara|Gobi|Namib|Atacama","Atacama","It's in Chile","atacama"),
 ("🏙️","","Astana","","astana"), ("🗺️","","Maine","Its only neighbor is New Hampshire","maine"), ("🔎","","The Gambia","","gambia"),
 ("🥨","","Nine","","germany"), ("⭕","","South Africa","","lesotho"), ("🥶","","Ulaanbaatar","The coldest capital city in the world","mongolia"),
 ("🌊","","Iran","","iran"), ("🏖️","","Bolivia & Paraguay","You saw one of them earlier","bolivia"), ("🚢","","Danube","It flows through 10 countries","danube"),
 ("🔒","","Liechtenstein & Uzbekistan","Knew both? Amazing!","double"),
]
assert len(Q) == 50
KIND = ["choice", "tf", "size", "choice", "open"]; SECS = [4, 3, 3, 4, 5]
voice, sfx, scenes = [], [], []
t = 0.0; pos = 0; n = 0; rnd = 0
def fx(name, at, vol=1.0): sfx.append((name, at, vol))
def scene(kind, after, clips, lead=.35, **kw):
    global t, pos
    s = t; at = t + lead; marks = []
    for w, gap in clips:
        p, a, b = C[pos]; assert p.startswith(w), (w, p); pos += 1
        at += gap; marks.append(round(at - s, 3)); voice.append((a, b, at)); at += b - a
    t = at + after
    scenes.append(dict(kind=kind, start=round(s, 3), end=round(t, 3), marks=marks, **kw)); return s, [s + m for m in marks]
def level(first):
    global rnd
    rnd += 1; s, m = scene("level", .35, [(first, 0)], level=rnd); fx("whoosh", s, .8); fx("clang" if rnd > 3 else "chime", m[0], .55)
def rounds():
    global t, pos, n
    typ, secs = KIND[rnd-1], SECS[rnd-1]
    for k in range(10):
        q, a, b = C[pos]; ans, a2, b2 = C[pos+1]; pos += 2
        emoji, opts, right, fact, mp = Q[n]; n += 1
        said = ans.lower().replace(", and ", " & ")
        assert right.lower() in said or (right == "UK"), (right, ans)
        opts = opts.split("|") if opts else (["TRUE", "FALSE"] if typ == "tf" else [])
        names = [o.split(":")[0] for o in opts]; ok = [x.lower() for x in names].index(right.lower()) if opts else -1
        s = t; fx("whoosh", s, .4); at = s + .4; voice.append((a, b, at)); cd = at + b - a + .15
        for i in range(len(opts) if typ == "choice" else 0): fx("pop", s + .55 + i*.14, .4)
        for i in range(secs): fx("tick-fast" if i >= secs-2 else "tick", cd+i, .8)
        rev = cd + secs; fx("ding", rev, .6); voice.append((a2, b2, rev+.15))
        end = max(rev + .15 + b2 - a2 + .55, rev + (2.6 if typ == "size" else 2.2))
        d = {x: round(v, 3) for x, v in dict(start=s, end=end, count=cd, reveal=rev).items()}
        text = q.replace("And the last one. ", "")
        scenes.append(dict(kind=typ, **d, secs=secs, level=rnd, n=n, k=k, question=text, emoji=emoji, options=names, areas=[o.split(":")[1] for o in opts] if typ == "size" else [], right=ok, answer=right, fact=fact, map=mp)); t = end
s, m = scene("intro", .45, [("Fifty",0),("And most",.3),("You get",.3),("Ready",.35)], lead=.25)
fx("riser", s, .45); fx("pop", m[0], .8); fx("pop", m[0]+1.4, .8); fx("pop", m[0]+2.9, .8); fx("trombone", m[1]+3.2, .25); fx("chime", m[2], .5); fx("whoosh", m[3]+.7, .8)
level("Round one"); rounds()
s, m = scene("message", .3, [("Ten questions",0)], text="10 questions done!", sub="Now it gets tricky.", emoji="🎉"); fx("cheer", s, .35)
level("Round two"); rounds()
level("Round three"); rounds()
s, m = scene("subscribe", .35, [("You've passed",0)], text="Past halfway!", pct=60); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
level("Round four"); rounds()
s, m = scene("message", .3, [("Forty questions",0)], text="40 questions done!", sub="30 points or more? You're doing great.", emoji="💪"); fx("cheer", s, .3)
level("Round five"); rounds()
s, m = scene("scores", .5, [("That's all",0),("Under",.3),("Twenty",.25),("Thirty",.25),("Forty-five",.25)]); fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", .6, [("One bonus",0),("Write all",.35)]); fx("riser", s+.6, .5); fx("clang", m[0]+2.6, .4); fx("pop", m[1]+.6, .8)
s, m = scene("end", 11.0, [("Thanks",0)]); fx("chime", s, .5)
assert pos == len(C) and n == 50, (pos, len(C), n)
json.dump(dict(duration=round(t, 3), scenes=scenes), open("src/english/quiz03.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
mix(raw, voice, sfx, t, "quiz03")
print("duration", int(t//60), "min", round(t % 60), "s;", n, "questions;", len(voice), "clips")
