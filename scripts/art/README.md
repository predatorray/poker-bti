# Character artwork

Three steps turn a prompt into a card:

1. `generate.py` draws the character alone on a plain background with
   [Animagine XL 4.0](https://huggingface.co/cagliostrolab/animagine-xl-4.0).
   Prompts are in `characters.json`.
2. `cutout.py` removes the background and writes `cutouts/<CODE>.webp`.
3. `compose.mjs` adds the backdrop, table, chips and hole cards, which are vectors
   defined in `scenes.json`, `motifs.mjs` and `props.mjs`.

The split exists because image models get poker props wrong: ask for "chips" and you
get potato chips, ask for "cards" and you get a fan of five aces. So the prompts never
mention either, and `compose.mjs` refuses a hand that isn't two distinct cards.

## Change a hand, chips or backdrop

Edit `scenes.json`, then run step 3. It needs only Node and Playwright's Chromium
(`npm run e2e:install`) and takes a few seconds.

```bash
node scripts/art/compose.mjs          # all 16
node scripts/art/compose.mjs MSVI     # one
```

Cards are rank plus suit (`As`, `Th`, `8c`), or `back` for face down. In `stacks`, each
letter of `chips` is one chip, bottom to top: `w`hite, `r`ed, `b`lue, `g`reen, blac`k`,
`p`urple, `y`ellow.

## Redraw a character

Needs Python 3.12 with `torch diffusers transformers accelerate safetensors rembg[cpu]
scipy pillow numpy`, a GPU (Apple silicon works) and about 7 GB for the model. On a
16 GB Mac expect two to four minutes per image, and run one job at a time.

```bash
python scripts/art/generate.py /tmp/art --only MSVI --seeds 11 12 13
# look at the results, pick a seed, and record it in characters.json
python scripts/art/cutout.py /tmp/art MSVI=12
node scripts/art/compose.mjs MSVI
```

The character tags and the style tags are encoded separately, 77 tokens each. The script
warns if either one runs over.

Without `--seeds` you get each character's recorded seed. Expect the same design but not
the same pixels on another machine, and keep the files in `cutouts/` as the originals.
(NSVI was drawn before the prompts were split in two, so its seed gives a new drawing.)
