"""Draw character portraits with Animagine XL 4.0 (same recipe as the taotao-chan skill).

usage: generate.py OUT_DIR [--only NSGI MCVT] [--seeds 11 22] [--steps 24]
-> OUT_DIR/<CODE>_s<seed>.png (832x1216, plain background). Existing files are skipped.

The prompts never ask for cards or chips: diffusion models draw those wrong, so compose.mjs
adds them as vectors. Text encoders are freed before the UNet loads, to fit a 16 GB Mac.
"""
import argparse
import gc
import json
import time
from pathlib import Path

import torch
from PIL import Image
from diffusers import AutoencoderKL, StableDiffusionXLPipeline

MODEL = "cagliostrolab/animagine-xl-4.0"
HERE = Path(__file__).resolve().parent

ap = argparse.ArgumentParser()
ap.add_argument("out", type=Path)
ap.add_argument("--only", nargs="+")
ap.add_argument("--seeds", nargs="+", type=int, help="default: the seed picked for each character")
ap.add_argument("--steps", type=int, default=24)
args = ap.parse_args()

spec = json.loads((HERE / "characters.json").read_text())
args.out.mkdir(parents=True, exist_ok=True)
jobs = [(c, s) for c in (args.only or spec["characters"])
        for s in (args.seeds or [spec["characters"][c]["seed"]])
        if not (args.out / f"{c}_s{s}.png").exists()]
codes = list(dict.fromkeys(c for c, _ in jobs))
dev = "mps" if torch.backends.mps.is_available() else "cuda"

enc = StableDiffusionXLPipeline.from_pretrained(
    MODEL, unet=None, vae=None, torch_dtype=torch.float16, use_safetensors=True).to(dev)
embeds = {}
for c in codes:
    ch = spec["characters"][c]
    # CLIP reads 77 tokens at a time, so the character and the style are encoded as two
    # chunks and joined: a long description can't push the style tags off the end.
    chunks = [(", ".join([ch["who"], spec["framing"], ch["look"]]), spec["negative"]["quality"]),
              (spec["style"], spec["negative"]["content"])]
    parts = []
    for texts in chunks:
        for text in texts:
            n = len(enc.tokenizer(text).input_ids)
            if n > 77:
                print(f"WARNING {c}: {n} tokens in one chunk, the tail past 77 is ignored", flush=True)
        with torch.no_grad():
            parts.append(enc.encode_prompt(texts[0], negative_prompt=texts[1], device=dev))
    (p1, n1, pooled, neg_pooled), (p2, n2, _, _) = parts
    embeds[c] = [e.cpu() for e in (torch.cat([p1, p2], 1), torch.cat([n1, n2], 1), pooled, neg_pooled)]
del enc
gc.collect()
torch.mps.empty_cache()

def drop_guidance_halfway(pipe, step, timestep, kw):
    """Composition is settled by then, so skip the negative pass: 25% less work per image."""
    if step == int(pipe.num_timesteps * 0.5):
        pipe._guidance_scale = 0.0
        for k in ("prompt_embeds", "add_text_embeds", "add_time_ids"):
            kw[k] = kw[k].chunk(2)[-1]
    return kw


# Denoise everything first and keep only the latents; the VAE loads after the UNet is gone.
if jobs:
    pipe = StableDiffusionXLPipeline.from_pretrained(
        MODEL, vae=None, text_encoder=None, text_encoder_2=None, tokenizer=None, tokenizer_2=None,
        torch_dtype=torch.float16, use_safetensors=True)
    pipe.unet.to(dev)
    pipe.set_progress_bar_config(disable=True)
    for c, s in jobs:
        latent = args.out / f"{c}_s{s}.pt"
        if latent.exists():
            continue
        t = time.time()
        pe, ne, pp, npp = (e.to(dev) for e in embeds[c])
        lat = pipe(prompt_embeds=pe, negative_prompt_embeds=ne, pooled_prompt_embeds=pp,
                   negative_pooled_prompt_embeds=npp, width=832, height=1216, guidance_scale=5.0,
                   num_inference_steps=args.steps, generator=torch.Generator("cpu").manual_seed(s),
                   output_type="latent", callback_on_step_end=drop_guidance_halfway,
                   callback_on_step_end_tensor_inputs=["prompt_embeds", "add_text_embeds", "add_time_ids"]).images
        torch.save(lat.float().cpu(), latent)
        print(f"denoised {c} seed {s} in {time.time() - t:.0f}s", flush=True)
    del pipe
    gc.collect()
    torch.mps.empty_cache()

vae = AutoencoderKL.from_pretrained(MODEL, subfolder="vae", torch_dtype=torch.float32).to(dev)
for c, s in jobs:
    latent = args.out / f"{c}_s{s}.pt"
    with torch.no_grad():
        img = vae.decode(torch.load(latent).to(dev) / vae.config.scaling_factor).sample
    px = ((img[0].permute(1, 2, 0) / 2 + 0.5).clamp(0, 1) * 255).round().byte().cpu().numpy()
    Image.fromarray(px).save(args.out / f"{c}_s{s}.png")
    latent.unlink()
    torch.mps.empty_cache()
    print(f"saved {c} seed {s}", flush=True)
