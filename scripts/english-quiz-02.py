"""English quiz 02, state capitals: timeline and sound.
Writes src/english/quiz02.json and public/quiz02/voice.mp3, effects.mp3
Usage: python scripts/english-quiz-02.py"""
import json, re
from english_quiz_audio import load, mix
raw = load("assets/english-02/voice-raw.wav")
C = [list(x) for x in json.load(open("assets/english-02/cuts.json", encoding="utf8"))]
def fix(start, a, b):
    m = [c for c in C if c[0].startswith(start)]; assert len(m) == 1, start; m[0][1:] = [a, b]
# Corrected by hand from the pauses and the SRT
fix("Baton Rouge", 122.32, 124.76); fix("Wisconsin", 125.47, 125.98); fix("Madison", 126.77, 127.37)
fix("Wyoming", 128.12, 128.64); fix("Cheyenne", 129.43, 130.15); fix("You're halfway", 130.61, 135.50)
fix("One bonus", 287.59, 295.59); fix("Can you name them", 296.19, 301.83); fix("Thanks", 302.44, 305.0)
for x, y in zip(C, C[1:]): assert x[2] < y[1], (x, y)
FACT = {"Austin":"The live music capital of the world","Denver":"Exactly one mile above sea level","Atlanta":"Coca-Cola was invented here","Phoenix":"The state capital with the most people","Honolulu":"It even has a royal palace","Nashville":"The home of country music","Columbus":"Not Cleveland, not Cincinnati","Des Moines":"You don't say either S","Sacramento":"Not Los Angeles, not San Francisco","Saint Paul":"Its twin, Minneapolis, is bigger","Raleigh":"Charlotte is bigger","Providence":"Smallest state, but not the smallest capital","Santa Fe":"The highest state capital: about 7,000 feet","Baton Rouge":"French for “red stick”","Albany":"Not New York City","Tallahassee":"Not Miami, not Orlando","Springfield":"Sorry, Chicago","Lansing":"Not Detroit","Harrisburg":"Not Philadelphia, not Pittsburgh","Olympia":"Not Seattle","Carson City":"Not Las Vegas","Jefferson City":"Not Saint Louis, not Kansas City","Annapolis":"Baltimore is much bigger","Juneau":"No road connects it to the rest of the state","Salem":"Not Portland. And not the witch trials Salem","Topeka":"Not Wichita","Montgomery":"Not Birmingham","Dover":"The capital of the very first state","Trenton":"Not Newark","Augusta":"Not Portland. Yes, Maine has one too","Lincoln":"Not Omaha","Charleston":"There's another one in South Carolina","Helena":"It started as a gold mining camp","Frankfort":"Not Louisville, not Lexington","Pierre":"Here, it rhymes with “deer”","Montpelier":"The smallest state capital in the country"}
voice, sfx, scenes = [], [], []
t = 0.0; pos = 0
def take(start):
    global pos
    c = C[pos]; assert c[0].startswith(start), (start, c); pos += 1; return c[1], c[2]
def fx(name, at, vol=1.0): sfx.append((name, at, vol))
def scene(kind, after, clips, lead=.35, **kw):
    """clips: [(first words, gap before)]"""
    global t
    s = t; at = t + lead; marks = []
    for w, gap in clips:
        a, b = take(w); at += gap; marks.append(round(at - s, 3)); voice.append((a, b, at)); at += b - a
    t = at + after
    scenes.append(dict(kind=kind, start=round(s, 3), end=round(t, 3), marks=marks, **kw)); return s, [s + m for m in marks]
n = 0; lvl = 0
def level(first):
    global lvl
    lvl += 1; s, m = scene("level", .35, [(first, 0)], level=lvl); fx("whoosh", s, .8); fx("clang" if lvl > 2 else "chime", m[0], .55)
def rounds(count):
    global t, pos, n
    for k in range(count):
        q, a, b = C[pos]; ans, a2, b2 = C[pos+1]; pos += 2; n += 1
        state = q.replace("And the last one. ", "").split(".")[0]; cap = ans.split("!")[0]
        s = t; fx("whoosh", s, .4); at = s + .4; voice.append((a, b, at)); cd = at + b - a + .15
        for i in range(3): fx("tick-fast" if i else "tick", cd+i, .8)
        fx("pop", cd+2, .7); rev = cd + 3; fx("ding", rev, .6)
        voice.append((a2, b2, rev+.15)); end = max(rev + .15 + b2 - a2 + .55, rev + 1.9)
        d = dict(kind="state", start=s, end=end, count=cd, reveal=rev)
        scenes.append({**{x: round(v, 3) if x != "kind" else v for x, v in d.items()}, "level": lvl, "n": n, "k": k, "of": count, "state": state, "capital": cap, "fact": FACT.pop(cap, "")}); t = end
s, m = scene("intro", .45, [("Fifty states",0),("And the biggest",.3),("I say",.3),("Get forty",.35),("Ready",.35)], lead=.25)
fx("riser", s, .45); fx("pop", m[0], .8); fx("pop", m[0]+1.1, .8); fx("clang", m[1]+1.5, .4); fx("whoosh", m[2]-.1, .6); fx("chime", m[3], .5); fx("whoosh", m[4]+.7, .8)
level("Level one"); rounds(12)
s, m = scene("message", .3, [("Twelve down",0)], text="12 down!", sub="Still perfect? Let's see.", emoji="🎉"); fx("cheer", s, .35)
level("Level two"); rounds(13)
s, m = scene("subscribe", .35, [("You're halfway",0)]); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
level("Level three"); rounds(13)
s, m = scene("message", .3, [("Still here",0)], text="Still here? Great!", sub="Now come the hardest ones.", emoji="💪"); fx("cheer", s, .3)
level("Level four"); rounds(12)
s, m = scene("scores", .5, [("That's all",0),("Under",.3),("Twenty",.25),("Thirty",.25),("Forty-five",.25)]); fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", .6, [("One bonus",0),("Can you",.35)]); fx("riser", s+.6, .5); fx("clang", m[0]+2.4, .4); fx("pop", m[1]+1.2, .8)
s, m = scene("end", 11.0, [("Thanks",0)]); fx("chime", s, .5)
assert pos == len(C) and n == 50 and not FACT, (pos, len(C), n, FACT)
json.dump(dict(duration=round(t, 3), scenes=scenes), open("src/english/quiz02.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
mix(raw, voice, sfx, t, "quiz02")
print("duration", int(t//60), "min", round(t % 60), "s;", n, "states;", len(voice), "clips")
