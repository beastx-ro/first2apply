"""Generates the sound effects in public/sfx, so there are no licenses to worry about."""

import math
import struct
import wave
from pathlib import Path

RATE = 44100
OUT = Path(__file__).parent.parent / "public" / "sfx"


def save(name, samples):
    with wave.open(str(OUT / f"{name}.wav"), "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(RATE)
        f.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, s)) * 32767)) for s in samples))


def pop(freq):
    phase, out = 0.0, []
    for i in range(int(RATE * 0.16)):
        t = i / RATE
        phase += 2 * math.pi * freq * (1 + 0.9 * math.exp(-t * 60)) / RATE
        out.append(0.5 * min(1, t * 500) * math.exp(-t * 28) * math.sin(phase))
    return out


def womp():
    out = []
    for freq, length in [(196, 0.28), (155.6, 0.9)]:
        phase = 0.0
        for i in range(int(RATE * length)):
            t = i / RATE
            phase += 2 * math.pi * freq * (1 - 0.06 * t) / RATE
            tone = math.sin(phase) + 0.4 * math.sin(2 * phase) + 0.2 * math.sin(3 * phase)
            fade = min(1, t * 80) * math.exp(-t * 3.2) * min(1, (length - t) * 60)
            out.append(0.32 * fade * tone)
    return out


# one pop per flow, each a bit lower than the last
for index, freq in enumerate([660, 587, 523, 440, 392, 880]):
    save(f"pop-{index}", pop(freq))
save("womp", womp())
