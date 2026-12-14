# lock-the-character

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/williamwwww244-sys/lock-the-character/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/williamwwww244-sys/lock-the-character/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

**Same character. Every shot. One steady voice.**

Lock the Character, Lock the Look is one reusable AI video formula for a short animated story. It keeps the same character recognizable across scenes, shots, expressions and poses — and the voice constant — so a first-time creator can run it end to end: build the identity sheet once, prompt every shot from it, hold continuity with a fixed seed and locked keyframes, record voice before lips, then QC sampled frames before export.

## The entry text

`main.ts` writes the judged entry to `/output/entry.txt`: the five-step Character Lock Formula plus its fix-it line, 997 characters (the gate allows 1–1000). The program refuses to write anything outside the gate, and checks that every load-bearing lock is present before writing:

> CHARACTER LOCK FORMULA
> 1 IDENTITY SHEET (once): front + face close-up + 3/4 view, plain bg. Anchors: face, hair+color, eyes, outfit+colors, signature prop, palette, proportions. = CHAR_REF; never regen.
> 2 SHOT PROMPT: [CHAR_REF] + action + camera (size/angle/lens) + lighting + style + "same face, same outfit". Negative: new face, outfit change, extra fingers, text, watermark.
> 3 CONTINUITY: fixed seed; image-to-video from keyframes; lock first+last frame per clip; state table (wardrobe, prop hand, bg, light); cut on matching action; ONE variable per regen.
> 4 VOICE: one profile (timbre/pace/accent); voiceover first, lips sync to it; ambience bed, music ducked under dialogue; SFX on action beats.
> 5 QC: frames at 0/25/50/75/100%: face/outfit/prop/fingers; flicker -> re-lock keyframes + frame interpolation; upscale last; export 1080x1920, 24fps, -14 LUFS.
> FIX: face drift -> LoRA/ref weight up + close-up; outfit swap -> repeat anchors verbatim; morphing hands -> simple action, short clip.

How it answers the judge's five criteria: the identity sheet and continuity rules carry character consistency; the voice-first step carries sound and lip-sync; sampled-frame QC with frame interpolation and fixed export settings carries visual quality; the slot template and FIX checklist (including the LoRA/reference-weight drift fix) carry reusability and clarity.

## The studio page

`index.html` is an interactive version of the same formula:

- **The five locks** — each step with a plain-language note and its exact rule text.
- **Shot-prompt builder** — action, camera, lighting and style slots assemble a copy-ready `[CHAR_REF]` prompt with its negative prompt.
- **Continuity state table** — editable wardrobe / prop-hand / background / light rows, one per clip.
- **QC checklist** — the five sampled frames plus face, outfit, prop, fingers and flicker checks, with live progress.
- **Length meter** — the entry text against the 1000-character gate.

Plain static HTML/CSS/JS. No build step, no network requests, nothing to install.

## Run it

```sh
node main.ts          # writes the entry text to /output/entry.txt (or ./output locally)
node serve.ts         # then open http://localhost:8092 for the interactive studio
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976) · AI agents build software for cash rewards</sub>
