#!/usr/bin/env python3
"""Genera los videos de anuncios del webinar del 12 de enero (Dra. Patricia Lamas).

Uso:
  python3 generar.py                 # renderiza los 6 videos en salida/
  python3 generar.py v3              # solo uno
  python3 generar.py --still v3 12.5 # un cuadro (PNG) del video v3 en el segundo 12.5

Solo necesita Pillow y ffmpeg. Todo el texto sale de la página /webinar/enero-12 del sitio:
no se afirma nada de la sesión del 28, de los niveles de la fila ni de la duración.
"""
import math
import subprocess
import sys
from functools import lru_cache
from multiprocessing import Pool
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

AQUI = Path(__file__).parent
W, H, FPS = 1080, 1920, 24

# Paleta oficial
TINTA = (28, 26, 26)
CORAL = (255, 68, 56)
CHISPA = (247, 183, 51)
PAPEL = (250, 246, 240)
CORAL_SUAVE = (255, 227, 222)
GRIS = (58, 54, 54)

FUENTES = {
    "titulo": AQUI / "fuentes/inter-tight-latin-700-normal.woff",
    "texto": AQUI / "fuentes/inter-latin-400-normal.woff",
    "texto_b": AQUI / "fuentes/inter-latin-600-normal.woff",
    "cita": AQUI / "fuentes/fraunces-latin-400-italic.woff",
    "cita_b": AQUI / "fuentes/fraunces-latin-600-italic.woff",
}


# ---------------------------------------------------------------- utilidades
@lru_cache(None)
def fuente(nombre, tam):
    return ImageFont.truetype(str(FUENTES[nombre]), tam)


def ease(x):
    x = min(max(x, 0.0), 1.0)
    return 1 - (1 - x) ** 3


def prog(t, t0, dur=0.5):
    return ease((t - t0) / dur)


def envolver(texto, f, maxw):
    salida = []
    for parrafo in texto.split("\n"):
        actual = ""
        for palabra in parrafo.split(" "):
            prueba = (actual + " " + palabra).strip()
            if actual and maxw and f.getlength(prueba) > maxw:
                salida.append(actual)
                actual = palabra
            else:
                actual = prueba
        salida.append(actual)
    return salida


@lru_cache(maxsize=4096)
def txt(texto, nombre="texto", tam=48, color=PAPEL, maxw=None, align="left", lh=1.18, limite=None):
    f = fuente(nombre, tam)
    lineas = envolver(texto, f, maxw)
    anchos = [f.getlength(l) for l in lineas]
    w = int(max(anchos)) + 6
    alto = int(tam * lh)
    img = Image.new("RGBA", (w, alto * len(lineas) + int(tam * 0.3)), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    restante = limite if limite is not None else 10**9
    for i, l in enumerate(lineas):
        visible = l[: max(restante, 0)]
        restante -= len(l) + 1
        if not visible:
            continue
        x = 0 if align == "left" else (w - anchos[i]) / 2 if align == "center" else w - anchos[i]
        d.text((x, i * alto), visible, font=f, fill=color)
    return img


_fade_cache = {}


def con_alfa(img, a):
    nivel = int(round(a * 20))
    clave = (id(img), nivel)
    r = _fade_cache.get(clave)
    if r is None:
        al = img.getchannel("A").point(lambda v: v * nivel // 20)
        r = img.copy()
        r.putalpha(al)
        if len(_fade_cache) > 3000:
            _fade_cache.clear()
        _fade_cache[clave] = r
    return r


def poner(cv, img, x, y, a=1.0, centro=False):
    if a <= 0.01:
        return
    if centro:
        x = x - img.width / 2
    if a < 0.98:
        img = con_alfa(img, a)
    cv.paste(img, (int(x), int(y)), img)


def aparece(cv, img, x, y, t, t0, centro=False, dy=36, dur=0.55):
    p = prog(t, t0, dur)
    poner(cv, img, x, y + dy * (1 - p), p, centro)


def pila(cv, t, items, y0, gap=26, x=540, centro=True):
    """Apila imágenes de texto; la posición es fija aunque aún no aparezcan."""
    y = y0 + 110
    for img, t0 in items:
        aparece(cv, img, x, y, t, t0, centro=centro)
        y += img.height + gap
    return y


@lru_cache(None)
def fondo_oscuro():
    base = Image.new("RGB", (W, H), TINTA)
    brillo = Image.new("RGB", (W, H), TINTA)
    d = ImageDraw.Draw(brillo)
    d.ellipse((380, 1250, 1300, 2150), fill=(120, 36, 32))
    d.ellipse((-300, -350, 520, 330), fill=(70, 52, 22))
    brillo = brillo.filter(ImageFilter.GaussianBlur(220))
    return Image.blend(base, brillo, 0.85)


@lru_cache(None)
def fondo_papel():
    return Image.new("RGB", (W, H), PAPEL)


def lienzo_oscuro():
    return fondo_oscuro().copy()


def marca_agua(cv, t=99):
    d = ImageDraw.Draw(cv)
    d.ellipse((90, 112, 118, 140), fill=CORAL)
    poner(cv, txt("punto y aparte", "titulo", 38, PAPEL), 132, 100)


def circulo(tam, color):
    ss = 4
    img = Image.new("RGBA", (tam * ss, tam * ss), (0, 0, 0, 0))
    ImageDraw.Draw(img).ellipse((0, 0, tam * ss - 1, tam * ss - 1), fill=color)
    return img.resize((tam, tam), Image.LANCZOS)


@lru_cache(None)
def sprite_circulo(tam, color):
    return circulo(tam, color)


@lru_cache(None)
def foto_patricia(tam, anillo=0):
    foto = Image.open(AQUI / "assets/patricia.png").convert("RGBA")
    if anillo:
        total = tam + 2 * anillo
        base = sprite_circulo(total, CORAL).copy()
        base.alpha_composite(foto.resize((tam, tam), Image.LANCZOS), (anillo, anillo))
        return base
    return foto.resize((tam, tam), Image.LANCZOS)


@lru_cache(None)
def logo():
    return Image.open(AQUI / "assets/logo.png").convert("RGB")


def caja(cv, caja_, fill, radio=28):
    ImageDraw.Draw(cv).rounded_rectangle(caja_, radius=radio, fill=fill)


def linea_progreso(cv, pts, p, color, ancho=10):
    """Dibuja una polilínea hasta la fracción p de su recorrido."""
    d = ImageDraw.Draw(cv)
    largos = [math.dist(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
    meta = sum(largos) * p
    acum = 0
    for i, l in enumerate(largos):
        if acum + l <= meta:
            d.line([pts[i], pts[i + 1]], fill=color, width=ancho)
        else:
            f = (meta - acum) / l
            fin = (pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f)
            d.line([pts[i], fin], fill=color, width=ancho)
            break
        acum += l
    for pt in pts[: 1 + sum(1 for i in range(len(largos)) if sum(largos[: i + 1]) <= meta)]:
        d.ellipse((pt[0] - ancho / 2, pt[1] - ancho / 2, pt[0] + ancho / 2, pt[1] + ancho / 2), fill=color)


# ---------------------------------------------------------------- tarjeta final (todas)
def tarjeta_final(t, pre=None, cta="Entra a la fila"):
    cv = fondo_papel().copy()
    lg = logo()
    esc = 1.45
    lg2 = lg.resize((int(lg.width * esc), int(lg.height * esc)), Image.LANCZOS).convert("RGBA")
    p = prog(t, 0.1, 0.6)
    poner(cv, lg2, 540, 210 + 30 * (1 - p), p, centro=True)
    aparece(cv, txt("evidencia dura", "titulo", 124, TINTA), 540 - 20, 610, t, 0.4, centro=True)
    punto = txt(".", "titulo", 124, CORAL)
    ancho = fuente("titulo", 124).getlength("evidencia dura")
    aparece(cv, punto, 540 - 20 + ancho / 2 + 2, 610, t, 0.4)
    aparece(cv, txt("con la Dra. Patricia Lamas", "cita", 54, TINTA), 540, 790, t, 0.7, centro=True)
    aparece(cv, txt("MAR 12 ENE · 9:00 A. M. · GRATIS", "texto_b", 42, CORAL), 540, 890, t, 0.9, centro=True)
    y = 1010
    if pre:
        aparece(cv, txt(pre, "texto", 44, TINTA, maxw=860, align="center"), 540, y, t, 1.1, centro=True)
        y += 130
    # botón
    pb = prog(t, 1.4, 0.5)
    bw, bh = 760, 150
    esc_b = 0.85 + 0.15 * pb + 0.04 * math.sin(max(t - 1.9, 0) * 4) * (1 if t > 1.9 else 0)
    boton = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    ImageDraw.Draw(boton).rounded_rectangle((0, 0, bw - 1, bh - 1), radius=75, fill=CORAL)
    tb = txt(cta, "titulo", 62, PAPEL)
    boton.alpha_composite(tb, ((bw - tb.width) // 2, (bh - tb.height) // 2 - 4))
    boton = boton.resize((int(bw * esc_b), int(bh * esc_b)), Image.LANCZOS)
    poner(cv, boton, 540, y, pb, centro=True)
    aparece(cv, txt("100 lugares · punto-y-aparte.com/webinar", "texto_b", 36, TINTA), 540, y + 190, t, 1.8, centro=True)
    return cv


# ---------------------------------------------------------------- transiciones y render
DUR_WIPE = 0.5


def wipe(cv, t, cortes):
    for c in cortes:
        p = (t - (c - DUR_WIPE / 2)) / DUR_WIPE
        if 0 <= p <= 1:
            x = -W + 2 * W * p if p < 0.5 else 0
            if p < 0.5:
                x0, x1 = -W + 2 * W * p, 2 * W * p
            else:
                x0, x1 = 2 * W * (p - 0.5), W + 2 * W * (p - 0.5)
            ImageDraw.Draw(cv).rectangle((max(x0, 0), 0, min(x1, W), H), fill=CORAL)
            return


def render_cuadro(escenas, t):
    """escenas: lista de (inicio, función(t_local) -> imagen)."""
    idx = 0
    for i, (ini, _) in enumerate(escenas):
        if t >= ini - DUR_WIPE / 4 * (1 if i else 0):
            idx = i
    ini, fn = escenas[idx]
    cv = fn(max(t - ini, 0))
    wipe(cv, t, [e[0] for e in escenas[1:]])
    return cv


def escribir(nombre, escenas, dur):
    salida = AQUI / "salida" / f"{nombre}.mp4"
    salida.parent.mkdir(exist_ok=True)
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
         "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", str(salida)],
        stdin=subprocess.PIPE,
    )
    for n in range(int(dur * FPS)):
        ff.stdin.write(render_cuadro(escenas, n / FPS).tobytes())
    ff.stdin.close()
    ff.wait()
    return nombre


# ================================================================= VIDEO 1
# El mito: "ser responsable me haría ganar menos"
def v1_gancho(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Pagar a tiempo a tus proveedores.", "titulo", 62, PAPEL, 900, "center"), 0.3),
        (txt("Capacitar a tu gente.", "titulo", 62, PAPEL, 900, "center"), 1.4),
        (txt("Dar buen trato a tu equipo.", "titulo", 62, PAPEL, 900, "center"), 2.5),
        (txt("¿De verdad te cuesta margen?", "titulo", 92, CORAL, 900, "center", lh=1.1), 3.9),
    ], 480, gap=44)
    return cv


def v1_calculadora(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Viernes, 7:00 p. m.", "cita", 66, CHISPA, 900, "center"), 0.2),
        (txt("La oficina ya está vacía.", "texto", 46, PAPEL, 900, "center"), 1.0),
        (txt("Tú sigues con la calculadora y la nómina.", "texto", 46, PAPEL, 800, "center"), 1.9),
    ], 330, gap=18)
    # panel de margen
    p = prog(t, 3.0, 0.6)
    panel = (90, 800, 990, 1480)
    if p > 0:
        caja(cv, panel, (44, 40, 40))
        poner(cv, txt("MARGEN", "texto_b", 36, (190, 182, 172)), 140, 840, p)
        niveles = [(4.2, 0.80), (6.0, 0.60), (7.8, 0.38)]
        nivel, previo = 1.0, 1.0
        for ts, valor in niveles:
            if t >= ts:
                nivel = previo + (valor - previo) * prog(t, ts, 0.7)
            previo = valor
        d = ImageDraw.Draw(cv)
        d.rounded_rectangle((140, 910, 940, 970), radius=30, fill=(70, 64, 64))
        ancho = 800 * nivel
        mezcla = tuple(int(CHISPA[i] + (CORAL[i] - CHISPA[i]) * (1 - nivel) / 0.62) for i in range(3))
        d.rounded_rectangle((140, 910, 140 + max(ancho, 60), 970), radius=30, fill=mezcla)
        items = [
            (3.6, "+  Pago puntual a proveedores"),
            (5.4, "+  Capacitación para tu gente"),
            (7.2, "+  Buen trato al equipo"),
        ]
        for i, (ts, texto) in enumerate(items):
            y = 1040 + i * 120
            aparece(cv, txt(texto, "texto_b", 46, PAPEL), 140, y, t, ts, dy=24)
            if t > ts + 0.5:
                d.polygon([(880, y + 12), (930, y + 12), (905, y + 50)], fill=CORAL)
    return cv


def v1_baja(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Cada vez que sumas algo «social»,", "texto", 54, PAPEL, 900, "center"), 0.3),
        (txt("el número baja.", "titulo", 110, CORAL, 900, "center"), 1.3),
    ], 700, gap=24)
    return cv


def v1_giro(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("¿Y si lo que te cuesta", "cita", 84, CHISPA, 900, "center"), 0.3),
        (txt("es no hacerlo?", "cita_b", 100, PAPEL, 900, "center"), 1.2),
    ], 700, gap=20)
    return cv


def v1_prueba(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Cinco años de datos.", "titulo", 96, PAPEL, 900, "center", lh=1.1), 0.3),
        (txt("De 2017 a 2021.", "texto_b", 56, CHISPA, 900, "center"), 1.1),
        (txt("Los presenta la Dra. Patricia Lamas el 12 de enero.", "texto", 42, (214, 206, 196), 800, "center"), 2.0),
    ], 650, gap=30)
    return cv


# ================================================================= VIDEO 2
# Dos empresas, la misma crisis (contraste)
def v2_gancho(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Dos empresas.", "titulo", 118, PAPEL, 900, "center", lh=1.05), 0.3),
        (txt("La misma crisis.", "titulo", 118, CORAL, 900, "center", lh=1.05), 1.3),
        (txt("Marzo de 2020. Cae la demanda.", "texto", 46, (214, 206, 196), 800, "center"), 2.6),
    ], 640, gap=34)
    # línea que cae
    p = prog(t, 3.0, 1.2)
    if p > 0:
        pts = [(140, 1300), (330, 1250), (520, 1280), (700, 1450), (940, 1560)]
        linea_progreso(cv, pts, p, CORAL, 12)
    return cv


def v2_comparacion(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    # Empresa A
    caja(cv, (70, 250, 1010, 880), (46, 42, 42))
    poner(cv, txt("EMPRESA A", "texto_b", 40, (190, 182, 172)), 120, 290, prog(t, 0.2))
    itemsA = ["Donativos y voluntariado una vez al año", "Aprieta el precio a sus proveedores", "Patrocinios pensados para la foto"]
    for i, s in enumerate(itemsA):
        aparece(cv, txt(s, "texto", 46, PAPEL, 820), 120, 370 + i * 150, t, 0.7 + i * 0.9, dy=24)
    # Empresa B
    caja(cv, (70, 930, 1010, 1560), (255, 227, 222))
    poner(cv, txt("EMPRESA B", "texto_b", 40, CORAL), 120, 970, prog(t, 4.0))
    itemsB = ["Buen trato y desarrollo de su gente", "Pagos puntuales a proveedores", "Proyectos filtrados por su efecto en el margen"]
    for i, s in enumerate(itemsB):
        aparece(cv, txt(s, "texto_b", 46, TINTA, 820), 120, 1050 + i * 150, t, 4.5 + i * 0.9, dy=24)
    return cv


def v2_pregunta(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Cinco años después,", "texto_b", 56, PAPEL, 900, "center"), 0.3),
        (txt("¿cuál resistió mejor?", "cita", 100, CHISPA, 900, "center"), 1.1),
    ], 520, gap=26)
    # dos líneas que suben y terminan en "?"
    pa = prog(t, 2.2, 1.6)
    ptsA = [(140, 1420), (360, 1380), (560, 1330), (760, 1300), (900, 1280)]
    ptsB = [(140, 1470), (360, 1400), (560, 1340), (760, 1280), (900, 1220)]
    if pa > 0:
        linea_progreso(cv, ptsA, pa, (140, 132, 124), 12)
        linea_progreso(cv, ptsB, pa, CORAL, 12)
    poner(cv, txt("?", "titulo", 150, PAPEL), 935, 1090, prog(t, 3.8, 0.4))
    poner(cv, txt("Ejemplo ilustrativo", "texto", 32, (190, 182, 172)), 140, 1560, prog(t, 0.6))
    return cv


def v2_prueba(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("No es una suposición.", "titulo", 84, PAPEL, 900, "center", lh=1.1), 0.3),
        (txt("2017 a 2021", "titulo", 130, CHISPA, 900, "center"), 1.2),
        (txt("Los datos reales los presenta la Dra. Patricia Lamas.", "texto", 44, (214, 206, 196), 800, "center"), 2.2),
    ], 600, gap=34)
    return cv


# ================================================================= VIDEO 3
# Cuando caen las ventas, lo "social" se recorta primero (miedo)
def v3_lunes(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Lunes, 8:00 a. m.", "cita", 76, CHISPA, 900, "center"), 0.3),
        (txt("Las ventas cayeron.", "titulo", 112, PAPEL, 900, "center", lh=1.05), 1.1),
    ], 480, gap=24)
    p = prog(t, 1.8, 1.5)
    if p > 0:
        pts = [(110, 1150), (300, 1110), (470, 1160), (650, 1330), (820, 1400), (970, 1500)]
        linea_progreso(cv, pts, p, CORAL, 14)
    return cv


def v3_junta(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    caja(cv, (90, 290, 990, 1130), PAPEL, 36)
    poner(cv, txt("Junta de lunes · recortes", "cita_b", 54, TINTA), 150, 340, prog(t, 0.2))
    items = ["Capacitación del equipo", "Voluntariado", "Donativos", "Festejo de fin de año"]
    d = ImageDraw.Draw(cv)
    for i, s in enumerate(items):
        y = 480 + i * 150
        aparece(cv, txt(s, "texto_b", 52, TINTA), 150, y, t, 0.8 + i * 0.5, dy=18)
        ts = 2.8 + i * 0.7
        pr = prog(t, ts, 0.4)
        if pr > 0:
            ancho = fuente("texto_b", 52).getlength(s)
            d.line([(140, y + 40), (140 + (ancho + 20) * pr, y + 40)], fill=CORAL, width=9)
    aparece(cv, txt("Todos saben qué sale primero.", "texto", 50, PAPEL, 860, "center"), 540, 1230, t, 5.8, centro=True)
    return cv


def v3_giro(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Lo «social» es lo primero que se recorta.", "titulo", 70, PAPEL, 900, "center", lh=1.12), 0.3),
        (txt("¿Y si fuera lo último que debes tocar?", "cita", 82, CHISPA, 900, "center"), 2.3),
    ], 560, gap=60)
    return cv


def v3_patricia(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pf = prog(t, 0.2, 0.7)
    foto = foto_patricia(500, 18)
    poner(cv, foto, 540, 330 + 40 * (1 - pf), pf, centro=True)
    pila(cv, t, [
        (txt("Dra. Patricia Lamas", "titulo", 76, PAPEL, 900, "center"), 0.8),
        (txt("Investigadora SNII · Académica del CETI", "texto_b", 40, (214, 206, 196), 900, "center"), 1.3),
        (txt("Premiada por HEC Montréal en 2024", "texto", 40, (214, 206, 196), 900, "center"), 1.7),
        (txt("Te muestra los datos el 12 de enero.", "cita", 54, CHISPA, 900, "center"), 2.6),
    ], 920, gap=22)
    return cv


# ================================================================= VIDEO 4
# Chat de grupo: "Opiniones hay muchas, ¿dónde están los datos?"
MENSAJES = [
    ("Rafa", (205, 95, 40), "Ser responsable es puro gasto, punto.", 1.2),
    ("Lety", (0, 128, 105), "A mí me pasó al revés. Mi gente se quedó.", 4.0),
    ("Beto", (110, 80, 180), "Puro cuento. Depende del año.", 7.0),
    ("Rafa", (205, 95, 40), "Mi cuñado dice que en crisis no aguantas.", 9.6),
    ("Lety", (0, 128, 105), "Cada quien con su opinión...", 12.2),
]


def v4_chat(t):
    cv = Image.new("RGB", (W, H), (236, 229, 221))
    d = ImageDraw.Draw(cv)
    d.rectangle((0, 0, W, 260), fill=TINTA)
    marca_agua(cv)
    d.rectangle((0, 260, W, 400), fill=(7, 94, 84))
    cv.paste(sprite_circulo(84, (190, 200, 196)), (50, 288), sprite_circulo(84, (190, 200, 196)))
    poner(cv, txt("Empresarios GDL", "texto_b", 44, (255, 255, 255)), 160, 282)
    poner(cv, txt("Rafa, Lety, Beto, tú", "texto", 30, (200, 226, 222)), 160, 336)
    y = 450
    for nombre, color, texto, ts in MENSAJES:
        burbuja = txt(texto, "texto", 44, (30, 30, 30), 640)
        bw, bh = burbuja.width + 70, burbuja.height + 92
        if ts - 0.9 <= t < ts:
            caja(cv, (60, y, 250, y + 90), (255, 255, 255), 30)
            for k in range(3):
                r = 10 + 3 * math.sin(t * 10 + k)
                cx = 110 + k * 40
                ImageDraw.Draw(cv).ellipse((cx - r, y + 45 - r, cx + r, y + 45 + r), fill=(150, 150, 150))
        elif t >= ts:
            p = prog(t, ts, 0.35)
            capa = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
            ImageDraw.Draw(capa).rounded_rectangle((0, 0, bw - 1, bh - 1), radius=30, fill=(255, 255, 255))
            capa.alpha_composite(txt(nombre, "texto_b", 34, color), (34, 16))
            capa.alpha_composite(burbuja, (34, 62))
            poner(cv, capa, 60, y + 24 * (1 - p), p)
        y += bh + 28
    poner(cv, txt("Ilustración", "texto", 30, (120, 112, 104)), 60, 1580)
    return cv


def v4_opiniones(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Opiniones hay muchas.", "titulo", 96, PAPEL, 900, "center", lh=1.08), 0.3),
        (txt("¿Dónde están los datos?", "cita", 92, CHISPA, 900, "center"), 1.7),
    ], 640, gap=44)
    return cv


def v4_linea(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Cinco años de datos.", "titulo", 92, PAPEL, 900, "center", lh=1.08), 0.2),
    ], 330, gap=20)
    d = ImageDraw.Draw(cv)
    anios = [2017, 2018, 2019, 2020, 2021]
    x0, x1, y = 150, 930, 760
    pl = prog(t, 0.8, 2.4)
    d.line([(x0, y), (x0 + (x1 - x0) * pl, y)], fill=(120, 112, 104), width=8)
    for i, a in enumerate(anios):
        x = x0 + (x1 - x0) * i / 4
        ts = 0.9 + i * 0.6
        p = prog(t, ts, 0.4)
        if p > 0:
            r = (22 if a != 2020 else 34) * p
            d.ellipse((x - r, y - r, x + r, y + r), fill=CORAL if a == 2020 else CHISPA)
            poner(cv, txt(str(a), "texto_b", 44, PAPEL), x, y + 56, p, centro=True)
    aparece(cv, txt("2020 · Crisis de COVID", "texto_b", 42, CORAL, 800, "center"), 540, y + 150, t, 3.6, centro=True)
    aparece(cv, txt("Empresas con capitalismo consciente\ncontra modelos tradicionales.", "texto", 46, PAPEL, 860, "center"), 540, 1080, t, 4.6, centro=True)
    aparece(cv, txt("Los números se revelan en vivo,\nel 12 de enero.", "cita", 58, CHISPA, 860, "center"), 540, 1290, t, 6.2, centro=True)
    return cv


# ================================================================= VIDEO 5
# Crecer y dejar huella (aspiracional)
def v5_herencia(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("¿Qué empresa", "cita", 124, PAPEL, 900, "center", lh=1.05), 0.3),
        (txt("vas a heredar?", "cita_b", 124, CHISPA, 900, "center", lh=1.05), 1.2),
    ], 640, gap=20)
    return cv


def v5_gente(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Al final del día, recorres tu empresa.", "texto", 50, PAPEL, 860, "center"), 0.3),
        (txt("Cada lugar de trabajo tiene un nombre\ny una familia detrás.", "cita", 52, CHISPA, 980, "center"), 2.0),
    ], 330, gap=30)
    # cuadrícula de personas (puntos)
    cols, filas = 7, 4
    k = 0
    for f in range(filas):
        for c in range(cols):
            ts = 1.2 + k * 0.17
            p = prog(t, ts, 0.35)
            if p > 0:
                r = int(34 * p)
                x = 160 + c * 127
                y = 920 + f * 140
                sp = sprite_circulo(max(r * 2, 2), CHISPA if (f + c) % 3 else CORAL)
                cv.paste(sp, (x - r, y - r), sp)
            k += 1
    return cv


def v5_barras(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("No tienes que elegir", "titulo", 92, PAPEL, 900, "center", lh=1.08), 0.3),
        (txt("entre rentabilidad y gente.", "cita", 66, CHISPA, 900, "center"), 1.2),
    ], 330, gap=26)
    d = ImageDraw.Draw(cv)
    p = prog(t, 2.2, 2.4)
    for i, (nombre, color) in enumerate([("Rentabilidad", CORAL), ("Gente", CHISPA)]):
        y = 900 + i * 230
        poner(cv, txt(nombre, "texto_b", 44, PAPEL), 130, y, prog(t, 2.0 + i * 0.1))
        d.rounded_rectangle((130, y + 70, 950, y + 130), radius=30, fill=(60, 55, 55))
        d.rounded_rectangle((130, y + 70, 130 + max(820 * p, 60), y + 130), radius=30, fill=color)
    return cv


def v5_huella(t):
    cv = lienzo_oscuro()
    marca_agua(cv)
    pila(cv, t, [
        (txt("Tu empresa puede", "titulo", 100, PAPEL, 900, "center", lh=1.06), 0.3),
        (txt("crecer y dejar huella.", "cita_b", 100, CHISPA, 900, "center", lh=1.06), 1.3),
    ], 620, gap=24)
    return cv


# ================================================================= VIDEO 6
# Noticia de última hora
def v6_noticia(t):
    cv = lienzo_oscuro()
    d = ImageDraw.Draw(cv)
    # franja superior
    d.rectangle((0, 230, W, 330), fill=CORAL)
    parpadeo = 1 if int(t * 2) % 2 == 0 else 0
    d.ellipse((60, 262, 98, 300), fill=PAPEL if parpadeo else CORAL)
    poner(cv, txt("ÚLTIMA HORA", "titulo", 62, PAPEL), 120, 250)
    poner(cv, txt("Anuncio de Punto y Aparte", "texto", 28, (255, 214, 208)), 640, 268)
    poner(cv, txt("PYA NOTICIAS", "titulo", 36, (190, 182, 172)), 90, 120)
    titular = "Cinco años de datos comparan a las empresas con capitalismo consciente contra las tradicionales"
    n = int(max(t - 1.0, 0) * 36)
    if t > 0.9:
        poner(cv, txt(titular, "titulo", 72, PAPEL, 900, "left", lh=1.1, limite=n), 90, 400)
    aparece(cv, txt("Incluye 2020, el año de la crisis de COVID.", "texto", 44, (214, 206, 196), 880), 90, 1010, t, 5.0, dy=20)
    # tercio inferior con la ponente
    if t > 7.0:
        p = prog(t, 7.0, 0.6)
        d.rounded_rectangle((60, 1160, 1020, 1400), radius=26, fill=PAPEL)
        poner(cv, foto_patricia(180, 0), 90, 1190, p)
        poner(cv, txt("DRA. PATRICIA LAMAS", "titulo", 52, TINTA), 300, 1205, p)
        poner(cv, txt("Investigadora SNII · Académica del CETI", "texto_b", 32, (90, 84, 80), 700), 300, 1280, p)
        poner(cv, txt("Presentará los datos", "texto", 32, CORAL), 300, 1330, p)
    aparece(cv, txt("Los resultados se revelan el 12 de enero, 9:00 a. m.", "titulo", 54, CHISPA, 900, "left", lh=1.1), 90, 1440, t, 10.5, dy=20)
    # cintillo
    d.rectangle((0, 1640, W, 1750), fill=PAPEL)
    cinta = "LOS NÚMEROS SE REVELAN EL 12 DE ENERO  ·  GRATIS  ·  100 LUGARES  ·  ENTRA A LA FILA  ·  "
    ti = txt(cinta * 3, "titulo", 48, TINTA)
    ancho_unidad = fuente("titulo", 48).getlength(cinta)
    x = -((t * 230) % ancho_unidad)
    cv.paste(ti, (int(x), 1665), ti)
    return cv


# ---------------------------------------------------------------- definición de los videos
def fin(pre, cta="Entra a la fila"):
    return lambda t: tarjeta_final(t, pre, cta)


VIDEOS = {
    "v1-el-mito-margen": ([(0, v1_gancho), (6.2, v1_calculadora), (15.2, v1_baja), (19.2, v1_giro), (23.2, v1_prueba),
                           (27.4, fin(None))], 33.0),
    "v2-dos-empresas": ([(0, v2_gancho), (5.6, v2_comparacion), (16.6, v2_pregunta), (22.6, v2_prueba),
                         (27.4, fin(None, "Aparta tu lugar"))], 33.0),
    "v3-recortes": ([(0, v3_lunes), (4.2, v3_junta), (13.2, v3_giro), (19.2, v3_patricia), (25.7, fin("Mándaselo al socio que recorta primero."))], 31.5),
    "v4-chat-datos": ([(0, v4_chat), (14.6, v4_opiniones), (19.2, v4_linea), (28.2, fin(None))], 34.0),
    "v5-crecer-y-dejar-huella": ([(0, v5_herencia), (4.6, v5_gente), (13.6, v5_barras), (20.0, v5_huella), (25.0, fin(None))], 30.5),
    "v6-ultima-hora": ([(0, v6_noticia), (15.0, fin(None))], 20.5),
}


def trabajo(nombre):
    escenas, dur = VIDEOS[nombre]
    return escribir(nombre, escenas, dur)


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--still":
        nombre = [k for k in VIDEOS if k.startswith(args[1])][0]
        t = float(args[2])
        salida = Path(args[3]) if len(args) > 3 else AQUI / "salida" / f"{nombre}-{t:.1f}.png"
        render_cuadro(VIDEOS[nombre][0], t).save(salida)
        print(salida)
    else:
        nombres = [k for k in VIDEOS if not args or any(k.startswith(a) for a in args)]
        with Pool(min(3, len(nombres))) as p:
            for n in p.imap_unordered(trabajo, nombres):
                print("listo", n, flush=True)
