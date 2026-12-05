"""Generate podcast MP3s using the owner's Azure Speech F0 resource.
Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION as environment variables.
Never commit keys. Run from repository root: python scripts/generate_podcast_audio.py
"""
import json
import os
import re
import time
import urllib.request
import urllib.error
from pathlib import Path
from xml.sax.saxutils import escape

VOICE = "nb-NO-FinnNeural"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "podkast-audio"

def main():
    key = os.environ.get("AZURE_SPEECH_KEY", "").strip()
    region = os.environ.get("AZURE_SPEECH_REGION", "").strip().lower()
    if not key or not re.fullmatch(r"[a-z][a-z0-9]{1,30}", region):
        raise SystemExit("Configure AZURE_SPEECH_KEY and AZURE_SPEECH_REGION securely first.")
    raw = (ROOT / "podkast-data.js").read_text(encoding="utf-8")
    match = re.fullmatch(r"\s*window\.TW_PODKAST\s*=\s*([\s\S]+);\s*", raw)
    if not match:
        raise SystemExit("Cannot read episode data.")
    episodes = json.loads(match.group(1))
    chars = sum(len(s) for e in episodes for s in e["segments"])
    if chars > 50000 or len(episodes) > 30:
        raise SystemExit("Unexpected script length; no audio generated.")
    OUT.mkdir(exist_ok=True)
    manifest = {"voice": VOICE, "episodes": {}}
    for e in episodes:
        eid = e["id"]
        if not re.fullmatch(r"[a-z0-9-]+", eid):
            raise SystemExit("Invalid episode ID.")
        path = OUT / (eid + ".mp3")
        # Keep previous output unless explicitly removed by owner.
        if not path.exists() or path.stat().st_size < 1000:
            body = '<speak version="1.0" xml:lang="nb-NO"><voice name="' + VOICE + '"><prosody rate="-5%">' + '<break time="550ms"/>'.join(escape(p) for p in e["segments"]) + '</prosody></voice></speak>'
            req = urllib.request.Request(
                "https://" + region + ".tts.speech.microsoft.com/cognitiveservices/v1",
                data=body.encode("utf-8"),
                headers={"Ocp-Apim-Subscription-Key": key, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3", "User-Agent": "Transportverksted-Podcast"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=90) as res:
                    audio = res.read(16 * 1024 * 1024)
            except urllib.error.HTTPError as exc:
                raise SystemExit("Azure Speech returned HTTP " + str(exc.code) + " for " + eid + ". No automatic retry.") from None
            except (OSError, urllib.error.URLError):
                raise SystemExit("Speech request failed for " + eid + ". Check region and connection.") from None
            if len(audio) < 1000 or not (audio.startswith(b"ID3") or (audio[0] == 255 and audio[1] & 224 == 224)):
                raise SystemExit("Unexpected audio format for " + eid)
            temporary = path.with_suffix(".tmp")
            temporary.write_bytes(audio)
            temporary.replace(path)
            print("Created", eid, len(audio), "bytes", flush=True)
            time.sleep(4)
        manifest["episodes"][eid] = "podkast-audio/" + path.name
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(len(episodes), "episodes ready;", chars, "source characters.")

if __name__ == "__main__":
    main()
