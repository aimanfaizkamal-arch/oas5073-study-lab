"""Notebook-style cell runner shared by the build verifier and the browser (Pyodide).

Each answer file is split into cells on lines that start with "# %%".
A cell runs like a Jupyter cell: printed text is captured, a bare expression on
the last line is displayed, and any Matplotlib figure is captured as a PNG.
"""
import ast
import base64
import re
import io
import sys
import traceback

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

CELL_MARK = "# %%"


def split_cells(source):
    cells, current = [], []
    for line in source.splitlines():
        if line.startswith(CELL_MARK):
            if any(l.strip() for l in current):
                cells.append("\n".join(current).strip("\n"))
            current = [line]
        else:
            current.append(line)
    if any(l.strip() for l in current):
        cells.append("\n".join(current).strip("\n"))
    return cells


class _Stream(io.TextIOBase):
    def __init__(self, outputs, kind):
        self.outputs = outputs
        self.kind = kind

    def write(self, text):
        if not text:
            return 0
        if self.outputs and self.outputs[-1]["type"] == self.kind:
            self.outputs[-1]["data"] += text
        else:
            self.outputs.append({"type": self.kind, "data": text})
        return len(text)


def _figure_png(fig):
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=96, bbox_inches="tight")
    return base64.b64encode(buf.getvalue()).decode("ascii")


def _flush_figures(outputs):
    for num in plt.get_fignums():
        fig = plt.figure(num)
        outputs.append({"type": "image", "data": _figure_png(fig)})
    plt.close("all")


def make_display(outputs):
    def display(*objs):
        for obj in objs:
            html = getattr(obj, "_repr_html_", None)
            if callable(html):
                try:
                    markup = html()
                except Exception:  # pragma: no cover
                    markup = None
                if markup:
                    # drop pandas' scoped notebook CSS; the page styles its own tables
                    markup = re.sub(r"<style scoped>.*?</style>", "", markup, flags=re.S)
                    markup = markup.replace(' border="1"', "")
                    text = None
                    to_string = getattr(obj, "to_string", None)
                    if callable(to_string):
                        try:
                            text = to_string()
                        except Exception:
                            text = None
                    outputs.append({"type": "html", "data": markup, "text": text})
                    continue
            outputs.append({"type": "text", "data": repr(obj)})

    return display


def new_namespace():
    ns = {"__name__": "__main__"}
    return ns


def run_cell(source, ns, label="cell"):
    """Run one cell in namespace ns. Returns a list of output dicts."""
    outputs = []
    ns["display"] = make_display(outputs)
    plt.show = lambda *a, **k: _flush_figures(outputs)
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout = _Stream(outputs, "stdout")
    sys.stderr = _Stream(outputs, "stderr")
    try:
        tree = ast.parse(source, filename=label, mode="exec")
        last = None
        if tree.body and isinstance(tree.body[-1], ast.Expr):
            last = ast.Expression(tree.body.pop().value)
        exec(compile(tree, label, "exec"), ns)
        if last is not None:
            value = eval(compile(last, label, "eval"), ns)
            if value is not None:
                ns["display"](value)
    except BaseException:  # noqa: BLE001  the learner sees the traceback, as in Jupyter
        etype, evalue, tb = sys.exc_info()
        lines = traceback.format_exception(etype, evalue, tb)
        # keep only the frames that belong to the learner's own cell
        keep = [lines[0]] + [l for l in lines[1:-1] if label in l] + [lines[-1]]
        outputs.append({"type": "error", "data": "".join(keep)})
    finally:
        sys.stdout, sys.stderr = old_out, old_err
        _flush_figures(outputs)
    return outputs


def run_source(source, ns=None):
    """Run every cell of a file. Returns (cells, outputs_per_cell)."""
    ns = new_namespace() if ns is None else ns
    cells = split_cells(source)
    results = []
    for i, cell in enumerate(cells):
        results.append(run_cell(cell, ns, label=f"<cell {i + 1}>"))
    return cells, results


def run_cells_json(cells):
    """Browser entry point: run cells in one fresh namespace, return JSON."""
    import json

    ns = new_namespace()
    return json.dumps([run_cell(c, ns, label=f"<cell {i + 1}>") for i, c in enumerate(cells)])
