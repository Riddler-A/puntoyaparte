#!/usr/bin/env bash
# Recodifica el render para que lo reproduzcan bien todos los dispositivos y redes:
# rango de color limitado (yuv420p, no yuvj420p), perfil High 4.2 y un cuadro clave por segundo.
# Uso: scripts/finalizar.sh entrada.mp4 salida.mp4
set -euo pipefail
ffmpeg -loglevel error -y -i "$1" \
  -vf "scale=in_range=full:out_range=limited,format=yuv420p" \
  -c:v libx264 -profile:v high -level 4.2 -preset medium -crf 19 \
  -g 30 -keyint_min 30 -sc_threshold 0 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 44100 -movflags +faststart "$2"
