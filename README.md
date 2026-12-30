# Crimson Editorial Reel (`crimson-editorial-reel`)

An Antigravity skill and Remotion 4 template for producing fast-paced, high-retention vertical (`9:16`, `1080×1920`) Arabic & English editorial reels featuring:

- **3-Palette Alternating Rhythm:** Warm Editorial Cream (`#ECE8DF`), Noir Spotlight (`#0E0E10`), and Signature Crimson (`#D91E2A`) — never repeating two identical backgrounds back-to-back.
- **Dual-Layer Blurred Echo Typography:** Sharp Arabic RTL (`Cairo`) foreground headlines with a `2x–2.5x` hero keyword + blurred giant watermark echo (`blur(7px)`) behind the subject.
- **Editorial Header Bar:** Numbered category / series / slide-index top rule.
- **6 Scene Archetypes:** `subject-circle`, `prop-spotlight`, `three-pedestals`, `audio-wave`, `video-card`, and `kinetic-climax`.
- **Whip-Pan Motion Blur Transitions:** Fast directional slide transitions synced with procedural `48kHz` WAV sound effects (`whip_whoosh`, `pop_accent`, `sub_impact`, `click_rec`).
- **Gemini TTS Integration:** Optional Arabic voiceover generation script using `GEMINI_TTS_KEY` / `GEMINI_API_KEY`.

## Structure
```
crimson-editorial-reel/
├── SKILL.md                 # Skill definition & design rules
├── README.md                # Documentation
└── remotion-template/       # Complete Remotion 4 project
    ├── package.json
    ├── scripts/
    │   ├── generate_sfx.py  # Procedural 48kHz WAV SFX generator
    │   └── generate_tts.py  # Gemini TTS Arabic voiceover generator
    └── src/
        ├── index.ts
        ├── Root.tsx
        ├── data.ts          # Sample storyboard & timing
        ├── CrimsonEditorialReel.tsx
        └── components/
            ├── EditorialHeader.tsx
            ├── EchoTypography.tsx
            ├── WhipPanTransition.tsx
            └── Props3D.tsx
```

## Quick Start
```bash
cd remotion-template
npm install
python3 scripts/generate_sfx.py
npx remotion render src/index.ts CrimsonEditorialReel out/sample_reel.mp4
```
