"""English quiz 07, 35 emoji words: timeline and sound.
Writes src/english/quiz07.json and public/quiz07/voice.mp3, effects.mp3
Usage: python scripts/english-quiz-07.py"""
import json, re
from english_quiz_audio import load, mix
SECS = [5, 6, 7, 8]
HINT = 2  # the first letter shows this many seconds before the answer
raw = load("assets/english-07/7.wav")
C = json.load(open("assets/english-07/cuts.json", encoding="utf8"))
# Word, emojis and parts come from the table in the notes
ROWS = re.findall(r"^\| (\d) \(\d s\) \| (.+?) \| (.+?) \| (.+?) \|", open("voiceovers/notes-english-07-emoji-words.md", encoding="utf8").read(), re.M)
NOTE = {"Toothbrush": "Please don't use that one!", "Honeymoon": "How sweet!", "Nightmare": "A mare is a female horse", "Bulldozer": "A bull having a doze", "Quarterback": "That coin is a quarter"}
def split(e, n=2):
    out = []
    for c in e:
        if out and (c in "\ufe0f\u20e3\u200d" or out[-1].endswith("\u200d")): out[-1] += c
        else: out.append(c)
    assert len(out) == n, (e, out); return out
voice, sfx, scenes = [], [], []
t = 0.0; pos = 0; n = 0; lvl = 0
def fx(name, at, vol=1.0): sfx.append((name, at, vol))
def say(at, start):
    global pos
    c, a, b = C[pos]; assert c.startswith(start), (start, c); pos += 1; voice.append((a, b, at)); return at + b - a
def scene(kind, after, clips, lead=.35, **kw):
    """clips: [(first words, gap before)]"""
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
    for k, (_, em, word, parts) in enumerate(rows):
        s = t; n += 1; fx("whoosh", s, .4); fx("pop", s+.2, .6); fx("pop", s+.5, .6)
        cd = s + .9; rev = cd + secs
        for i in range(secs): fx("tick-fast" if i >= secs-3 else "tick", cd + i, .8)
        fx("pop", rev - HINT, .6); fx("ding", rev, .6)
        e = say(rev + .15, word); end = max(e + .6, rev + 2.2)
        scenes.append(dict(kind="word", start=round(s, 3), end=round(end, 3), count=round(cd, 3), secs=secs, hint=round(rev-HINT, 3), reveal=round(rev, 3), level=lvl, n=n, k=k, of=len(rows), word=word, emojis=split(em), parts=parts.split(" + "), note=NOTE.pop(word, None))); t = end
s, m = scene("intro", .45, [("Two emojis",0),("You get",.35),("It starts easy",.35),("Ready",.35)], lead=.25)
fx("riser", s, .45); fx("pop", m[0]+.1, .8); fx("pop", m[0]+.5, .8); fx("chime", m[0]+1, .5)
fx("pop", m[1]+.2, .8); fx("pop", m[1]+1.8, .8); fx("pop", m[2]+.1, .8); fx("clang", m[2]+2.6, .4); fx("whoosh", m[3]+.8, .8)
level("Level one")
s, m = scene("message", .3, [("Nine down",0)], text="9 down!", sub="Still perfect? Let's change that.", emoji="🎉"); fx("cheer", s, .35)
level("Level two")
s, m = scene("subscribe", .35, [("Halfway",0)], text="Halfway there!", pct=51); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
level("Level three")
s, m = scene("message", .3, [("Still here",0)], text="Still here? Great!", sub="Now come the words that trick almost everyone.", emoji="💪"); fx("cheer", s, .3)
level("Level four")
s, m = scene("scores", .5, [("That's all",0),("Under",.3),("Fifteen",.25),("Twenty-five",.25),("Thirty-two",.25)]); fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", 1.0, [("One bonus",0),("What's",.35)]); fx("riser", s+.4, .5)
for i in range(3): fx("pop", m[0]+2.9+i*.35, .8)
fx("pop", m[1]+1.2, .8)
s, m = scene("end", 11.0, [("Thanks",0)]); fx("chime", s, .5)
assert pos == len(C) and n == 35 and not NOTE
json.dump(dict(duration=round(t, 3), scenes=scenes), open("src/english/quiz07.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
mix(raw, voice, sfx, t, "quiz07")
print("duration", int(t//60), "min", round(t % 60), "s;", n, "words;", len(voice), "clips;", round(t*30), "frames")
for x in scenes:
    if x["kind"] != "word": print(f"{int(x['start']//60)}:{int(x['start']%60):02d}", x["kind"], x.get("text", ""))
