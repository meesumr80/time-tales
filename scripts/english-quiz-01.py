"""English quiz 01: cuts the recording, builds the timeline and mixes the sound.
Writes src/english/quiz01.json, public/quiz01/voice.mp3 and public/quiz01/effects.mp3
Usage: python scripts/english-quiz-01.py"""
import json, subprocess, os
import numpy as np
from scipy.io import wavfile
from scipy.signal import lfilter
SR = 48000
RAW = "assets/english-01/voice-raw.wav"
# ffmpeg reads it, because the voice tool writes a slightly wrong WAV header
raw = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",RAW,"-f","f64le","-ar",str(SR),"-ac","1","-"], capture_output=True, check=True).stdout)

# (level, letters, clue text, clue emojis, clue in/out, fact, answer in/out, [code, name], second answer at)
R = [
 (1,"FR","Croissants, baguettes, and a very famous tower.","🥐 🥖 🧀",25.32,28.36,"The French call it the Hexagon, because of its shape.",29.20,33.24,["fr","France"]),
 (1,"SP","Flamenco was born here.","💃 🎶 👏",34.14,35.42,"",36.25,37.07,["es","Spain"]),
 (1,"ME","Where do tacos come from?","🌮 🌶️ 🥑",37.96,39.29,"",40.04,41.04,["mx","Mexico"]),
 (1,"IT","On the map, it looks like a boot.","👢 🗺️",41.65,43.69,"It has two smaller countries inside it: San Marino and Vatican City.",44.54,49.19,["it","Italy"]),
 (1,"EG","Pharaohs once ruled here.","👑 🐫 🏜️",49.87,51.59,"But Sudan actually has more pyramids.",52.39,55.24,["eg","Egypt"]),
 (1,"TH","Its capital is Bangkok.","🏙️ 🛺 🛕",55.95,57.27,"",58.10,58.73,["th","Thailand"]),
 (1,"CU","Famous for cigars, salsa, and classic cars.","🎺 💃 🚗",59.10,62.08,"The largest island in the Caribbean.",62.82,65.20,["cu","Cuba"]),
 (1,"RU","It's the biggest country on Earth.","🌍 📏 🥇",66.04,69.05,"It has 11 time zones.",69.87,72.45,["ru","Russia"]),
 (1,"IC","Volcanoes, glaciers, and hot springs, all on one island.","🌋 🧊 ♨️",73.22,76.65,"",77.55,78.07,["is","Iceland"]),
 (1,"UK","Careful. This one is a trap.","⚠️ 🤔 ⚠️",78.76,80.17,"The United Kingdom starts with UN.",80.90,85.97,["ua","Ukraine"]),
 (2,"VI","This country is shaped like a long letter S.","🗺️ 🐍",95.14,97.38,"",98.14,98.97,["vn","Vietnam"]),
 (2,"PE","The Incas built a city here, high in the mountains.","🏔️ 🦙 🏛️",99.93,102.42,"That city is Machu Picchu.",103.21,105.54,["pe","Peru"]),
 (2,"KE","Many of the world's best marathon runners come from here.","🏃 🏃‍♀️ 🥇",106.32,108.80,"",109.72,110.21,["ke","Kenya"]),
 (2,"PH","When this country is at war, it flies its flag upside down.","🚩 🙃",111.13,114.15,"It has more than 7,000 islands.",115.09,118.13,["ph","Philippines"]),
 (2,"HU","Its capital was once separate cities, on two sides of the Danube.","🏙️ 🌉 🏙️",118.72,122.11,"Buda and Pest became Budapest.",122.91,125.73,["hu","Hungary"]),
 (2,"JO","An ancient city here is carved into pink rock.","🏛️ 🪨 🏜️",126.30,130.13,"That city is Petra.",131.00,133.48,["jo","Jordan"]),
 (2,"CR","Its coast has more than a thousand islands.","🏝️ 🌊 ⛵",134.51,137.39,"The word cravat comes from the Croats.",138.21,141.67,["hr","Croatia"]),
 (2,"UG","The equator runs through it, and so does the Nile.","🌐 🌊 🐊",142.61,145.66,"",146.56,147.41,["ug","Uganda"]),
 (2,"RO","Count Dracula had his castle here. At least in the story.","🧛 🏰 🦇",148.33,152.16,"The home of Transylvania.",153.07,155.55,["ro","Romania"]),
 (2,"ET","The coffee plant comes from here.","☕ 🌱",156.47,159.88,"Its calendar has 13 months.",160.59,163.72,["et","Ethiopia"]),
 (3,"UR","A small country between two football giants.","⚽ 🤏 ⚽",174.13,177.00,"It won the very first World Cup, in 1930.",177.79,181.31,["uy","Uruguay"]),
 (3,"LU","It's tiny, it's rich, and its buses and trains are free.","💰 🚌 🚆",182.29,186.09,"The last grand duchy in the world.",186.91,190.33,["lu","Luxembourg"]),
 (3,"SR","An island famous for its tea.","🏝️ 🍵",191.15,192.92,"It used to be called Ceylon.",193.70,195.98,["lk","Sri Lanka"]),
 (3,"ZI","It once printed a $100 trillion note.","💵 🤯",196.96,199.89,"That note was still worth very little.",200.59,203.58,["zw","Zimbabwe"]),
 (3,"AZ","Its capital city lies below sea level.","🏙️ ⬇️ 🌊",204.17,207.13,"That city is Baku.",207.93,210.12,["az","Azerbaijan"]),
 (3,"RW","You can meet wild mountain gorillas here.","🦍 ⛰️ 🌿",210.72,213.24,"The land of a thousand hills.",214.07,216.64,["rw","Rwanda"]),
 (3,"BH","This country has a dragon on its flag.","🐉 🚩",217.25,219.48,"It sits high in the Himalayas.",220.25,222.71,["bt","Bhutan"]),
 (3,"DJ","A tiny country where the Red Sea meets the Gulf of Aden.","🌊 🤝 🌊",223.63,226.64,"It has the lowest point in all of Africa.",227.49,230.66,["dj","Djibouti"]),
 (3,"KY","Out of A, E, I, O, and U, this name uses only one.","🔤 ☝️",231.24,235.46,"Good luck spelling that one!",236.22,238.37,["kg","Kyrgyzstan"]),
 (3,"KI","These islands lie in all four hemispheres.","🏝️ 🧭 🌏",239.18,242.11,"The people there say “Kiri-bass”.",242.90,245.73,["ki","Kiribati"]),
 (4,"AU","","",0,0,"",258.32,260.41,["au","Australia"],259.75,["at","Austria"]),
 (4,"JA","","",0,0,"",261.40,263.36,["jp","Japan"],262.20,["jm","Jamaica"]),
 (4,"PO","","",0,0,"",264.20,266.11,["pl","Poland"],264.95,["pt","Portugal"]),
 (4,"GE","","",0,0,"",266.81,268.74,["de","Germany"],267.60,["ge","Georgia"]),
 (4,"FI","","",0,0,"",269.54,271.44,["fi","Finland"],270.38,["fj","Fiji"]),
 (4,"SL","","",0,0,"People mix them up all the time.",275.71,280.88,["sk","Slovakia"],276.60,["si","Slovenia"]),
 (4,"AR","","",0,0,"",281.57,283.85,["ar","Argentina"],282.70,["am","Armenia"]),
 (4,"SI","","",0,0,"",284.50,287.13,["sg","Singapore"],285.50,["sl","Sierra Leone"]),
 (4,"LA","","",0,0,"",287.61,289.44,["la","Laos"],288.40,["lv","Latvia"]),
 (4,"SU","","",290.19,291.33,"",291.93,294.00,["sd","Sudan"],292.85,["sr","Suriname"]),
]
voice, sfx, scenes = [], [], []
t = 0.0
def say(a, b, at):
    voice.append((a, b, at)); return at + b - a
def fx(name, at, vol=1.0): sfx.append((name, at, vol))
def scene(kind, dur_after, clips, lead=0.35, **kw):
    """clips: [(in, out, gap before)]; returns the start time of each clip"""
    global t
    s = t; at = t + lead; marks = []
    for a, b, gap in clips:
        at += gap; marks.append(round(at - s, 3)); at = say(a, b, at)
    t = at + dur_after
    scenes.append(dict(kind=kind, start=round(s, 3), end=round(t, 3), marks=marks, **kw))
    return s, [s + m for m in marks]

s, m = scene("intro", 0.45, [(1.45,3.52,0),(3.80,6.33,0.25),(6.65,9.74,0.3),(10.13,13.24,0.1),(13.62,19.40,0.3),(19.81,21.30,0.3)], lead=0.25)
fx("riser", s, .5); fx("thunk", s+1.0, .7)
for k in (0, .95, 1.75): fx("pop", m[2]+k, .7)
fx("chime", m[4], .6); fx("whoosh", m[5]+.7, .8)
def level(n, clips):
    s, m = scene("level", 0.35, clips, level=n); fx("whoosh", s, .8); fx("clang" if n == 4 else "chime", m[0], .55)
def rounds(n):
    global t
    for i, q in enumerate(R):
        if q[0] != n: continue
        lv, letters, clue, emo, ci, co, fact, ai, ao, first = q[:10]
        if letters == "SL":
            s, m = scene("message", 0.3, [(272.12,275.01,0)], text="5 down, 5 to go!", sub="Are you still counting?", emoji="✍️"); fx("whoosh", s, .6)
        s = t; fx("whoosh", s, .45); fx("pop", s+.12, .7); fx("pop", s+.27, .7)
        c = s + 0.5; cd = c
        if co: cd = say(ci, co, c) + 0.2
        else: cd = s + 0.8
        secs = 5 if lv == 4 else 3
        for k in range(secs): fx("tick-fast" if k >= secs-2 else "tick", cd+k, .8)
        rev = cd + secs; fx("ding", rev, .6)
        end = max(say(ai, ao, rev+.15) + .65, rev + 2.3)
        d = dict(kind="round", start=s, end=end, level=lv, n=i+1, letters=letters, clue=clue, emoji=emo, clueAt=c, count=cd, secs=secs, reveal=rev, fact=fact, answers=[dict(code=first[0], name=first[1], at=rev)])
        if lv == 4:
            d["answers"][0]["at"] = rev + .1
            at2 = rev + .15 + q[10] - ai
            d["answers"].append(dict(code=q[11][0], name=q[11][1], at=at2)); fx("pop", at2, .8)
        d["factAt"] = rev + (.15 + 278.2 - ai if letters == "SL" else .9)
        for k, v in list(d.items()):
            if isinstance(v, float): d[k] = round(v, 3)
        scenes.append(d); t = end
level(1, [(22.12,24.71,0)]); rounds(1)
s, m = scene("message", 0.3, [(86.88,90.74,0)], text="Level 1 done!", sub="10 out of 10? Then level 2 is for you.", emoji="🎉"); fx("cheer", s, .35)
level(2, [(91.50,94.33,0)]); rounds(2)
s, m = scene("subscribe", 0.35, [(164.71,168.69,0)]); fx("chime", s+.2, .5); fx("pop", s+2.9, .9)
level(3, [(169.37,173.42,0)]); rounds(3)
s, m = scene("message", 0.3, [(246.43,249.60,0)], text="Still here? Great!", sub="Now it gets really difficult.", emoji="💪"); fx("cheer", s, .3)
level(4, [(250.36,256.79,0)]); rounds(4)
s, m = scene("scores", 0.5, [(294.66,296.89,0),(297.43,300.96,.3),(301.43,304.10,.25),(304.82,307.54,.25),(308.12,311.44,.25)])
fx("cheer", s, .45)
for x in m[1:]: fx("pop", x, .8)
s, m = scene("bonus", 0.6, [(311.90,313.62,0),(314.18,315.35,.35),(315.80,319.06,.4),(319.67,324.29,.4)])
fx("riser", s+.6, .5); fx("clang", m[1], .4); fx("pop", m[3], .8)
s, m = scene("end", 11.0, [(324.94,327.62,0)]); fx("chime", s, .5)
T = t
for sc in scenes: sc["end"] = round(sc["end"], 3)
json.dump(dict(duration=round(T, 3), scenes=scenes), open("src/english/quiz01.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)

N = int(T*SR) + SR//2
v = np.zeros(N)
voice.sort(key=lambda x: x[2])
for (a, b, at), nx in zip(voice, voice[1:] + [None]):
    a -= .04; b += .07; at -= .04
    if nx: assert at + b - a <= nx[2], (a, b, at, nx)
    x = raw[int(a*SR):int(b*SR)].copy(); f = int(.015*SR)
    x[:f] *= np.linspace(0, 1, f); x[-3*f:] *= np.linspace(1, 0, 3*f)
    i = int(at*SR); v[i:i+len(x)] += x
fxbus = np.zeros(N); cache = {}
for name, at, vol in sfx:
    if name not in cache:
        r2, x = wavfile.read(f"public/sfx/{name}.wav"); assert r2 == SR; cache[name] = x.astype(float)/32768
    x = cache[name]; i = int(max(0, at)*SR); x = x[:N-i]; fxbus[i:i+len(x)] += x*vol*.42

# Music: a soft marimba and bass loop, written here from scratch, so no licence is needed
BPM = 104; beat = 60/BPM; bar = 4*beat; L = 16
loop = np.zeros(int(L*bar*SR)); hz = lambda n: 440*2**((n-69)/12)
def note(at, n, d, vol, kind):
    m_ = int(d*SR); q = np.arange(m_)/SR; f = hz(n)
    if kind == "mar": x = np.sin(2*np.pi*f*q)*np.exp(-q*7) + .25*np.sin(2*np.pi*f*4*q)*np.exp(-q*22)
    elif kind == "bass": x = (np.sin(2*np.pi*f*q) + .3*np.sin(4*np.pi*f*q))*np.exp(-q*3)*np.minimum(1, q*120)
    else: x = (np.sin(2*np.pi*f*q) + .5*np.sin(2*np.pi*f*1.003*q))*np.sin(np.pi*q/d)**.7
    x *= np.minimum(1, (d-q)*200); idx = (int(at*SR) + np.arange(m_)) % len(loop); np.add.at(loop, idx, x*vol)
ch = [(57,[69,72,76]),(53,[69,72,77]),(48,[67,72,76]),(55,[67,71,74])]*2 + [(50,[69,74,77]),(57,[69,72,76]),(53,[69,72,77]),(52,[68,71,76])]*2
pat = [0,None,2,1,None,2,1,None, 0,2,None,1,2,None,1,2]
rng = np.random.default_rng(4)
for b_, (root, tri) in enumerate(ch):
    for k in range(8):
        p = pat[k + 8*(b_ % 2)]
        if p is not None: note(b_*bar + k*beat/2, tri[p] + (12 if (b_ % 4 == 3 and k > 5) else 0), .7, .5, "mar")
    for k, n in ((0, root-12), (3, root-12), (4, root-5), (6, root-12)): note(b_*bar + k*beat/2, n, .5, .5, "bass")
    for n in tri: note(b_*bar, n-12, bar, .07, "pad")
    for k in range(8):
        m_ = int(.05*SR); x = np.diff(rng.standard_normal(m_+1))*np.exp(-np.arange(m_)/SR*90); i = int((b_*bar + k*beat/2)*SR); x = x[:len(loop)-i]; loop[i:i+len(x)] += x*(.05 if k % 2 else .025)
loop /= np.abs(loop).max()
music = np.tile(loop, N//len(loop) + 1)[:N]
# Quieter under the voice
env = lfilter([1/ (.25*SR)], [1, -(1 - 1/(.25*SR))], (np.abs(v) > .02).astype(float))
music *= .16 - .09*np.clip(env*2.2, 0, 1)
fade = int(4*SR); end = int(T*SR); music[end-fade:end] *= np.linspace(1, 0, fade); music[end:] = 0
music[:SR] *= np.linspace(.2, 1, SR)
bus = fxbus + music
peak = np.abs(v*.8 + bus).max(); print("peak before limit", round(peak, 2))
def out(x, name, extra=()):
    x = np.clip(x[:end], -1, 1); p = f"public/quiz01/{name}.mp3"
    subprocess.run(["ffmpeg","-y","-v","error","-f","f64le","-ar",str(SR),"-ac","1","-i","-",*extra,"-b:a","160k",p], input=x.tobytes(), check=True)
    print(p, os.path.getsize(p)//1024, "KB")
out(v*.8, "voice", ["-af","volume=5dB,alimiter=limit=0.74:level=false"]); out(bus, "effects")
print("duration", int(T//60), "min", round(T % 60), "s;", len(R), "rounds;", len(voice), "clips")
