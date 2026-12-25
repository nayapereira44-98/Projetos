#!/usr/bin/env python3
"""Transforma texto em narração, em português, sem assinatura.

  python3 narrar.py roteiro.txt saida.mp3
  python3 narrar.py roteiro.txt saida.mp3 --voz alex --velocidade 1.1
  python3 narrar.py roteiro.txt saida.mp3 --clonar minha-voz.wav

Sem --clonar usa o Kokoro (vozes prontas). Com --clonar usa o Chatterbox.
"""
import argparse
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

CASA = Path(os.environ.get("VOZ_CASA", Path.home() / ".cache" / "voz-naya"))
VOZES = {"dora": "pf_dora", "alex": "pm_alex", "santa": "pm_santa"}


def pedacos(texto, limite=220):
    """Lista de (trecho, pausa em segundos), sem cortar frases quando possível."""
    saida = []
    for paragrafo in re.split(r"\n\s*\n", texto.strip()):
        frases = re.split(r"(?<=[.!?…])\s+", " ".join(paragrafo.split()))
        atual, trechos = "", []
        for frase in frases:
            while len(frase) > limite:  # frase enorme: corta na vírgula ou no espaço
                corte = max(frase.rfind(", ", 0, limite) + 1, 0) or frase.rfind(" ", 0, limite)
                corte = corte if corte > 0 else limite
                if atual:
                    trechos.append(atual)
                    atual = ""
                trechos.append(frase[:corte].strip())
                frase = frase[corte:].strip()
            if atual and len(atual) + len(frase) + 1 > limite:
                trechos.append(atual)
                atual = frase
            else:
                atual = f"{atual} {frase}".strip()
        if atual:
            trechos.append(atual)
        saida += [(t, 0.25) for t in trechos[:-1]] + [(t, 0.6) for t in trechos[-1:]]
    return saida


def kokoro(partes, a):
    import numpy as np
    from kokoro_onnx import Kokoro

    p, voz = CASA / "kokoro", VOZES[a.voz]
    with tempfile.TemporaryDirectory() as tmp:
        arquivo = Path(tmp) / "vozes.npz"
        np.savez(arquivo, **{voz: np.fromfile(p / f"{voz}.bin", dtype=np.float32).reshape(-1, 1, 256)})
        modelo = Kokoro(str(p / "model.onnx"), str(arquivo))
        for trecho, pausa in partes:
            som, taxa = modelo.create(trecho, voice=voz, speed=a.velocidade, lang="pt-br")
            yield som, taxa, pausa


def chatterbox(partes, a):
    import torch
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS

    aparelho = "cuda" if torch.cuda.is_available() else "cpu"
    if aparelho == "cpu":  # os arquivos do modelo foram salvos em placa de vídeo
        original = torch.load
        torch.load = lambda *x, **k: original(*x, **{**k, "map_location": "cpu"})
    modelo = ChatterboxMultilingualTTS.from_pretrained(device=aparelho)
    modelo.prepare_conditionals(a.clonar, exaggeration=a.emocao)
    for i, (trecho, pausa) in enumerate(partes, 1):
        print(f"trecho {i} de {len(partes)}", file=sys.stderr)
        som = modelo.generate(trecho, language_id="pt", exaggeration=a.emocao)
        yield som.squeeze().cpu().numpy(), modelo.sr, pausa


def main():
    c = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    c.add_argument("roteiro", help="arquivo de texto com o que será falado")
    c.add_argument("saida", help="arquivo de áudio: .mp3 ou .wav")
    c.add_argument("--voz", choices=VOZES, default="dora")
    c.add_argument("--velocidade", type=float, default=1.0, help="0.5 a 2.0 (só nas vozes prontas)")
    c.add_argument("--clonar", help="gravação limpa, de 10 a 20 segundos, da voz a imitar")
    c.add_argument("--emocao", type=float, default=0.5, help="0.3 contida, 0.7 expressiva (só na clonagem)")
    a = c.parse_args()

    qual = "chatterbox" if a.clonar else "kokoro"
    python = CASA / qual / "env" / "bin" / "python"
    if not python.exists():
        sys.exit(f"Falta instalar: bash {Path(__file__).with_name('instalar.sh')} {qual}")
    if Path(sys.prefix) != python.parent.parent:  # recomeça com o Python certo
        os.execv(python, [str(python), str(Path(__file__).resolve()), *sys.argv[1:]])

    for arquivo in filter(None, (a.roteiro, a.clonar)):
        if not Path(arquivo).is_file():
            sys.exit(f"Arquivo não encontrado: {arquivo}")
    partes = pedacos(Path(a.roteiro).read_text(encoding="utf-8"))
    if not partes:
        sys.exit("O roteiro está vazio.")

    import numpy as np
    import soundfile as sf

    sons, taxa = [], 24000
    for som, taxa, pausa in (chatterbox if a.clonar else kokoro)(partes, a):
        sons += [som, np.zeros(int(taxa * pausa), dtype=som.dtype)]
    audio = np.concatenate(sons[:-1])
    Path(a.saida).parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        bruto = Path(tmp) / "bruto.wav"
        sf.write(bruto, audio, taxa)
        # volume padrão das redes sociais
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(bruto),
                        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100", a.saida], check=True)
    print(f"Pronto: {a.saida} ({len(audio) / taxa:.1f} s)")


if __name__ == "__main__":
    main()
