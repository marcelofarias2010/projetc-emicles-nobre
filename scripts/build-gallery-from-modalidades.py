"""Gera catálogo e capas a partir de public/modalidades/ (exceto carrousel, abertura e mosaico)."""
from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

ORIENTATION_TAG = 274

ROOT = Path("public/modalidades")
OUT = Path("src/data/gallery-from-modalidades.json")
COVERS_OUT = Path("src/data/modality-covers.json")
MOSAICO = ROOT / "mosaico"

# Capas fixas da pasta mosaico (quando existirem).
MOSAICO_COVERS: dict[str, str] = {
    "bronze-e-cobre": "Bronze.jpg",
    "concreto": "Concreto.jpg",
    "desenho-e-pintura": "Pinturas.jpg",
    "escultura": "escultura.jpg",
    "sucata": "Sucata.jpg",
}

# Pasta em disco → id no site → rótulo
MODALITIES = [
    ("Bronze_e_Cobre", "bronze-e-cobre", "Bronze e Cobre"),
    ("Concreto", "concreto", "Concreto"),
    ("Desenho_e_Pintura", "desenho-e-pintura", "Desenho e Pintura"),
    ("Escultura", "escultura", "Escultura"),
    ("Sucata", "sucata", "Sucata"),
]

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp"}


def pretty_title(filename: str, label: str, index: int) -> str:
    """Monta título legível a partir do nome do arquivo."""
    stem = Path(filename).stem
    cleaned = re.sub(r"[_\-]+", " ", stem)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    # remove prefixos repetitivos da modalidade
    cleaned = re.sub(
        rf"^{re.escape(label)}\s*",
        "",
        cleaned,
        flags=re.IGNORECASE,
    ).strip(" -_.")
    if cleaned and not re.fullmatch(r"\d+", cleaned):
        return f"{label} — {cleaned}"
    return f"{label} {index}"


def image_size(path: Path) -> tuple[int, int]:
    """Retorna largura e altura já considerando a rotação EXIF (sem decodificar a imagem)."""
    with Image.open(path) as im:
        width, height = im.size
        orientation = im.getexif().get(ORIENTATION_TAG, 1)
    if orientation in (5, 6, 7, 8):
        return height, width
    return width, height


def list_images(folder: Path) -> list[Path]:
    files = [
        f
        for f in folder.iterdir()
        if f.is_file() and f.suffix.lower() in IMAGE_EXTS
    ]
    return sorted(files, key=lambda f: f.name.lower())


def main() -> None:
    items: list[dict] = []
    covers: dict[str, str] = {}
    counts: dict[str, int] = {}

    for folder_name, category_id, label in MODALITIES:
        folder = ROOT / folder_name
        if not folder.is_dir():
            print(f"MISSING folder: {folder}")
            continue
        files = list_images(folder)
        counts[category_id] = len(files)
        if not files:
            continue

        # capa: preferir mosaico/; senão maior arquivo da pasta da modalidade
        mosaic_name = MOSAICO_COVERS.get(category_id)
        mosaic_path = MOSAICO / mosaic_name if mosaic_name else None
        if mosaic_path and mosaic_path.exists():
            covers[category_id] = f"/modalidades/mosaico/{mosaic_path.name}"
        else:
            cover = max(files, key=lambda f: f.stat().st_size)
            covers[category_id] = f"/modalidades/{folder_name}/{cover.name}"

        for i, f in enumerate(files, start=1):
            width, height = image_size(f)
            items.append(
                {
                    "id": f"{category_id}-{i:03d}",
                    "title": pretty_title(f.name, label, i),
                    "category": category_id,
                    "src": f"/modalidades/{folder_name}/{f.name}",
                    "width": width,
                    "height": height,
                    "year": None,
                    "page": i,
                    "source": f"public/modalidades/{folder_name}",
                }
            )

    OUT.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
    COVERS_OUT.write_text(json.dumps(covers, ensure_ascii=False, indent=2), encoding="utf-8")
    print("counts", counts, "total", len(items))
    print("covers", covers)


if __name__ == "__main__":
    main()
