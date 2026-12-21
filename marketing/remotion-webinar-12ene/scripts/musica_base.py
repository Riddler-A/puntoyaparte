#!/usr/bin/env python3
"""Pista de música base (sintetizada, sin derechos) para probar el ritmo de los videos.

Es un marcador de posición: para la versión final conviene una pista generada con ElevenLabs Music
o una licenciada. Uso: python3 scripts/musica_base.py [segundos] [salida.wav]
"""
import sys
import wave

import numpy as np

SR = 44100
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 36.0
OUT = sys.argv[2] if len(sys.argv) > 2 else "/tmp/musica_base.wav"
BPM = 96
beat = 60 / BPM
N = int(SR * DUR)
t = np.arange(N) / SR
rng = np.random.default_rng(7)


def nota(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tono(f, dur, vol=1.0, arm=(1, 0.4, 0.2, 0.1), ataque=0.02, caida=3.0):
    n = int(SR * dur)
    x = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * (k + 1) * x) for k, a in enumerate(arm))
    env = np.minimum(x / ataque, 1) * np.exp(-caida * x / dur)
    return vol * y * env


def mezcla(buf, sonido, inicio):
    i = int(inicio * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sonido))
    buf[i:j] += sonido[: j - i]


# Am - F - C - G (cada acorde dura 2 compases de 4 tiempos)
acordes = [(57, [0, 3, 7]), (53, [0, 4, 7]), (60, [0, 4, 7]), (55, [0, 4, 7])]
izq = np.zeros(N)
der = np.zeros(N)
compas = 4 * beat
pos = 0.0
k = 0
while pos < DUR:
    raiz, tri = acordes[k % 4]
    dur_acorde = 2 * compas
    # colchón
    for m in tri:
        f = nota(raiz + 12 + m)
        for lado, buf in ((-0.003, izq), (0.003, der)):
            x = tono(f * (1 + lado), dur_acorde + 0.6, 0.05, arm=(1, 0.3, 0.12), ataque=0.8, caida=0.7)
            mezcla(buf, x, pos)
    # bajo
    for b in range(8):
        x = tono(nota(raiz - 12), beat * 0.9, 0.16, arm=(1, 0.25), ataque=0.01, caida=2.4)
        mezcla(izq, x, pos + b * beat)
        mezcla(der, x, pos + b * beat)
    # arpegio suave en corcheas
    patron = [0, 1, 2, 1, 0, 2, 1, 2]
    for s in range(16):
        m = raiz + 24 + tri[patron[s % 8] % 3] + (12 if s % 8 == 7 else 0)
        x = tono(nota(m), beat * 0.9, 0.05, arm=(1, 0.3, 0.1), ataque=0.004, caida=5)
        buf = izq if s % 2 == 0 else der
        mezcla(buf, x, pos + s * beat / 2)
    pos += dur_acorde
    k += 1

# bombo y platillo muy suaves (entran después del primer compás)
for b in range(int(DUR / beat)):
    ti = b * beat
    if ti < compas:
        continue
    if b % 2 == 0:
        n = int(SR * 0.22)
        x = np.arange(n) / SR
        frec = 110 * np.exp(-x * 14) + 45
        kick = 0.22 * np.sin(2 * np.pi * np.cumsum(frec) / SR) * np.exp(-x * 11)
        mezcla(izq, kick, ti)
        mezcla(der, kick, ti)
    n = int(SR * 0.05)
    hat = 0.025 * rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 90)
    mezcla(izq, hat, ti + beat / 2)
    mezcla(der, hat, ti + beat / 2)

est = np.stack([izq, der], axis=1)
fade = np.minimum(1, np.minimum(t / 1.5, (DUR - t) / 2.5))
est *= fade[:, None]
est /= np.max(np.abs(est)) * 1.25
pcm = (est * 32767).astype(np.int16)
with wave.open(OUT, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print(OUT)
