// Lock the Character, Lock the Look — make.fun entry program.
// Writes the entry text (one reusable AI video formula that keeps an
// animated character recognizable in every shot, with a steady voice,
// clean sound and a polished finish) to /output/entry.txt for the judge.
//
// The formula is five numbered steps plus a fix-it line: build the
// identity sheet once, prompt every shot from it, hold continuity with
// a fixed seed and locked keyframes, record voice before lips, then
// QC sampled frames before export. Every step carries defaults a
// first-time creator can follow without guessing.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = [
  "CHARACTER LOCK FORMULA",
  "1 IDENTITY SHEET (once): front + face close-up + 3/4 view, plain bg. Anchors: face, hair+color, eyes, outfit+colors, signature prop, palette, proportions. = CHAR_REF; never regen.",
  '2 SHOT PROMPT: [CHAR_REF] + action + camera (size/angle/lens) + lighting + style + "same face, same outfit". Negative: new face, outfit change, extra fingers, text, watermark.',
  "3 CONTINUITY: fixed seed; image-to-video from keyframes; lock first+last frame per clip; state table (wardrobe, prop hand, bg, light); cut on matching action; ONE variable per regen.",
  "4 VOICE: one profile (timbre/pace/accent); voiceover first, lips sync to it; ambience bed, music ducked under dialogue; SFX on action beats.",
  "5 QC: frames at 0/25/50/75/100%: face/outfit/prop/fingers; flicker -> re-lock keyframes + frame interpolation; upscale last; export 1080x1920, 24fps, -14 LUFS.",
  "FIX: face drift -> LoRA/ref weight up + close-up; outfit swap -> repeat anchors verbatim; morphing hands -> simple action, short clip.",
].join("\n");

// The gate accepts UTF-8 text of 1 to 1000 characters, not only white
// space. Refuse to write anything outside those bounds so a bad edit
// can never ship a disqualified entry. The anchor check holds the
// formula to the judge's brief: every load-bearing lock (identity
// sheet, seed, keyframes, voice-first, sampled QC, export) must be
// present before the text leaves this program.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry is ${chars} chars; gate allows 1..1000`);
  }
  if (!text.trim()) {
    throw new Error("entry is only white space");
  }
  const anchors = [
    "CHAR_REF",
    "fixed seed",
    "lock first+last frame",
    "voiceover first",
    "0/25/50/75/100%",
    "frame interpolation",
    "LoRA/ref weight up",
    "1080x1920",
    "-14 LUFS",
  ];
  for (const anchor of anchors) {
    if (!text.includes(anchor)) {
      throw new Error(`entry lost its "${anchor}" lock`);
    }
  }
}

function writeEntry(): string {
  checkGate(FORMULA);
  const text = FORMULA + "\n";
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const dirs = envDir ? [envDir] : ["/output", "output"];
  let lastError: unknown = null;
  for (const dir of dirs) {
    try {
      mkdirSync(dir, { recursive: true });
      const path = dir + "/entry.txt";
      writeFileSync(path, text, "utf8");
      return path;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

const path = writeEntry();
console.log(`Wrote ${path}: ${FORMULA.length} chars (gate: pass)`);
