# Páginas de los PDF del visor como imágenes, para el celular.
#
# En el celular el PDF embebido no se puede leer: Safari (iPhone y iPad) muestra solo la primera página, agrandada
# y sin zoom, y Chrome de Android no lo muestra. Ahí el visor (components/PdfPreview.tsx) muestra estas imágenes,
# una página debajo de la otra, y se hace zoom pellizcando. En la compu sigue el visor de PDF del navegador.
#
# Por cada PDF de la lista deja public/paginas-pdf/<nombre>/01.webp, 02.webp... y escribe lib/pdfPages.ts con la
# cantidad de páginas y el tamaño de cada una (el visor reserva el lugar antes de que carguen). Borra las carpetas de
# PDF que ya no están en la lista.
#
# Cuando cambia un PDF de la lista (o se suma uno), volver a correrlo y commitear lo que genera:
#   python scripts/pdf-pages.py          (desde la raíz del repo; necesita: pip install pypdfium2 pillow)
import json
import re
import shutil
import unicodedata
from pathlib import Path

import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT = PUBLIC / "paginas-pdf"
MANIFEST = ROOT / "lib" / "pdfPages.ts"

# Los PDF que se ven en el visor: las propuestas de components/Projects.tsx y los CV de lib/contact.ts
PDFS = [
    "projects/Imagenes/OneiricAi.pdf",
    "projects/Imagenes/Budgents.pdf",
    "projects/Imagenes/NutriOps - Propuesta.pdf",
    "projects/Imagenes/Importaciones.pdf",
    "projects/Imagenes/Propuesta - NexStock.pdf",
    "projects/Imagenes/Presentacion - NexStock.pdf",
    "Matias_Bellido_Data_Analytics_CV.ES.pdf",
    "Matias_Bellido_Data_Analytics_CV.EN.pdf",
]

# Ancho en píxeles. Diapositivas (apaisadas): nítidas al doble de zoom en un celular de 3x. Hojas verticales (texto
# chico, se leen con zoom): un poco más.
WIDTH_LANDSCAPE = 1920
WIDTH_PORTRAIT = 2000
QUALITY = 80


def slug(name: str) -> str:
    plain = unicodedata.normalize("NFKD", Path(name).stem).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", plain.lower()).strip("-")


manifest = {}
for rel in PDFS:
    src = PUBLIC / rel
    if not src.exists():
        print(f"falta {rel}: se saltea")
        continue
    name = slug(rel)
    folder = OUT / name
    if folder.exists():
        shutil.rmtree(folder)
    folder.mkdir(parents=True)
    doc = pdfium.PdfDocument(str(src))
    sizes = []
    total = 0
    for i in range(len(doc)):
        page = doc[i]
        w_pt, h_pt = page.get_width(), page.get_height()
        width = WIDTH_LANDSCAPE if w_pt >= h_pt else WIDTH_PORTRAIT
        image = page.render(scale=width / w_pt).to_pil().convert("RGB")
        target = folder / f"{i + 1:02d}.webp"
        image.save(target, "WEBP", quality=QUALITY, method=6)
        sizes.append([image.width, image.height])
        total += target.stat().st_size
        page.close()
    doc.close()
    manifest["/" + rel] = {"dir": f"/paginas-pdf/{name}", "sizes": sizes}
    print(f"{rel}: {len(sizes)} páginas, {total / 1e6:.2f} MB")

for folder in OUT.iterdir() if OUT.exists() else []:
    if folder.is_dir() and f"/paginas-pdf/{folder.name}" not in {m["dir"] for m in manifest.values()}:
        shutil.rmtree(folder)
        print(f"borrada {folder.name} (ya no está en la lista)")

entries = [
    f"  {json.dumps(key, ensure_ascii=False)}: {{ dir: {json.dumps(m['dir'])}, sizes: {json.dumps(m['sizes'], separators=(',', ':'))} }},"
    for key, m in manifest.items()
]
body = "{\n" + "\n".join(entries) + "\n}"
MANIFEST.write_text(
    "/* Generado por scripts/pdf-pages.py: no editar a mano. Páginas de cada PDF del visor como imágenes\n"
    "   (public/paginas-pdf/<dir>/01.webp...), con el ancho y el alto de cada una en píxeles. */\n"
    "export type PdfPagesEntry = { dir: string; sizes: [number, number][] };\n\n"
    f"export const PDF_PAGES: Record<string, PdfPagesEntry> = {body};\n",
    encoding="utf-8",
)
print(f"lib/pdfPages.ts: {len(manifest)} PDF")
