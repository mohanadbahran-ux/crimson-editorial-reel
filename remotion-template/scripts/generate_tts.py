#!/usr/bin/env python3
"""Generate Arabic voiceover audio clips using Gemini TTS API ($GEMINI_TTS_KEY)."""
import base64
import json
import os
import subprocess
import sys
import urllib.request
import urllib.error

API_KEY = os.environ.get("GEMINI_TTS_KEY") or os.environ.get("GEMINI_API_KEY")
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
os.makedirs(OUT_DIR, exist_ok=True)

MODEL = "gemini-2.5-flash-preview-tts"
ENDPOINT = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"

SCENES_SCRIPT = [
    ("scene_01", "ليش بعض الفيديوهات بتشدّك من أوّل ثانية؟"),
    ("scene_02", "ممكن يكون عندك أقوى فكرة،"),
    ("scene_03", "وتكتب أفضل نص بالعالم،"),
    ("scene_04", "ومع هيك المشاهد بسكّر الفيديو بعد ثانيتين!"),
    ("scene_05", "ليش؟"),
    ("scene_06", "لأن الفكرة لحالها مش كافية."),
    ("scene_07", "في ثلاث عناصر بتخلي أي فيديو يستحق المشاهدة:"),
    ("scene_08", "أوّلهم الهوك،"),
    ("scene_09", "ثانيهم السرد البصري،"),
    ("scene_10", "وثالثهم هندسة الصوت."),
    ("scene_11", "بالنهاية، المحتوى الناجح مش اللي بتشوفه،"),
    ("scene_12", "هو اللي بتتفاعل معه، وبتتذكّره."),
]


def synthesize_tts(scene_id: str, text: str) -> str | None:
    if not API_KEY:
        print("GEMINI_TTS_KEY not set; skipping TTS.", file=sys.stderr)
        return None

    payload = {
        "contents": [
            {
                "parts": [
                    {
                        "text": f"اقرأ الجملة التالية بصوت صانع محتوى عربي واثق، سريع الإيقاع، واضح ونبرة حماسية طبيعية:\n{text}"
                    }
                ]
            }
        ],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": "Charon"
                    }
                }
            },
        },
    }

    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "X-Goog-API-Key": API_KEY,
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        print(f"[{scene_id}] HTTP Error {e.code}: {e.read().decode('utf-8', errors='ignore')}", file=sys.stderr)
        return None

    try:
        part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
        audio_bytes = base64.b64decode(part["data"])
        mime = part.get("mimeType", "audio/L16;rate=24000")
    except (KeyError, IndexError) as e:
        print(f"[{scene_id}] Unexpected response structure: {e}", file=sys.stderr)
        return None

    raw_path = os.path.join(OUT_DIR, f"{scene_id}_raw.pcm")
    wav_path = os.path.join(OUT_DIR, f"{scene_id}.wav")

    with open(raw_path, "wb") as f:
        f.write(audio_bytes)

    # Convert PCM L16 24kHz mono to normalized 48kHz WAV and trim leading/trailing silence
    if "L16" in mime or "pcm" in mime.lower():
        cmd = [
            "ffmpeg", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw_path,
            "-af", "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-45dB,loudnorm=I=-16:TP=-1.5:LRA=11",
            "-ar", "48000", wav_path,
        ]
    else:
        ext = "wav" if "wav" in mime else "mp3"
        tmp_path = os.path.join(OUT_DIR, f"{scene_id}_raw.{ext}")
        os.rename(raw_path, tmp_path)
        raw_path = tmp_path
        cmd = [
            "ffmpeg", "-y", "-i", raw_path,
            "-af", "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-45dB,loudnorm=I=-16:TP=-1.5:LRA=11",
            "-ar", "48000", wav_path,
        ]

    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if os.path.exists(raw_path):
        os.remove(raw_path)

    dur_out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", wav_path],
        text=True,
    ).strip()
    print(f"[{scene_id}] {wav_path} -> {float(dur_out):.2f}s")
    return dur_out


if __name__ == "__main__":
    durations = {}
    for sid, txt in SCENES_SCRIPT:
        dur = synthesize_tts(sid, txt)
        if dur:
            durations[sid] = float(dur)
    with open(os.path.join(OUT_DIR, "durations.json"), "w", encoding="utf-8") as f:
        json.dump(durations, f, indent=2)
    print("Done! Saved durations.json")
