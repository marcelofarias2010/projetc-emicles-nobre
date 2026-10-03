"""Grava metadados IPTC (autoria, créditos, direitos e descrição) nos JPEGs de public/modalidades/.

Usa iptcinfo3, que insere o bloco IPTC sem recomprimir a imagem.
Instalação: python -m pip install iptcinfo3
"""
from __future__ import annotations

import logging
import os
from pathlib import Path
from struct import pack

from iptcinfo3 import IPTCInfo


class Utf8IPTCInfo(IPTCInfo):
    """IPTCInfo que declara UTF-8 no registro 1:90 (ESC % G)."""

    def packedIIMData(self) -> bytes:
        """Prefixa o bloco IIM com o marcador de charset UTF-8."""
        utf8 = b"\x1b%G"
        return pack("!BBBH", 0x1C, 1, 90, len(utf8)) + utf8 + super().packedIIMData()

ROOT = Path("public/modalidades")
ARTIST = "Emicles Nogueira Nobre"
SITE = "Nobre Arts"
COPYRIGHT = f"© {ARTIST}. Todos os direitos reservados."
JPEG_EXTS = {".jpg", ".jpeg"}

# Pasta → descrição da obra (singular) e palavra-chave da modalidade
FOLDERS: dict[str, tuple[str, str]] = {
    "Bronze_e_Cobre": ("Escultura em bronze e cobre", "esculturas em bronze"),
    "Concreto": ("Escultura em concreto", "esculturas em concreto"),
    "Desenho_e_Pintura": ("Pintura", "pintura contemporânea"),
    "Escultura": ("Escultura", "escultura"),
    "Sucata": ("Escultura em sucata", "esculturas em sucata"),
    "mosaico": ("Obra", "arte contemporânea"),
    "carrousel": ("Obra", "arte contemporânea"),
    "carrousel/mobile": ("Obra", "arte contemporânea"),
}

BASE_KEYWORDS = [
    ARTIST,
    "Emicles Nobre",
    SITE,
    "artista plástico Brasília",
    "escultor Brasília",
    "arte contemporânea Brasília",
]


def describe(path: Path, noun: str) -> str:
    """Monta a legenda da imagem."""
    stem = path.stem.lower()
    if noun == "Pintura" and "desenho" in stem:
        noun = "Desenho"
    return f"{noun} de {ARTIST}, artista plástico e escultor em Brasília (DF)."


def write_iptc(path: Path, caption: str, keyword: str) -> bool:
    """Grava os campos IPTC no arquivo; retorna False se não for possível."""
    try:
        info = Utf8IPTCInfo(str(path), force=True, inp_charset="utf_8", out_charset="utf_8")
    except Exception as error:  # arquivo sem suporte ou corrompido
        print(f"SKIP {path}: {error}")
        return False

    info["by-line"] = [ARTIST]
    info["credit"] = ARTIST
    info["source"] = SITE
    info["copyright notice"] = COPYRIGHT
    info["caption/abstract"] = caption
    info["object name"] = caption.split(" de ")[0]
    info["keywords"] = [keyword, *BASE_KEYWORDS]
    info["city"] = "Brasília"
    info["province/state"] = "DF"
    info["country/primary location name"] = "Brasil"

    tmp = path.with_name(path.name + ".iptc-tmp")
    info.save_as(str(tmp))
    os.replace(tmp, path)
    return True


def main() -> None:
    logging.getLogger("iptcinfo").setLevel(logging.ERROR)
    total = 0
    for folder, (noun, keyword) in FOLDERS.items():
        directory = ROOT / folder
        if not directory.is_dir():
            continue
        for path in sorted(directory.iterdir()):
            if not path.is_file() or path.suffix.lower() not in JPEG_EXTS:
                continue
            if "_old" in path.stem.lower():
                continue
            if write_iptc(path, describe(path, noun), keyword):
                total += 1
    print(f"IPTC gravado em {total} imagens")


if __name__ == "__main__":
    main()
