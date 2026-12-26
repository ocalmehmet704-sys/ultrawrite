#!/usr/bin/env python3
"""Pack all skills/ folders into one UltraWrite.skill (uncompressed zip)."""
import pathlib, re, sys, zipfile
SUBS = ["ultragrammar", "ultratense", "ultravoice", "ultracheck", "ultracraft", "ultraworld", "ultrabrutal", "ultra-pysco"]
root, out = pathlib.Path("skills"), sys.argv[1] if len(sys.argv) > 1 else "UltraWrite.skill"

HEADER = ("## Tek paket (bu bölüm aşağıdaki çağırma talimatlarından üstündür)\n\n"
          "Bütün alt skill'ler bu klasörün içindedir; ayrı skill olarak yüklü değildirler. Metinde \"skill'i çağır\" ya da "
          "\"Skill aracıyla\" yazan her yerde, o alt klasördeki `KILAVUZ.md` dosyasını Read aracıyla aç. "
          "Alt kılavuzlardaki dosya yolları kendi alt klasörlerine göredir.\n\n"
          + "".join(f"- `{s}/KILAVUZ.md`\n" for s in SUBS) + "\n")

def patch_main(text):
    head = text.index("\n## ") + 1  # insert before the first section
    return (text[:head] + HEADER + text[head:]).replace("`../ultragrammar/SKILL.md`", "`ultragrammar/KILAVUZ.md`")

def files():
    for skill in ["ultrawrite", *SUBS]:
        for f in sorted((root / skill).rglob("*")):
            if not f.is_file() or "__pycache__" in f.parts:
                continue
            rel = f.relative_to(root / skill).as_posix()
            if skill != "ultrawrite":
                rel = f"{skill}/{'KILAVUZ.md' if rel == 'SKILL.md' else rel}"
            data = f.read_bytes()
            if skill == "ultrawrite" and rel == "SKILL.md":
                data = patch_main(data.decode("utf-8")).encode("utf-8")
            yield f"ultrawrite/{rel}", data

with zipfile.ZipFile(out, "w", zipfile.ZIP_STORED) as z:
    for name, data in files():
        z.writestr(name, data)
