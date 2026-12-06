"""Run every answer in content/py, verify it, and write what the site shows.

Writes:
  src/generated/outputs.json   cells and their real outputs, keyed by file id
  public/out/*.png             every figure the answers draw
  public/notebooks/*.ipynb     one Jupyter notebook per paper, ready to open

Usage:  python scripts/build_content.py      (exit code 1 if any cell errors)
"""
import base64
import json
import os
import pathlib
import shutil
import sys
import tempfile
import time

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "content"))
from runner import run_source  # noqa: E402

PY = ROOT / "content" / "py"
OUT_JSON = ROOT / "src" / "generated" / "outputs.json"
FIG_DIR = ROOT / "public" / "out"
NB_DIR = ROOT / "public" / "notebooks"

NOTEBOOKS = {
    "oas5073-may-2024": ("May 2024 final examination", ["papers/may2024-q1", "papers/may2024-q2", "papers/may2024-q3", "papers/may2024-q4"]),
    "oas5073-jan-2025": ("January 2025 final examination", ["papers/jan2025-q1", "papers/jan2025-q2", "papers/jan2025-q3", "papers/jan2025-q4"]),
    "oas5073-sep-2025": ("September 2025 final examination", ["papers/sep2025-q1b", "papers/sep2025-q2", "papers/sep2025-q3", "papers/sep2025-q4"]),
    "oas5073-may-2026": ("May 2026 final examination", ["papers/may2026-q1", "papers/may2026-q2", "papers/may2026-q3", "papers/may2026-q4"]),
    "oas5073-practice-paper": ("Practice paper written for this study lab", ["mock/mock-q1", "mock/mock-q2", "mock/mock-q3", "mock/mock-q4"]),
}


def notebook(title, ids, results):
    cells = [{"cell_type": "markdown", "metadata": {}, "source": [f"# OAS5073 {title}\n", "Answers from the OAS5073 Study Lab. Run the cells from the top."]}]
    for fid in ids:
        for code in results[fid]["cells"]:
            lines = code["code"].splitlines()
            first = lines[0].replace("# %%", "#").rstrip()        # keeps the question number as a comment
            src = "\n".join([first] + lines[1:])
            cells.append({"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": src.splitlines(keepends=True)})
    return {"cells": cells, "metadata": {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"}, "language_info": {"name": "python"}}, "nbformat": 4, "nbformat_minor": 5}


def main():
    if FIG_DIR.exists():
        shutil.rmtree(FIG_DIR)
    FIG_DIR.mkdir(parents=True)
    NB_DIR.mkdir(parents=True, exist_ok=True)
    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)

    results, failures = {}, []
    files = sorted(PY.rglob("*.py"))
    start = time.time()
    for path in files:
        fid = path.relative_to(PY).with_suffix("").as_posix()
        source = path.read_text(encoding="utf-8")
        cwd = os.getcwd()
        with tempfile.TemporaryDirectory() as work:
            os.chdir(work)                         # answers that write CSV files stay out of the repo
            try:
                t = time.time()
                cells, outs = run_source(source)
                ms = round((time.time() - t) * 1000)
            finally:
                os.chdir(cwd)
        entry = {"cells": [], "ms": ms}
        for ci, (code, cell_outs) in enumerate(zip(cells, outs)):
            saved = []
            for oi, o in enumerate(cell_outs):
                if o["type"] == "image":
                    name = f"{fid.replace('/', '-')}-{ci + 1}-{oi + 1}.png"
                    (FIG_DIR / name).write_bytes(base64.b64decode(o["data"]))
                    saved.append({"type": "image", "src": f"/out/{name}"})
                else:
                    if o["type"] == "error":
                        failures.append(f"{fid} cell {ci + 1}:\n{o['data']}")
                    saved.append(o)
            entry["cells"].append({"code": code, "outputs": saved})
        results[fid] = entry
        print(f"ok  {fid:<28} {len(cells):>2} cells  {ms:>5} ms")

    OUT_JSON.write_text(json.dumps(results, ensure_ascii=False, indent=0), encoding="utf-8")
    for slug, (title, ids) in NOTEBOOKS.items():
        (NB_DIR / f"{slug}.ipynb").write_text(json.dumps(notebook(title, ids, results), indent=1), encoding="utf-8")

    import datetime
    import matplotlib, numpy, pandas
    meta = {"python": sys.version.split()[0], "numpy": numpy.__version__, "pandas": pandas.__version__,
            "matplotlib": matplotlib.__version__, "files": len(files), "cells": sum(len(r["cells"]) for r in results.values()),
            "date": datetime.date.today().isoformat()}
    (OUT_JSON.parent / "meta.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
    print(f"\n{len(files)} files in {time.time() - start:.1f}s with Python {sys.version.split()[0]}, "
          f"NumPy {numpy.__version__}, pandas {pandas.__version__}, Matplotlib {matplotlib.__version__}")
    if failures:
        print("\nFAILED CELLS\n" + "\n".join(failures))
        sys.exit(1)


if __name__ == "__main__":
    main()
