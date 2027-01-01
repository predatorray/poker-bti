"""Cut the chosen portraits out of their plain background (rembg isnet-anime).

usage: cutout.py GEN_DIR CODE=SEED [CODE=SEED+ ...]
A trailing + also removes backdrop trapped between hair and body. Check the result: it
works by colour, so it can bite into clothes that match the backdrop.
-> cutouts/<CODE>.webp, 832x1216 RGBA, the input of compose.mjs.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from rembg import new_session, remove
from scipy import ndimage

gen, picks = Path(sys.argv[1]), dict(a.split("=") for a in sys.argv[2:])
out = Path(__file__).resolve().parent / "cutouts"
out.mkdir(exist_ok=True)
session = new_session("isnet-anime")
for code, seed in picks.items():
    img = Image.open(gen / f"{code}_s{seed.rstrip('+')}.png").convert("RGB")
    a = np.asarray(remove(img, session=session, only_mask=True).convert("L")).astype(np.float32)
    # keep every solid region that is not a speck, and drop faint wisps
    lab, n = ndimage.label(a > 110)
    sizes = ndimage.sum(a > 110, lab, range(1, n + 1))
    keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 0.02 * sizes.max()])
    keep = ndimage.binary_dilation(keep, iterations=3)
    a = np.clip((np.where(keep, a, 0) - 40) * 255 / 150, 0, 255)
    if seed.endswith("+"):
        px = np.asarray(img).astype(np.float32)
        backdrop = np.median(px[a == 0], axis=0)
        lab, n = ndimage.label((np.abs(px - backdrop).max(-1) < 14) & (a > 0))
        sizes = ndimage.sum(lab > 0, lab, range(1, n + 1))
        trapped = np.isin(lab, [i + 1 for i, z in enumerate(sizes) if z > 120])
        a[ndimage.binary_dilation(trapped, iterations=2)] = 0
    # pull edge colours inwards so no white fringe shows on a coloured backdrop
    rgb = np.asarray(img)
    idx = ndimage.distance_transform_edt(a < 250, return_distances=False, return_indices=True)
    near = ndimage.binary_dilation(a >= 250, iterations=4) & (a < 250)
    rgb = np.where(near[..., None], rgb[idx[0], idx[1]], rgb)
    Image.fromarray(np.dstack([rgb, a]).astype(np.uint8), "RGBA").save(
        out / f"{code}.webp", quality=92, method=6)
    print("wrote", code, flush=True)
