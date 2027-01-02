#!/usr/bin/env python3
"""Build the 44 illustrations under assets/tools, offline.

Run python3 scripts/build_tool_visuals.py [slug ...] with Node, Pillow and
pyftsubset (pip install Pillow 'fonttools[woff]'). The small SVG font subsets
are embedded because SVGs loaded through <img> cannot fetch external fonts.
Diagrams are schematic. Terminal commands and engine tables use SITE_DATA;
standalone CLI results are excerpts from each repository's benchmark report.
The generator does not install or run the packages.
"""
import base64
import json
import math
import subprocess
import sys
import tempfile
from functools import lru_cache
from html import escape
from pathlib import Path
from xml.etree import ElementTree

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets/tools"
FONT = ROOT / "assets/fonts"
BODY, MONO, HEAD = "hankengrotesk500", "fragmentmono400", "bricolagegrotesque600"
PAPER, INK, GRAY, LINE = "#f8f7f4", "#141517", "#5d6169", "#e4e2dc"
RED, GREEN, AMBER = "#b8442a", "#2d6a4f", "#93551d"
DARK, WHITE, PROMPT = "#111317", "#e9eaec", "#e07a5f"
MIST, TINT = "#ced1cf", "#f7eae4"


def site_data():
    js = """global.window = {}; require('./papers-data.js');
            const {engines, utilities} = window.SITE_DATA;
            console.log(JSON.stringify([...engines, ...utilities]));"""
    items = json.loads(subprocess.check_output(["node", "-e", js], cwd=ROOT))
    return {e.get("slug", e["id"].lower()): e for e in items}


# Titles, evaluation context, and data transformations in reading order.
# An asterisk marks the operation being investigated, not a winning result.
FLOW = {
    "prune": ("Review before moving files", "Local preview · simulated files", [
        ("scan", "Scan", "28 AI tools / 193 rules", "Directory audit", "Session discovery"),
        ("shield", "Gate", "Reject symlinks", "Guard protected paths", "Redact · dual consent"),
        ("*list", "Preview", "One-time plan_id", "confirm_token", "Optional AI review"),
        ("bin", "Trash first", "Web UI · CLI", "MCP · 12 tools + MCP App", "Desktop · .vsix · Status bar"),
    ]),
    "lean-proof-audit": ("Tracing a changed definition", "16 handwritten regression cases", [
        ("list", "Source", "Lean 4 file or project", "Optional reference lock", "Static by default"),
        ("fork", "Trace", "Read declarations", "Follow lexical links", "Inspect helper uses"),
        ("*scan", "Compare", "Run four rule classes", "Check locked headers", "and definition bodies"),
        ("check", "Review", "Rule and location", "PASS · WARN · FAIL", "CLI · JSON · MCP"),
    ]),
    "laguerre-steering": ("Correcting a single boundary crossing", "Synthetic prompts · 20 paired seeds", [
        ("grid", "Geometry", "Logits to power cells", "Resolve ties by index", "Track pairwise gaps"),
        ("steps", "Layer cut", "Read self-only suffixes", "Look for a supported", "reversal"),
        ("*angle", "Projection", "Gate by jump size", "Minimum correction", "for one half-space"),
        ("cycle", "Replay", "Check buffer and winner", "Revert rejected edits", "to the original output"),
    ]),
    "metaalign-deferral": ("Stopping before the eighth vote", "Routing simulation · 20 seeds × 500 items", [
        ("list", "Model", "Prior on vote accuracy", "Cost per draw", "Deliberation cost"),
        ("bars", "State", "Votes so far", "Leading label count", "Cap at eight draws"),
        ("*fork", "Bellman policy", "Compare expected loss", "Accept the majority,", "draw again or escalate"),
        ("check", "Evaluate", "Replay paired votes", "Compare with Fixed8", "Test shared bias"),
    ]),
    "f01": ("Four-bit scale selection", "Qwen2.5-3B · M4 Pro", [
        ("wave", "Calibration", "Layer activations", "cs_diag / bw_dkron", "Balance before rounding"),
        ("*steps", "Discrete search", "NVFP4 · E4M3", "MXFP4 · E8M0", "Max kappa = 1.0"),
        ("grid", "MLX packing", "Native 4-bit blocks", "16 or 32 weights", "One scale per block"),
        ("arrow", "Decode", "Zero extra FLOPs", "1.71 to 2.00 GB peak", "1.67× to 2.15× vs BF16¹"),
    ]),
    "a01": ("Key geometry and value ranges", "8,192 tokens · test trace", [
        ("grid", "KV stream", "8,192 tokens", "Keys and values", "Reference attention"),
        ("*wave", "Key geometry", "Fit channel scales", "Rescale keys before", "group quantization"),
        ("steps", "4-bit groups", "Select value ranges", "Round to local grids", "Store the KV cache"),
        ("bars", "Readout", "Dequantize the cache", "Compare attention", "MSE vs KIVI4: -52.8%"),
    ]),
    "a02": ("Filtering a noisy matrix step", "Quadratic D · noisy C0", [
        ("grid", "Mini-batch", "Sample a batch", "at fixed model", "parameters"),
        ("fork", "Split", "Two halves", "Two gradients", "G1 and G2"),
        ("angle", "Divergence", "Estimate noise", "from the split", "difference"),
        ("*wave", "Chebyshev", "Damp noise", "with a polynomial", "filter"),
        ("arrow", "Muon step", "Polar step for", "orthogonalization", "Matrix update"),
    ]),
    "a03": ("Stopping under a fixed budget", "Math replay · 16 checks available", [
        ("list", "Candidates", "Fixed check budget", "Calibrated verifier", "One answer to select"),
        ("bars", "Score", "Read one score", "at a time instead of", "ranking the full pool"),
        ("*steps", "LLR-early", "Accumulate evidence", "Stop at the criterion", "or exhaust the budget"),
        ("check", "Select", "Return one answer", "Compare pass rate", "and checks per request"),
    ]),
    "a04": ("A row-specific gain guard", "QK-Norm · majority attention rows", [
        ("grid", "QK-Norm", "Normalize queries", "and keys · compute", "attention scores"),
        ("bars", "Row limit", "Estimate the safe", "gain for each row", "with a learned guard"),
        ("*cap", "Guard", "Keep lower gains", "unchanged · limit", "excess amplification"),
        ("wave", "Attention", "Read softmax weights", "Count majority rows", "Check test perplexity"),
    ]),
    "a05": ("Exact writes and recurrent state", "Fixed storage · vector MSE", [
        ("list", "Write stream", "Key and value", "Fixed byte budget", "Discrete values"),
        ("*fork", "Admission", "Choose exact cache", "or recurrent memory", "for each write"),
        ("cycle", "State transition", "Cached: freeze state", "Other: recurrent write", "with Cayley rotation"),
        ("bars", "Readback", "Compare vector MSE", "for hybrid and pure KV", "under both encodings"),
    ]),
    "a06": ("Rounding one projection pair at a time", "WikiText-2 · 12 articles", [
        ("grid", "Three factors", "Query · key · value", "Measure the original", "matrix product"),
        ("*angle", "Balance", "Change coordinates", "while preserving the", "unrounded product"),
        ("steps", "4-bit rounding", "Use direct rounding", "as the RTN reference", "Swap Q/K or V/O"),
        ("bars", "Decoder audit", "Isolate each pair", "Hold other layers fixed", "Compare perplexity"),
    ]),
    "a07": ("Low-precision polar repair", "Held-out text loss · nats", [
        ("wave", "Muon state", "Separate momentum", "and weight storage", "FP32 reference"),
        ("steps", "Round", "Simulate low precision", "Track the effect of", "each storage choice"),
        ("*grid", "Polar repair", "Cheap: polynomial", "Full: also check", "retained rank"),
        ("bars", "Text loss", "Evaluate Alice", "and Austen separately", "Check paired intervals"),
    ]),
    "a08": ("Two-channel preconditioning", "Quadratic tests · 40 starts", [
        ("grid", "Curvature", "Use supplied factors", "or fit them to a window", "of recent gradients"),
        ("*cores", "Tensor train", "Represent products", "with linked cores", "One or two channels"),
        ("arrow", "Solve", "Precondition the step", "Toggle RMS scaling", "independently"),
        ("bars", "Loss ratio", "Track final / initial", "Count hits at 1e-6", "across 40 trials"),
    ]),
    "a09": ("Prefix reads and expert routing", "Study A · 64 reads / Study B · load variation", [
        ("list", "Two studies", "A · attention queries", "B · token assignment", "Separate experiments"),
        ("fork", "Binary tree", "A · prefix index", "B · hierarchy of", "candidate experts"),
        ("*steps", "Routing policy", "A · fixed or adaptive cut", "B · vary the number", "of feedback steps"),
        ("bars", "Diagnostics", "A · head MSE and cost", "B · variation in load", "vs direct assignment"),
    ]),
    "a10": ("Partial fills and residual exposure", "Synthetic order book · cash balances", [
        ("list", "Order book", "Finite bid / ask depth", "Limit prices", "Synthetic orders"),
        ("fork", "Reserve", "Joint across orders", "or empirical from", "past executions"),
        ("*steps", "Replay fills", "Apply available depth", "Track unfilled legs", "Delay residual exits"),
        ("bars", "Cash ledger", "Compare policies", "under base, instant", "and capped scenarios"),
    ]),
    "n02": ("Gradient norms, steps and rounding", "WikiText-2 byte model · 120 updates", [
        ("grid", "Gradient", "Compare norms", "Euclidean, polar", "and BW metrics"),
        ("*angle", "Embedding", "Rectangular Schatten", "Factor rises from", "1/49 to >= 1/3"),
        ("steps", "Rounding", "FP32 vs BF16 writes", "Find directed-round", "stall thresholds"),
        ("bars", "Reference", "Check binary64 steps", "Exact rational window", "Compare held-out NLL"),
    ]),
    "n03": ("One spectral metric per epoch", "3,182 paired CPU runs · 8,249 SVDs", [
        ("grid", "Epoch start", "Compute one polar", "factorization at the", "start of each epoch"),
        ("*cycle", "Frozen metric", "Extend to a linear", "positive-definite map", "for later gradients"),
        ("steps", "Step budget", "Carry scalar budget", "Reject failed epochs", "Check suffix noise"),
        ("bars", "SVD audit", "16.2 vs 80.0 SVDs", "Conditional O(e^-7/4)", "No consistent time win"),
    ]),
    "n04": ("Shared-scale rounding and cliffs", "WikiText-2 byte model · CPU simulator", [
        ("grid", "4-bit grid", "Shared block scale", "MXFP4 (32) or", "local NVFP4 (16)"),
        ("*cap", "Rounding cells", "Updates rounded to 0", "or whole-block scale", "jumps (31/4 and 9)"),
        ("wave", "Error feedback", "Virtual iterates", "Carry residuals plus", "Walsh peak rotation"),
        ("bars", "Byte LM", "NVFP4 352.6 -> 2.426", "MXFP4 2.550 -> 2.430", "Higher NLL than FP32"),
    ]),
    "n05": ("Skipping polar steps via stable rank", "Boundary tests & WikiText-2 CPU", [
        ("grid", "Gradient", "Estimate top singular", "value without SVD", "Track row sparsity"),
        ("*fork", "Interval gate", "Two-sided stable-rank", "bounds: peak (1+√k)²/4", "and 1 at both ends"),
        ("cycle", "Route update", "Skip polar when bound", "clears tau, else run", "polar or damped BW"),
        ("bars", "Trade-off", "0 missed violations", "Sparse BW: 0/3 fails", "59.2 vs 14.9 ms CPU"),
    ]),
}

# A compact line drawing per operation, in a 36 x 24 coordinate system.
ICONS = {
    "scan": "M0 9V1H9M27 1H36V9M0 15V23H9M27 23H36V15M4 12H32",
    "shield": "M18 1L30 5Q30 19 18 23Q6 19 6 5ZM12 11L16 15L24 8",
    "list": "M2 4H5M10 4H34M2 12H5M10 12H29M2 20H5M10 20H24",
    "bin": "M4 5H32M8 5L10 23H26L28 5M14 5V1H22V5M15 10V18M21 10V18",
    "wave": "M0 13Q5 -8 10 13T20 13T30 13T36 13",
    "steps": "M0 22H9V16H18V9H27V2H36",
    "grid": "M2 1H34V23H2ZM13 1V23M23 1V23M2 12H34",
    "arrow": "M0 12H34M25 3L34 12L25 21M6 4V20",
    "bars": "M3 22V12M10 22V4M17 22V15M24 22V8M31 22V2",
    "fork": "M0 12H13L24 3H36M13 12L24 21H36",
    "angle": "M30 2L3 12L30 22M3 12H35M20 6Q24 12 20 18",
    "check": "M3 11L13 21L33 2",
    "cap": "M0 22L20 6H36M0 6H4M8 6H12",
    "cycle": "M27 7A10 10 0 1 0 28 15M28 0V8H20",
    "cores": "M0 7H8V17H0ZM14 3H22V21H14ZM28 7H36V17H28ZM8 12H14M22 12H28",
}


@lru_cache(None)
def font(face, size):
    return ImageFont.truetype(str(FONT / (face + ".ttf")), size)


def embedded_font(text):
    # No timestamp updates or platform font discovery in the built plate.
    with tempfile.TemporaryDirectory() as work:
        path = Path(work) / "plate.woff2"
        subprocess.run(["pyftsubset", FONT / (BODY + ".ttf"), "--flavor=woff2",
                        "--text=" + "".join(sorted(set(text))), "--no-hinting",
                        "--layout-features=", "--no-recalc-timestamp", f"--output-file={path}"],
                       check=True)
        return base64.b64encode(path.read_bytes()).decode()


def architecture(slug, item):
    title, context, stages = FLOW[slug]
    name = item["package"] + (" + bw_mlx" if slug == "f01" else "")
    if slug == "f01":
        context += "   /   ¹ Paired NVFP4 run to fastest bw_fold run"
    if slug == "prune":
        context = "v" + item["version"] + "   /   " + context
    body, letters = [], []

    def label(x, y, text, size, color=INK, width=940, end=False):
        assert font(BODY, size).getlength(text) <= width, (slug, text, width)
        letters.append(text)
        anchor = ' text-anchor="end"' if end else ""
        body.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}"{anchor}>{escape(text)}</text>')

    label(30, 52, title, 30, width=625)
    label(930, 50, name, 19, RED, 273, True)
    gap = 28
    w = (900 - (len(stages) - 1) * gap) // len(stages)
    for i, (icon, heading, *lines) in enumerate(stages):
        x = 30 + i * (w + gap)
        active = icon.startswith("*")
        color = RED if active else GRAY
        if i:
            body.append(f'<path d="M{x-24} 179h19m-6 -5l6 5 -6 5" stroke="{GRAY}" fill="none"/>')
        body.append(f'<rect x="{x}" y="88" width="{w}" height="182" '
                    f'fill="{TINT if active else PAPER}" stroke="{RED if active else "#c9c7c1"}"/>')
        body.append(f'<path transform="translate({x+w-51} 105)" d="{ICONS[icon.lstrip("*")]}" '
                    f'stroke="{color}" stroke-width="1.8" fill="none"/>')
        label(x+14, 123, f"{i+1:02d}", 18, color)
        label(x+14, 166, heading, 21, RED if active else INK, w-25)
        # Leave at least 8 pixels on the right, including for the longer CLI labels.
        size = 15 if any(font(BODY, 16).getlength(s) > w-22 for s in lines) else 16
        for j, line in enumerate(lines):
            label(x+14, 199+23*j, line, size, GRAY, w-22)
    label(30, 328, item["id"] + "   /   " + context, 18, GRAY, 880)
    data = embedded_font("".join(letters))
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="360" viewBox="0 0 960 360" role="img" aria-labelledby="title">
<title id="title">{escape(name + ": " + title)}</title>
<style>@font-face{{font-family:Plate;src:url(data:font/woff2;base64,{data})}} text{{font-family:Plate}}</style>
<rect width="960" height="360" fill="{PAPER}"/>
<path d="M30 70H930M30 291H930" stroke="{LINE}"/>
<path d="M30 70H84" stroke="{RED}" stroke-width="3"/>
{chr(10).join(body)}
</svg>
'''
    ElementTree.fromstring(svg)
    (OUT / f"{slug}_arch.svg").write_text(svg, encoding="utf-8")


# Figures share a numbered reading rail and a benchmark strip. The moving
# coordinates illustrate the operation, not a reconstruction of a measured run.
class Canvas:
    def __init__(self, height=460, bg=PAPER):
        self.image = Image.new("RGB", (1680, 2*height), bg)
        self.d = ImageDraw.Draw(self.image)

    def finish(self):
        return self.image.resize((840, self.image.height//2), Image.Resampling.LANCZOS)

    def text(self, x, y, value, size=18, color=INK, face=MONO, align="l", limit=None):
        f = font(face, 2*size)
        width = f.getlength(value) / 2
        if limit is not None:
            assert width <= limit, (value, width, limit)
        left = x - width * {"l": 0, "m": .5, "r": 1}[align]
        assert left >= 0 and left+width <= 840, (x, value)
        self.d.text((2*x, 2*y), value, color, f, anchor=align+"m")

    def line(self, points, color=LINE, width=1):
        self.d.line([(round(2*x), round(2*y)) for x, y in points], color, 2*width, joint="curve")

    def box(self, x, y, w, h, color, border=None):
        x1, x2 = sorted([2*x, 2*(x+w)])
        y1, y2 = sorted([2*y, 2*(y+h)])
        self.d.rectangle((x1, y1, x2, y2), color, border, 2)

    def dot(self, x, y, r, color, border=None):
        self.d.ellipse((2*(x-r), 2*(y-r), 2*(x+r), 2*(y+r)), color, border, 4)

    def vector(self, x, y, dx, dy, color):
        angle = math.atan2(dy, dx)
        tx, ty = x+dx, y+dy
        self.line([(x, y), (tx, ty)], color, 3)
        for a in [angle-.45, angle+.45]:
            self.line([(tx, ty), (tx-12*math.cos(a), ty-12*math.sin(a))], color, 3)


def ramp(x):
    x = max(0, min(1, x))
    return x*x*(3-2*x)


def block(c, t):
    # The affected-block counts and paired MLX runs are in release.js, mlxPanel.
    weights = [-4, 2, 5, -2, 3, -6, 1, 4, -3, 5, -5, 2, -4, 6, 3, -2]
    c.text(34, 111, "NVFP4 / 16 weights", 18)
    c.text(502, 111, "Max kappa = 1.0", 16, GRAY, align="r")
    for y in range(150, 301, 25):
        c.line([(34, y), (502, y)], GRAY if y == 225 else LINE)
    for i, v in enumerate(weights):
        x = 43+i*29
        c.box(x, 225, 15, -12*v, None, MIST)
        recovery = ramp((t-1.6-i*.043)*2.1)
        h = -12*v * (1-ramp(t*1.35) + recovery)
        c.box(x+2, 225, 11, h, GREEN if recovery else RED)
    c.text(34, 337, "E4M3 scale code", 17, GRAY)
    for i in range(7):
        x = 235+38*i
        selected = i == int(6*ramp((t-.8)/1.1))
        c.box(x, 321, 31, 31, RED if selected else LINE)
        c.text(x+16, 337, str(i+1), 17, PAPER if selected else INK, align="m")


def channels(c, t):
    # Key rescaling and the choice of value ranges are independent operations.
    for j, (name, values) in enumerate([
        ("Keys", [27, 38, 150, 22, 46, 26, 34, 56]),
        ("Values", [30, 55, 27, 65, 92, 48, 122, 33]),
    ]):
        x = 42 + j*241
        c.text(x, 114, name, 20, INK, HEAD)
        for g in range(2):
            lo = x+g*107
            top = max(values[g*4:g*4+4])
            height = 155 - (155-(top+6 if j else 70))*ramp(t-j*.9)
            for k in range(16):
                y = 309-height*k/15
                c.line([(lo, y), (lo+99, y)], MIST if k in [0, 15] else LINE)
        for i, v in enumerate(values):
            x0 = x+5+(i//4)*107+(i%4)*24
            h = v if j else v+(min(64, v*1.4)-v)*ramp(t)
            c.box(x0, 309, 13, -v, None, MIST)
            c.box(x0+2, 309, 9, -h, RED if j == 0 else GRAY)
            if t > 1.9+i*.1:
                step = ((max(values[(i//4)*4:(i//4+1)*4])+6) if j else 70)/15
                c.dot(x0+6, 309-round(h/step)*step, 4, GREEN)
        c.text(x, 338, ["Rescaled channels", "Local 4-bit grids"][j], 17, GRAY)


def gradients(c, t):
    c.line([(40, 223), (495, 223)], MIST)
    c.line([(93, 120), (93, 329)], MIST)
    for sign, label in [(-1, "G1"), (1, "G2")]:
        dy = 94*sign
        c.line([(93, 223), (389, 223+dy)], MIST, 2)
        c.text(406, 223+dy, label, 19, GRAY)
        amount = .22+.78*ramp(t*1.5)
        c.vector(93, 223, 296*amount, dy*amount*(1-.82*ramp((t-1.3)/.95)), RED)
    if .65 < t < 2:
        h = 94*ramp((t-.65)*2)
        c.line([(389, 223-h), (389, 223+h)], AMBER, 2)
        c.text(401, 223, "G1-G2", 16, AMBER)
    if t >= 2:
        c.vector(93, 223, 365*ramp((t-2)*1.5), 0, GREEN)
        c.text(193, 149, "Filtered step", 18, GREEN)
    c.dot(93, 223, 5, INK)


def stopping(c, t):
    # The continuous relaxation is a separate reference, not the LLR trace.
    c.text(35, 112, "Lambert W", 17, GRAY)
    c.text(229, 112, "Sequential evidence", 17, GRAY)
    c.line([(38, 148), (38, 306), (193, 306)], MIST, 2)
    curve = [(38+14*w*math.exp(w), 306-80*w)
             for w in [i/50 for i in range(1+int(90*ramp(t)))]]
    c.line(curve, RED, 3)
    c.dot(*curve[-1], 5, RED)
    c.text(38, 335, "x = w exp(w)", 16)
    c.line([(231, 148), (231, 306), (506, 306)], MIST, 2)
    c.line([(231, 182), (506, 182)], AMBER, 2)
    c.text(500, 148, "Stop threshold", 16, AMBER, align="r")
    scores = [0, 23, 12, 49, 39, 72, 81, 68, 96, 118, 135]
    n = min(10, int(max(0, t-.9)*7))
    trail = [(231+17*i, 306-v) for i, v in enumerate(scores[:n+1])]
    c.line(trail, INK, 3)
    for x, y in trail:
        c.dot(x, y, 4, INK)
    for i in range(16):
        c.box(235+17*i, 327, 11, 12, GREEN if i < n else LINE)
    if n == 10:
        c.dot(*trail[-1], 7, GREEN)
        c.text(499, 234, "Stop", 20, GREEN, HEAD, "r")


def guard(c, t):
    for j, (gain, cap) in enumerate([(6, 9), (15, 8), (13, 10)]):
        y = 161+j*73
        c.text(36, y, f"Row {j+1}", 17, GRAY)
        c.box(116, y-10, gain*24, 20, LINE)
        applied = gain - max(0, gain-cap)*ramp((t-1.28-j*.25)*1.65)
        c.box(116, y-10, applied*24*ramp(t*1.8), 20, RED if gain > cap else GREEN)
        xx = 116+cap*24
        c.line([(xx, y-23), (xx, y+23)], INK, 2)
    c.text(36, 111, "Gain", 18, INK)
    c.text(503, 111, "Vertical mark: row limit", 16, GRAY, align="r")
    c.text(36, 347, "Below limit: no change", 17, GREEN)


def recurrence(c, t):
    cached = {1, 4, 6}
    n = min(t*3, 8)
    c.text(31, 115, "Writes", 18, GRAY)
    for i in range(8):
        x = 129+i*45
        exact = i in cached
        color = GREEN if exact else RED
        c.box(x, 99, 34, 32, color if n > i else LINE)
        c.text(x+17, 116, "K" if exact else "R", 17, PAPER if n > i else GRAY, align="m")
    for i in range(3):
        x = 40+53*i
        c.box(x, 216, 45, 37, GREEN if sorted(cached)[i] < n else PAPER, MIST)
    c.text(40, 184, "K / exact KV", 17, GREEN)
    c.text(40, 292, "Cache write:", 17, GRAY)
    c.text(40, 319, "state frozen", 17, INK)
    cx, cy = 373, 242
    c.dot(cx, cy, 81, None, MIST)
    c.line([(276, cy), (470, cy)])
    c.line([(cx, 148), (cx, 333)])
    angle = sum(ramp(n-i)*1.15 for i in range(8) if i not in cached)
    for sign in (-1, 1):
        dx, dy = 81*math.cos(angle), sign*81*math.sin(angle)
        c.line([(cx, cy), (cx+dx, cy+dy)], RED, 2)
        c.dot(cx+dx, cy+dy, 6, RED)
    c.text(374, 348, "R / Cayley rotation", 17, RED, align="m")


def lattice(c, t):
    # A scalar slice of the quickstart's diagonal product: 8*1*1 = 2*2*2.
    c.text(36, 111, "Before rounding: Q × K × V = 8", 18)
    a = 2**(3-2*ramp(t))
    b = 2**ramp(t)
    for i, val in enumerate([a, b, b]):
        x = 41+154*i
        c.box(x, 244, 125, -val*13, [RED, INK, GRAY][i])
        c.text(x+62, 265, "QKV"[i], 18, align="m")
    c.text(36, 313, "4-bit grid", 17, GRAY)
    for i in range(16):
        x = 171+21*i
        c.line([(x, 294), (x, 332)], MIST)
        if i < 15:
            xx = x+(-1)**i*(4+i%5)*(1-ramp((t-1-i*.045)*1.5))
            c.dot(xx, 310+(-1)**i*6, 5, GREEN if t >= 2.4 else RED)
    if t > 2.1:
        c.text(36, 352, "Audit separately: Q/K   |   V/O", 17, AMBER)


def repair(c, t):
    c.text(34, 112, "Block scale", 17, GRAY)
    c.text(296, 112, "Singular values", 17, GRAY)
    exponents = [-2, 0, -1, 1, -1, 0]
    for i, e in enumerate(exponents):
        y = 151+i*34
        color = RED if i <= t*6 else MIST
        c.text(34, y, f"2^{e:2}", 16, color)
        for k in range(5):
            c.box(105+26*k, y-10, 21, 21, LINE)
            c.box(105+26*k, y+10, 21, -(3+((k+4)*(i+1))%17), color)
    c.line([(269, 128), (269, 340)])
    for i, h in enumerate([164, 125, 86, 38, 8]):
        x = 301+41*i
        post = h if i < 4 else 0
        repaired = post+(118-post)*ramp((t-1.35)*.95) if post else 0
        c.box(x, 308, 23, -h, None, MIST)
        c.box(x+3, 308, 17, -((1-ramp(t))*h+ramp(t)*repaired), RED)
    c.line([(291, 190), (501, 190)], GRAY)
    if t >= 2:
        c.text(297, 337, "Check lost rank", 17, AMBER)
        c.dot(476, 307, 10, None, AMBER)


def cores(c, t):
    c.text(34, 113, "Two product channels", 17, GRAY)
    for j, label in enumerate(["A", "B"]):
        y = 181+93*j
        active = t >= j*.74
        color = [RED, GREEN][j] if active else MIST
        c.line([(53, y), (364, y), (410, 227)], color, 2)
        for k in range(3):
            x = 53+113*k
            c.box(x, y-31, 70, 62, PAPER, color)
            c.text(x+35, y, label+str(k+1), 22, color, align="m")
            if k < 2:
                c.text(x+92, y-17, "×", 19, color, align="m")
        u = ramp((t-j*.74)*.76)
        c.dot(40+370*u, y+(227-y)*max(0, (u-.875)*8), 6, color)
    c.dot(418, 227, 17, PAPER, INK)
    c.text(418, 227, "+", 22, align="m")
    c.vector(435, 227, 58, 0, RED if t > 2 else GRAY)
    c.text(34, 343, "Solve", 18, INK)
    c.text(128, 343, "RMS step normalization", 17, RED if t > 2.25 else GRAY)
    c.box(417, 334, 61, 17, LINE)
    c.dot(425+45*ramp((t-2)*1.65), 342, 10, RED)


def routing(c, t):
    c.text(33, 115, "Dense", 17, GRAY)
    c.text(235, 115, "Binary prefix tree", 17, INK)
    for i in range(8):
        for j in range(8):
            c.box(35+i*16, 156+j*16, 12, 12, MIST if i+j > 14*t else GRAY)
    prefix = 5
    for level in range(4):
        for i in range(2**level):
            x = 193+312*(i+.5)/2**level
            y = 153+52*level
            active = i == prefix >> (3-level) and t*1.6 >= level
            if level:
                px = 193+312*(i//2+.5)/2**(level-1)
                c.line([(px, y-52), (x, y)], RED if active else MIST, 3 if active else 2)
            c.dot(x, y, 7, RED if active else PAPER, RED if active else MIST)
    yy = 179+104*ramp((t-.45)*.7)
    c.line([(189, yy), (508, yy)], AMBER, 2)
    c.text(33, 344, "All pairs", 16, GRAY)
    c.text(206, 344, "Choose a prefix depth", 16, AMBER)


def order_book(c, t):
    c.text(33, 112, "Buy 4 · limit 101", 19)
    fill = 2*ramp((t-.7)*1.1)
    for j, (price, qty) in enumerate([(102, 3), (101, 2), (99, 4)]):
        y = 163+54*j
        c.text(34, y, ("Ask " if j < 2 else "Bid ")+str(price), 18, GRAY)
        for i in range(qty):
            x = 147+i*85
            c.box(x, y-17, 77, 34, LINE)
            color = [MIST, RED, GREEN][j]
            if j == 1:
                c.box(x, y-17, 77*(1-ramp(fill-i)), 34, color)
            else:
                c.box(x, y-17, 77, 34, color)
    c.text(35, 336, "Filled", 17, GREEN)
    for i in range(4):
        c.box(147+i*85, 319, 77, 34, PAPER, MIST)
        if i < fill:
            c.box(147+i*85, 319, 77*ramp(fill-i), 34, GREEN)
        elif t > 2+i*.1:
            c.text(185+i*85, 336, "open", 15, AMBER, align="m")


def prune(c, t):
    files = [("symlink", "Reject"), (".credentials.yaml", "Protect"),
             ("~/WorkBuddy", "Skip"), ("recent draft", "Keep"),
             ("old draft", "Review"), ("superseded_by", "Recheck")]
    for i, (name, decision) in enumerate(files):
        y = 119+i*43
        active = t*2.7 >= i
        color = AMBER if i < 3 else GRAY
        if i == 4 and t > 2.56:
            decision, color = "Trash", GREEN
        if i == 5 and t > 2.23:
            decision, color = "Verified", GREEN
        c.line([(35, y+21), (501, y+21)])
        c.dot(45, y, 5, color if active else LINE)
        c.text(66, y, name, 18, INK if active else GRAY)
        if active:
            c.text(493, y, decision, 17, color, align="r")
    c.line([(30, 98+min(1, t/2.1)*256), (503, 98+min(1, t/2.1)*256)], RED, 2)


def proof_audit(c, t):
    # The locked and changed EvenCount bodies in the parity fixture.
    c.text(32, 117, "theorem evenBatch : EvenCount 14", 20)
    for i, (name, divisor) in enumerate([("Lock", 2), ("Candidate", 1)]):
        x = 32 + 240*i
        c.box(x, 148, 222, 90, TINT if i and t >= 1 else PAPER, MIST)
        c.text(x+14, 171, name, 18, GRAY, BODY)
        c.text(x+14, 207, f"n % {divisor} = 0", 22)
        c.line([(x+66, 224), (x+66+14*ramp(t-0.8), 224)], RED, 2)
        for j, n in enumerate((14, 3)):
            if t >= 0.4+1.6*j:
                match = n % divisor == 0
                c.text(x+14, 269+40*j, f"n = {n:2d}", 18, GRAY)
                c.text(x+201, 269+40*j, "true" if match else "false", 18,
                       GREEN if match else RED, align="r")
    if t >= 1:
        c.text(480, 171, "body_drift", 16, RED, align="r")


def projection(c, t):
    # README example: start at 2, add 1, project onto 4z <= 9.
    c.text(50, 113, "s0(z) = 9", 18, RED)
    c.text(490, 113, "s1(z) = 4z", 18, INK, align="r")
    for x, label in [(160, "2"), (215, "9/4"), (380, "3")]:
        c.line([(x, 135), (x, 314)], MIST)
        c.text(x, 335, label, 17, GRAY, align="m")
    c.line([(50, 308), (490, 308)], MIST)
    c.line([(50, 242), (490, 242)], RED, 2)
    c.line([(50, 308), (490, 132)], INK, 2)
    z = 2+ramp(t-0.65)-0.75*ramp(t-1.85)
    x = 160+220*(z-2)
    y = 440-88*z
    c.line([(x, 242), (x, y)], AMBER, 2)
    c.dot(x, y, 7, INK)
    c.dot(x, 242, 5, RED)
    if t >= 2:
        c.vector(380, 273, x-380, 0, GREEN)
        c.text(298, 296, "-3/4", 17, GREEN, align="m")


def votes(c, t):
    # In this simulation one disagreement rules out unanimity at the cap.
    rows = [("Fixed8", "11010110"), ("Bellman", "110"), ("Bellman", "11111111")]
    for i, (name, path) in enumerate(rows):
        y = 137+86*i
        c.text(32, y, name, 17)
        shown = min(len(path), max(0, math.ceil((t-i)*10)))
        for j in range(8):
            x = 121+j*35
            c.box(x, y-18, 30, 36, PAPER, MIST)
            if j < shown:
                c.text(x+15, y, path[j], 21, RED if path[j] == "0" else INK, align="m")
            elif shown == len(path):
                c.line([(x+5, y+11), (x+25, y-11)], MIST, 2)
        if shown == len(path):
            c.text(503, y, "Accept" if i == 2 else "Escalate", 19,
                   GREEN if i == 2 else AMBER, BODY, align="r")


def norms(c, t):
    # Rectangular Schatten embedding factor and FP32/BF16 write rounding.
    c.text(36, 114, "Norm geometry vs write precision", 19, INK, HEAD)
    cx, cy = 152, 232
    for i in range(4):
        r = 26 + 22*i
        rx = r * (1.0 + 0.25*ramp(t))
        ry = r * (1.0 - 0.18*ramp(t))
        c.d.ellipse((2*(cx-rx), 2*(cy-ry), 2*(cx+rx), 2*(cy+ry)), None, MIST if i < 3 else RED, 3)
    c.text(152, 336, "Schatten >= 1/3", 17, RED, align="m")
    # Right side: FP32 vs BF16 stall bar
    c.line([(300, 145), (300, 315)], MIST, 2)
    rows = [("AdamW", 2.5315, GREEN), ("Polar", 2.5748, INK), ("SGD-M", 2.6695, GRAY)]
    for i, (name, val, col) in enumerate(rows):
        y = 175 + 52*i
        w = int((val - 2.35) * 440 * ramp(t - 0.4 - 0.2*i))
        c.text(292, y, name, 16, GRAY, align="r")
        c.box(304, y-12, max(6, w), 24, col)
        if t > 1.3 + 0.2*i:
            c.text(312 + max(6, w), y, f"{val:.4f}", 15, col)


def epochs(c, t):
    # Compare PolarMuon (SVD every step) against epoch-frozen metric (1 SVD/epoch).
    c.text(36, 114, "SVD calls across 10 gradient steps", 19, INK, HEAD)
    c.text(36, 168, "PolarMuon", 17, GRAY)
    c.text(36, 258, "Frozen HJ", 17, RED)
    shown = min(10, max(1, math.ceil(t * 3.8)))
    for i in range(10):
        x = 152 + i * 35
        c.box(x, 152, 26, 32, PAPER, MIST)
        c.box(x, 242, 26, 32, PAPER, MIST)
        if i < shown:
            c.box(x+3, 155, 20, 26, AMBER)
            is_svd = (i % 5 == 0)
            c.box(x+3, 245, 20, 26, RED if is_svd else LINE)
            c.text(x+13, 168, "S", 15, PAPER, align="m")
            c.text(x+13, 258, "S" if is_svd else ".", 15, PAPER if is_svd else GRAY, align="m")
    c.text(152, 314, "S = polar SVD    . = reuse epoch metric", 16, GRAY)
    if t > 2.0:
        c.text(496, 202, "80.0 SVDs", 16, AMBER, align="r")
        c.text(496, 292, "16.2 SVDs", 16, RED, align="r")


def cliff(c, t):
    # Shared block scale cliff and virtual-iterate error feedback.
    c.text(36, 114, "Block scale jump vs error feedback", 19, INK, HEAD)
    c.line([(42, 304), (496, 304)], MIST, 2)
    c.line([(42, 146), (42, 304)], MIST, 2)
    # Piecewise staircase showing dead zone + sudden scale cliff
    pts = [(42, 286), (170, 286), (170, 232), (310, 232), (310, 166), (490, 166)]
    c.line(pts, GRAY, 2)
    c.text(106, 270, "dead zone", 15, AMBER, align="m")
    c.line([(310, 232), (310, 166)], RED, 4)
    c.text(320, 198, "scale cliff", 15, RED)
    # Moving point showing virtual iterate carrying residual across the jump
    p = ramp(t / 2.4)
    x = 64 + 380 * p
    y_true = 286 - 115 * p
    y_q = 286 if x < 170 else (232 if x < 310 else 166)
    c.dot(x, y_q, 6, RED)
    if t > 1.0:
        c.line([(x, y_q), (x, y_true)], GREEN, 2)
        c.dot(x, y_true, 6, GREEN)
        c.text(492, 332, "green = virtual iterate (EF)", 15, GREEN, align="r")


def rank_gate(c, t):
    # Fixed-stable-rank envelope peaking at (1+sqrt(k))^2/4, collapsing to 1 at ends.
    c.text(36, 114, "Polar / gradient decrease ceiling", 19, INK, HEAD)
    x0, x1, y0, y1 = 56, 488, 306, 152
    c.line([(x0, y0), (x1, y0)], MIST, 2)
    c.line([(x0, y1), (x0, y0)], MIST, 2)
    # Tau threshold line
    ytau = 248
    c.line([(x0, ytau), (x1, ytau)], GREEN, 2)
    c.text(x1, ytau - 14, "skip threshold tau", 15, GREEN, align="r")
    # Smooth arch peaking near left-middle (s < 2), returning to 1 at both ends
    curve = []
    for i in range(41):
        u = i / 40
        h = math.sin(math.pi * (u ** 0.55)) ** 1.3
        curve.append((x0 + (x1 - x0) * u, y0 - 138 * h))
    c.line(curve, INK, 3)
    # Moving interval [s_lo, s_hi] sweeping from low rank to middle and high rank
    u = 0.08 + 0.78 * ramp(t / 2.5)
    lo_x = x0 + (x1 - x0) * max(0.0, u - 0.07)
    hi_x = x0 + (x1 - x0) * min(1.0, u + 0.07)
    h_max = max(math.sin(math.pi * (max(0.0, u + d) ** 0.55)) ** 1.3 for d in (-0.07, 0.0, 0.07))
    y_hi = y0 - 138 * h_max
    skip = y_hi >= ytau
    col = GREEN if skip else RED
    c.box(lo_x, y_hi, hi_x - lo_x, y0 - y_hi, TINT if not skip else "#e2f0e9", col)
    c.text(x0, 332, "s = 1 (skip)", 15, GRAY)
    c.text(x1, 332, "s = k (skip)", 15, GRAY, align="r")
    c.text((lo_x + hi_x)/2, max(142, y_hi - 14), "skip SVD" if skip else "run polar", 15, col, align="m")


# Each row: plotter, the three active cues, benchmark readout and scope.
SCENES = {
    "f01": (block, [
        ("Round a block", "3.63% became all zero"),
        ("Test discrete scales", "E4M3 subnormal codes"),
        ("Repack the weights", "95.4% of lost blocks back"),
    ], "WT2   /   MLX 15.71    SmoothQuant 15.74    E4M3 search 14.71",
        "Qwen2.5-3B · Lower perplexity, slower decoding than MLX default."),
    "a01": (channels, [
        ("Fit key scales", "Compress outlier ranges"),
        ("Set value ranges", "16 levels per group"),
        ("Decode attention", "Compare output error"),
    ], "8,192 tokens   /   KIVI4 0.0009585 → Geom4 0.0004521 MSE",
        "Test error fell 52.8%. On the earlier trace it rose 23.7%."),
    "a02": (gradients, [
        ("Split the batch", "Compare two gradients"),
        ("Estimate noise", "Use the split difference"),
        ("Filter the step", "Chebyshev polar update"),
    ], "Task D   /   AdamW 0.61776 → Cheby 0.23879",
        "Pure had lower squared error on D: 0.19951. Cheby trailed AdamW on noisy C0."),
    "a03": (stopping, [
        ("Relaxation", "W models screening cost"),
        ("Replay scores", "Add log evidence"),
        ("Stop early", "Skip remaining checks"),
    ], "Math replay   /   Ranked 16.00 → LLR-early 11.40 checks",
        "Mean checks fell 28.75%. Pass rate also fell, from 33.47% to 32.48%."),
    "a04": (guard, [
        ("Score each row", "Measure amplification"),
        ("Learn a gain limit", "One threshold per row"),
        ("Limit excess gain", "Check concentration"),
    ], "High gain   /   Majority rows 21,096 → 990 of 55,296",
        "Fewer concentrated rows came with higher perplexity: 25.6828 → 26.9718."),
    "a05": (recurrence, [
        ("Route a write", "Cache or recurrence"),
        ("Freeze on admission", "Skip the recurrent write"),
        ("Rotate on other writes", "Unit-circle eigenvalues"),
    ], "FP32   /   KV13 0.4583 → H8 0.3181 vector MSE",
        "With lossless indices, pure KV had lower error: PK19 0.20833 vs PH11 0.21762."),
    "a06": (lattice, [
        ("Balance factors", "Keep the exact product"),
        ("Round to 4 bits", "Snap to the nearest level"),
        ("Swap one pair", "Test the decoder again"),
    ], "WikiText-2   /   RTN 18.16 → Q/K only 18.11 perplexity",
        "V/O alone reached 5528.22. The unrounded identity does not protect the decoder."),
    "a07": (repair, [
        ("Round blocks", "Trace powers of two"),
        ("Repair the step", "Short polar polynomial"),
        ("Inspect rank", "Full checks lost modes"),
    ], "Cheap → Full   /   Alice 2.2612 → 2.2478 nats",
        "Austen reversed direction: 2.2390 → 2.2467. Both paired intervals include zero."),
    "a08": (cores, [
        ("Link the cores", "A product of factors"),
        ("Add a channel", "Capture skew coupling"),
        ("Solve and rescale", "Compare with RMS off"),
    ], "Fitted curvature   /   Fit 0.555 → FitRMS 0.112 mean ratio",
        "Neither fit reached 1e-6 in 40 trials. Supplied curvature reached it in 30."),
    "a09": (routing, [
        ("Compare reads", "Dense vs tree access"),
        ("Follow a prefix", "Branch on the query"),
        ("Cut at depth", "Read selected groups"),
    ], "64 reads   /   Fixed 0.00419 → Query 0.00515 head MSE",
        "Query selection increased error by 22.9%. Expert load was a separate study."),
    "a10": (order_book, [
        ("Place a limit order", "Buy four, limit 101"),
        ("Consume depth", "Two available at 101"),
        ("Leave two unfilled", "102 exceeds the limit"),
    ], "Base cash   /   Joint 22.19585    Empirical 22.59440",
        "Synthetic orders only. With delayed exits and capped losses both balances fell below zero."),
    "prune": (prune, [
        ("Scan roots safely", "Skip links and secrets"),
        ("Filter by age", "Preview old drafts"),
        ("Check the winner", "Confirm before Trash"),
    ], "Trash by default   /   No silent permanent deletion",
        "Reading sessions and sending redacted summaries require separate consent."),
    "lean-proof-audit": (proof_audit, [
        ("Compare headers", "Both assert EvenCount 14"),
        ("Check definitions", "The divisor changes"),
        ("Test by hand", "The predicates differ at 3"),
    ], "Static audit   /   12/12 positive cases flagged, 0/4 clean controls flagged",
        "Handwritten cases developed with the rules. A pass cannot certify semantic fidelity."),
    "laguerre-steering": (projection, [
        ("Start at z = 2", "The first score is higher"),
        ("Add one", "The second score leads"),
        ("Project back", "Scores tie at z = 9/4"),
    ], "One half-space   /   The smallest correction to the update is -3/4",
        "The lower index owns the tie. For nonlinear continuations, check the edit by replay."),
    "metaalign-deferral": (votes, [
        ("Collect eight votes", "Mixed answers escalate"),
        ("Stop at the split", "Skip five draws here"),
        ("Check unanimity", "Accept at the cap"),
    ], "Simulation   /   Mean fast draws   Fixed8 8.0000   Bellman 5.7312",
        "Both routes reached 87.09% accuracy, falling to 67.09% under shared bias."),
    "n02": (norms, [
        ("Vary the norm", "Embedding factor >= 1/3"),
        ("Fix scalar step", "Strips lose rank/cond."),
        ("Round writes", "Compare FP32 vs BF16"),
    ], "WikiText-2 CPU   /   AdamW 2.5315    PolarMuon 2.5748    SGD-M 2.6695 NLL",
        "120 updates, 3 seeds. AdamW had the lowest held-out NLL under both writes."),
    "n03": (epochs, [
        ("Factor once", "One SVD per epoch"),
        ("Freeze metric", "Reuse damped map"),
        ("Check budget", "Retain O(e^-7/4) bound"),
    ], "Factorization   /   PolarMuon 80.0 SVDs -> Frozen HJ rel. 16.2 SVDs",
        "Fewer SVDs did not consistently cut CPU time or improve digits accuracy."),
    "n04": (cliff, [
        ("Map rounding", "Dead zones & cliffs"),
        ("Store residual", "Virtual-iterate EF32"),
        ("Rotate peaks", "Walsh + error feedback"),
    ], "WikiText-2 CPU   /   NVFP4 RTN 352.6 -> EF32 2.426    MXFP4 R-EF 2.430 NLL",
        "CPU simulator only. Both 4-bit polar variants trailed FP32 Polar (2.390 NLL)."),
    "n05": (rank_gate, [
        ("Bound rank", "Two-sided interval"),
        ("Check ceiling", "Peak (1+sqrt(k))^2/4"),
        ("Skip or run", "0 missed violations"),
    ], "Boundaries   /   100% skip, 0 misses    Sparse BW: Frozen 3/3 -> Stream 0/3",
        "On CPU WikiText-2, Python checks made Routed slower than Polar (59.2 vs 14.9 ms)."),
}


def principle(slug, item):
    painter, cues, result, note = SCENES[slug]
    for i in range(33):
        t = i/11
        c = Canvas()
        c.text(32, 45, FLOW[slug][0], 30, INK, HEAD, limit=637)
        c.text(807, 45, item["id"]+" / DEMO", 17, GRAY, align="r")
        c.line([(32, 80), (808, 80)], LINE, 2)
        c.line([(32, 80), (32+776*(i+1)/33, 80)], RED, 2)
        c.line([(527, 106), (527, 346)])
        painter(c, t)
        for k, (title, hint) in enumerate(cues):
            y = 124+84*k
            active = int(t) == k
            color = RED if active else GRAY
            c.text(550, y, f"0{k+1}", 16, color)
            c.text(588, y, title, 20, RED if active else INK, HEAD, limit=229)
            c.text(588, y+28, hint, 18, GRAY, BODY, limit=227)
            if active:
                c.line([(527, y-15), (527, y+41)], RED, 3)
        c.line([(32, 371), (808, 371)])
        c.text(32, 401, result, 20, INK, HEAD, limit=776)
        c.text(32, 432, note, 18, AMBER, BODY, limit=776)
        yield c.finish(), 160


# Excerpts from the standalone repositories' benchmarks/results.json.
# Keep sample boundaries and negative controls visible on the final screen.
CLI_TABLES = {
    "lean-proof-audit": {
        "columns_en": ["Primary class", "Detected", "Cases"],
        "rows": [["Escape", "3", "3"], ["Drift", "3", "3"],
                 ["Vacuous", "3", "3"], ["Trivial", "3", "3"]],
        "notes": ["WARN and FAIL count as positive. No flags on the four clean controls.",
                  "These cases were written alongside the rules. No held-out sample."],
    },
    "laguerre-steering": {
        "columns_en": ["Read or edit", "Interference correct", "Clean correct"],
        "rows": [["Greedy", "0/60", "60/60"], ["Adaptive read", "60/60", "0/60"],
                 ["Damping, knee 2", "60/60", "60/60"], ["Damping, knee 1.2", "60/60", "25/60"]],
        "notes": ["Jump sizes were separated by design. These scores do not measure factuality.",
                  "Separate quantization screen: 6/6 perplexity doublings flagged, 32 false positives."],
    },
    "metaalign-deferral": {
        "columns_en": ["Route", "Calibrated", "Shared bias", "Draws", "Cost"],
        "rows": [["Fixed8", "87.09%", "67.09%", "8.0000", "0.571212"],
                 ["Bellman", "87.09%", "67.09%", "5.7312", "0.559666"]],
        "notes": ["The routes made the same decisions. Reversing unanimous answers preserved agreement.",
                  "Separate trace audit on 10 constructed pairs: BlindStep flagged 9/10 leaks and 5/10 controls."],
    },
}


def terminal(item, page):
    c = Canvas(440, DARK)
    c.text(26, 34, item["package"], 21, WHITE, MONO)
    labels = ("01 Setup", "02 CLI") if item.get("slug") in CLI_TABLES else ("01 Install", "02 Python")
    for i, (x, label) in enumerate(zip((387, 540, 678), (*labels, "03 Results"))):
        c.text(x, 34, label, 18, PROMPT if i == page else "#a9adb4")
    c.line([(26, 66), (814, 66)], "#35393f")
    return c


def command_lines(item):
    commands = ["pip install " + item["release_download_url"]]
    if item.get("mlx"):
        # Match the local checkpoint command in release.js, mlxPanel.
        commands.extend([
            "pip install https://raw.githubusercontent.com/yoyo-wu98/mathematical-monographs/main/wheels/bw_mlx-0.3.0-py3-none-any.whl",
            "python3 -m bw_mlx quantize --model ./local-qwen --mode nvfp4 --method nvfp4_e4m3_clip --out qwen_nvfp4",
        ])
    return commands


def mono_size(columns, width):
    # Check the shipped typeface, not an approximate characters-per-em ratio.
    return next(s for s in range(21, 10, -1) if font(MONO, 2*s).getlength("0"*columns) <= 2*width)


def benchmark_screen(slug, item, count):
    c = terminal(item, 2)
    test = "Gaussian blocks · CPU" if slug == "f01" else FLOW[slug][1]
    c.text(26, 101, "Benchmark  /  "+test, 23, WHITE, HEAD, limit=788)
    table = item["benchmark_table"]
    # Omit bilingual glosses and typeset minus/delta in the bundled mono face.
    def english(s):
        return s.split(" · ")[0].replace("−", "-").replace("Δ", "d")
    cells = [[english(v) for v in row] for row in [table["columns_en"], *table["rows"]]]
    if slug == "f01":
        cells = cells[:3]  # The CPU example is MXFP4; report MLX separately.
    widths = [max(map(len, col)) for col in zip(*cells)]
    size = mono_size(sum(widths)+2*(len(widths)-1), 786)
    for i, row in enumerate(cells[:count+1]):
        line = "  ".join(v.ljust(w) if not j else v.rjust(w) for j, (v, w) in enumerate(zip(row, widths)))
        c.text(26, 152+i*38, line, size, PROMPT if not i else WHITE, limit=790)
    if slug in CLI_TABLES and count == len(table["rows"]):
        c.line([(26, 341), (814, 341)], "#35393f")
        for i, note in enumerate(table["notes"]):
            c.text(26, 370+i*30, note, 18, "#a8cfbd", BODY, limit=788)
    if slug == "f01" and count >= 3:
        rows = item["mlx"]["rows"]
        default = next(r for r in rows if r[:2] == ["NVFP4", "default"])
        clip = next(r for r in rows if r[1] == "nvfp4_e4m3_clip")
        c.line([(26, 266), (814, 266)], "#35393f")
        c.text(26, 302, "Qwen2.5-3B · M4 Pro  /  NVFP4 · nvfp4_e4m3_clip", 20, PROMPT)
        if count >= 4:
            c.text(26, 343, f"WT2  {float(default[6]):.2f} → {float(clip[6]):.2f}    "
                   f"{float(clip[2]):.2f} GB on disk    Max kappa = 1.0", 20, WHITE)
    return c.finish()


def usage(slug, item):
    # Keep published results separate from the example commands' stdout.
    cli = slug in CLI_TABLES
    if cli:
        item = dict(item, benchmark_table=CLI_TABLES[slug])
        clone, cd, *code = item["quickstart"].splitlines()
        commands = [clone, cd]
    else:
        commands = command_lines(item)
        code = ["python3 - <<'PY'", *item["quickstart_py"].splitlines(), "PY"]
    script = "\n".join(commands)
    for k in range(1, 11):
        c = terminal(item, 0)
        lines = script[:math.ceil(len(script)*k/10)].split("\n")
        size = 18 if len(commands) > 1 else 21
        cols = int(740 / (font(MONO, 2*size).getlength("0")/2))
        y = 105
        for line in lines:
            c.text(26, y, "$", size, PROMPT)
            while len(line) > cols:
                cut = max(line.rfind("/", 0, cols-1), line.rfind(" ", 0, cols-1)) + 1
                assert cut, line
                part, line = line[:cut]+"\\", line[cut:]
                c.text(56, y, part, size, WHITE)
                y += 28
            c.text(56, y, line, size, WHITE)
            y += 42
        assert y <= 438
        c.box(57+font(MONO, 2*size).getlength(line)/2, y-52, 9, 20, PROMPT)
        yield c.finish(), 150 if k < 10 else 540
    size = mono_size(max(map(len, code)), 750)
    for k in range(1, 13):
        c = terminal(item, 1)
        for j, line in enumerate(code[:math.ceil(len(code)*k/12)]):
            y = 102+j*min(52 if cli else 31, 301//max(1, len(code)-1))
            if cli or j == 0:
                c.text(26, y, "$", size, PROMPT)
            color = "#a8cfbd" if line.startswith(("from ", "import ")) else WHITE
            c.text(56, y, line, size, color, limit=750)
        c.line([(26, 428), (26+788*k/12, 428)], PROMPT, 2)
        yield c.finish(), 140 if k < 12 else 710
    n = 4 if slug == "f01" else len(item["benchmark_table"]["rows"])
    for k in range(n+1):
        yield benchmark_screen(slug, item, k), 180 if k < n else 1800


def gif(path, animation):
    frames, durations = zip(*animation)
    # One adaptive palette per film prevents temporal dither and lets GIF
    # delta frames skip unchanged labels, even on opposite sides of a chart.
    sample = Image.new("RGB", (840, frames[0].height*5))
    for j in range(5):
        sample.paste(frames[round((len(frames)-1)*j/4)], (0, frames[0].height*j))
    # Reserve small semantic accents even if they only occur on a few pixels.
    for i, color in enumerate([RED, GREEN, AMBER, PROMPT, DARK, PAPER, INK]):
        sample.paste(color, (i*40, 0, (i+1)*40, 32))
    palette = sample.quantize(128)
    indexed = [f.quantize(palette=palette, dither=Image.Dither.NONE) for f in frames]
    indexed[0].save(path, save_all=True, append_images=indexed[1:], loop=0,
                    duration=list(durations), optimize=True, disposal=1)


def build(slug, item):
    architecture(slug, item)
    gif(OUT / f"{slug}_principle.gif", principle(slug, item))
    if not item.get("demo"):
        gif(OUT / f"{slug}_usage.gif", usage(slug, item))
    for path in sorted(OUT.glob(slug + "_*")):
        print(f"{path.name:26} {path.stat().st_size:7} bytes", flush=True)


if __name__ == "__main__":
    data = site_data()
    OUT.mkdir(exist_ok=True)
    for key in sys.argv[1:] or FLOW:
        build(key, data[key])
