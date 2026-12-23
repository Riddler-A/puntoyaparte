#!/usr/bin/env bash
# Version de máxima compatibilidad (reproductores de Windows/TVs): perfil Main, sin cuadros B,
# nivel 4.0. Uso: finalizar-compat.sh entrada.mp4 salida.mp4 [ancho alto]
set -euo pipefail
W=${3:-1080}; H=${4:-1920}
ffmpeg -loglevel error -y -i "$1" \
  -vf "scale=${W}:${H}:in_range=full:out_range=limited:flags=lanczos,format=yuv420p" \
  -c:v libx264 -profile:v main -level 4.0 -bf 0 -refs 2 -preset medium -crf 20 \
  -g 30 -keyint_min 30 -sc_threshold 0 -r 30 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 160k -ar 44100 -movflags +faststart "$2"
