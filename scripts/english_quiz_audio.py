"""Shared sound mixer for the English quiz videos: voice, effects and a self-made music loop."""
import os, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import lfilter
SR = 48000
def load(path):
    # ffmpeg reads it, because the voice tool writes a slightly wrong WAV header
    return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",path,"-f","f64le","-ar",str(SR),"-ac","1","-"], capture_output=True, check=True).stdout)
def mix(raw, voice, sfx, T, folder):
    os.makedirs(f"public/{folder}", exist_ok=True)
    N = int(T*SR) + SR//2
    v = np.zeros(N)
    voice.sort(key=lambda x: x[2])
    for (a, b, at), nx in zip(voice, voice[1:] + [None]):
        pre = min(.04, a); a -= pre; b += .07; at -= pre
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
        x = np.clip(x[:end], -1, 1); p = f"public/{folder}/{name}.mp3"
        subprocess.run(["ffmpeg","-y","-v","error","-f","f64le","-ar",str(SR),"-ac","1","-i","-",*extra,"-b:a","160k",p], input=x.tobytes(), check=True)
        print(p, os.path.getsize(p)//1024, "KB")
    out(v*.8, "voice", ["-af","volume=5dB,alimiter=limit=0.74:level=false"]); out(bus, "effects")
