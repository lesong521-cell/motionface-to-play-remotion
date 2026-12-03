"""Generate an original 98 BPM electronic score without external samples."""
from pathlib import Path
import wave
import numpy as np

SR = 48_000
DURATION = 634 / 30
OUT = Path(__file__).resolve().parents[1] / "public" / "audio" / "score.wav"
rng = np.random.default_rng(20261204)
audio = np.zeros((int(SR * DURATION), 2), dtype=np.float64)


def add(signal, start, gain=1.0, pan=0.0):
    i = int(start * SR)
    if i >= len(audio):
        return
    n = min(len(signal), len(audio) - i)
    left = np.sqrt((1 - pan) / 2)
    right = np.sqrt((1 + pan) / 2)
    audio[i : i + n, 0] += signal[:n] * gain * left
    audio[i : i + n, 1] += signal[:n] * gain * right


def env(length, attack=0.005, decay=0.18):
    t = np.arange(length) / SR
    return np.minimum(t / attack, 1.0) * np.exp(-t / decay)


def kick():
    t = np.arange(int(SR * 0.42)) / SR
    freq = 47 + 100 * np.exp(-t * 30)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    return np.sin(phase) * env(len(t), 0.002, 0.12) + rng.normal(0, 0.05, len(t)) * np.exp(-t * 90)


def hat(open_hat=False):
    duration = 0.22 if open_hat else 0.07
    t = np.arange(int(SR * duration)) / SR
    noise = rng.normal(0, 1, len(t))
    noise = np.concatenate([[0], np.diff(noise)])
    return noise * env(len(t), 0.001, 0.07 if open_hat else 0.018)


def clap():
    t = np.arange(int(SR * 0.22)) / SR
    noise = rng.normal(0, 1, len(t))
    bursts = sum(np.exp(-np.maximum(t - d, 0) * 55) * (t >= d) for d in (0, 0.018, 0.036))
    return noise * bursts * 0.35


def bass(freq, duration=0.38):
    t = np.arange(int(SR * duration)) / SR
    sig = np.sin(2 * np.pi * freq * t) + 0.28 * np.sin(2 * np.pi * freq * 2 * t)
    return sig * env(len(t), 0.008, duration * 0.7)


def pluck(freq, duration=0.55):
    t = np.arange(int(SR * duration)) / SR
    sig = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 2.01 * t)
    sig += 0.12 * np.sin(2 * np.pi * freq * 3.99 * t)
    return sig * env(len(t), 0.004, duration * 0.36)


beat = 60 / 98
# 8-bar harmonic loop, then a stripped-back final bar.
chords = [
    (55.00, [220.00, 261.63, 329.63]),
    (43.65, [174.61, 220.00, 261.63]),
    (65.41, [196.00, 261.63, 329.63]),
    (49.00, [196.00, 246.94, 293.66]),
]
for bar in range(9):
    start = 0.24 + bar * beat * 4
    root, notes = chords[bar % len(chords)]
    for b in range(4):
        when = start + b * beat
        add(kick(), when, 0.68 if b in (0, 2) else 0.44)
        add(hat(False), when + beat / 2, 0.075, 0.35 if b % 2 else -0.35)
        if bar > 0:
            add(hat(True), when + beat * 0.75, 0.04, -0.2)
        add(bass(root), when, 0.22)
    for b in (1, 3):
        add(clap(), start + b * beat, 0.14, 0.08)
    for idx, freq in enumerate(notes):
        for step in (0, 1.5, 2.5):
            add(pluck(freq), start + step * beat + idx * 0.012, 0.055, (idx - 1) * 0.28)

# Transition riser and final impact.
t = np.arange(int(SR * 1.1)) / SR
riser = rng.normal(0, 1, len(t)) * (t / 1.1) ** 2
add(riser, 17.05, 0.075)
add(kick(), 18.18, 0.9)
for i, freq in enumerate((110, 220, 329.63, 440)):
    add(pluck(freq, 1.8), 19.43 + i * 0.035, 0.11, (i - 1.5) * 0.18)

# Gentle stereo width and conservative limiting.
audio = np.tanh(audio * 1.18)
peak = np.max(np.abs(audio))
audio *= min(0.92 / max(peak, 1e-9), 1.5)
fade = int(SR * 0.35)
audio[-fade:] *= np.linspace(1, 0, fade)[:, None]
pcm = (np.clip(audio, -1, 1) * 32767).astype("<i2")
OUT.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(OUT), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print(f"Wrote {OUT} ({DURATION:.3f}s, 48 kHz stereo)")
