#!/usr/bin/env bash
# Instala as vozes gratuitas (código aberto). Pode rodar de novo sem problema.
#   bash instalar.sh kokoro       vozes prontas, leve (cerca de 500 MB)
#   bash instalar.sh chatterbox   clonagem de voz, pesado (alguns GB)
#   bash instalar.sh tudo
set -euo pipefail
CASA="${VOZ_CASA:-$HOME/.cache/voz-naya}"
QUAL="${1:-kokoro}"
mkdir -p "$CASA"
command -v uv >/dev/null || pip install -q uv
command -v ffmpeg >/dev/null || { echo "Falta o ffmpeg. Instale com: apt-get install -y ffmpeg"; exit 1; }

baixar() { # endereço destino
  [ -s "$2" ] || { curl -fL --retry 3 -sS "$1" -o "$2.parte" && mv "$2.parte" "$2"; }
}

kokoro() {
  local p="$CASA/kokoro" b=https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main
  mkdir -p "$p"
  [ -x "$p/env/bin/python" ] || uv venv -q -p 3.11 "$p/env"
  uv pip install -q -p "$p/env/bin/python" kokoro-onnx==0.6.1 soundfile
  baixar "$b/onnx/model.onnx" "$p/model.onnx"
  for v in pf_dora pm_alex pm_santa; do baixar "$b/voices/$v.bin" "$p/$v.bin"; done
  echo "Kokoro pronto."
}

chatterbox() {
  local p="$CASA/chatterbox"
  mkdir -p "$p"
  [ -x "$p/env/bin/python" ] || uv venv -q -p 3.11 "$p/env"
  local extra=()
  command -v nvidia-smi >/dev/null || extra=(--torch-backend=cpu)
  uv pip install -q -p "$p/env/bin/python" "${extra[@]}" chatterbox-tts==0.1.7 "setuptools<81"
  echo "Chatterbox pronto (o modelo é baixado no primeiro uso)."
}

case "$QUAL" in
  kokoro) kokoro ;;
  chatterbox) chatterbox ;;
  tudo) kokoro; chatterbox ;;
  *) echo "Use: kokoro, chatterbox ou tudo"; exit 1 ;;
esac
