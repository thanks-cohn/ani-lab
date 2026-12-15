"""Generate the workshop's asset catalog from the permanent Cluddy library.
Executed by the existing Pages build, after outline generation.
No manual manifest maintenance; original image bytes are never modified.
"""
from pathlib import Path
import hashlib
import json
import subprocess

ROOT = Path(__file__).resolve().parent.parent
LIB = ROOT / "redown-cluddy-outline-lab"
DEST = ROOT / "redown-mini-015-presentation-lab" / "assets.json"
SUFFIXES = {".png", ".jpg", ".jpeg", ".webp"}

def git_blob(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode("ascii") + b"\0" + data).hexdigest()

def build():
    assets = []
    originals = sorted(p for p in (LIB / "originals").iterdir()
                       if p.is_file() and p.suffix.lower() in SUFFIXES)
    if len({p.stem.casefold() for p in originals}) != len(originals):
        raise ValueError("Cluddy filenames must have unique stems; rename duplicate originals.")
    for variant, paths in (
        ("originals", originals),
        ("outlines", sorted(p for p in (LIB / "outlines").iterdir()
                            if p.is_file() and p.suffix.lower() == ".png")),
    ):
        for path in paths:
            data = path.read_bytes()
            assets.append({
                "id": variant + "/" + path.name,
                "name": path.stem,
                "variant": variant,
                "path": path.relative_to(ROOT).as_posix(),
                "blob": git_blob(data),
                "bytes": len(data),
            })
    revision = subprocess.check_output(["git", "rev-parse", "HEAD"],
                                       cwd=ROOT, text=True).strip()
    manifest = {
        "schemaVersion": 1,
        "sourceRepository": "thanks-cohn/ani-lab",
        "sourceRevision": revision,
        "assets": assets,
    }
    DEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Workshop Cluddy catalog: {len(originals)} originals, {len(assets)-len(originals)} outlines")

if __name__ == "__main__":
    build()
