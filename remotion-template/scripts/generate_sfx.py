#!/usr/bin/env python3
"""Generate crisp 48kHz WAV procedural SFX for Crimson Editorial Reel."""
import math
import os
import random
import struct
import wave

SAMPLE_RATE = 48000
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
os.makedirs(OUT_DIR, exist_ok=True)


def write_wav(filename: str, samples: list[float]) -> None:
    path = os.path.join(OUT_DIR, filename)
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            clamped = max(-1.0, min(1.0, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(frames))
    print(f"Generated {path} ({len(samples)/SAMPLE_RATE:.2f}s)")


def gen_whip_whoosh(duration: float = 0.28) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    out = []
    lp = 0.0
    random.seed(42)
    for i in range(n):
        t = i / SAMPLE_RATE
        p = i / n
        env = math.sin(math.pi * p) ** 1.4
        # Swept bandpass-like noise + low air thump
        noise = random.uniform(-1.0, 1.0)
        cutoff = 0.05 + 0.45 * math.sin(math.pi * p)
        lp = lp + cutoff * (noise - lp)
        sub = math.sin(2 * math.pi * (140 - 80 * p) * t) * math.exp(-t * 10) * 0.35
        out.append((lp * 0.85 * env + sub) * 0.75)
    return out


def gen_pop_accent(duration: float = 0.14) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 520 * math.exp(-t * 28) + 180
        env = math.exp(-t * 32)
        s = math.sin(2 * math.pi * freq * t) * env * 0.65
        out.append(s)
    return out


def gen_sub_impact(duration: float = 0.45) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 115 * math.exp(-t * 6) + 38
        env = math.exp(-t * 7.5)
        punch = math.sin(2 * math.pi * freq * t) * env
        click = math.sin(2 * math.pi * 800 * t) * math.exp(-t * 90) * 0.25
        out.append((punch * 0.8 + click) * 0.8)
    return out


def gen_click_rec(duration: float = 0.09) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 65)
        s = (math.sin(2 * math.pi * 1200 * t) + 0.5 * math.sin(2 * math.pi * 2400 * t)) * env * 0.45
        out.append(s)
    return out


if __name__ == "__main__":
    write_wav("whip_whoosh.wav", gen_whip_whoosh())
    write_wav("pop_accent.wav", gen_pop_accent())
    write_wav("sub_impact.wav", gen_sub_impact())
    write_wav("click_rec.wav", gen_click_rec())
