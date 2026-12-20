"""Prepare an agent-authored episode, then validate and mix its CPU preview."""
import json
import math
import re
import subprocess
import sys
from pathlib import Path

out = Path("out")
kit = Path("vendor/cartoon-shorts-kit")


def write(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf8")


def read(path):
    return json.loads(path.read_text(encoding="utf8"))


def check(ok, message):
    if not ok:
        raise ValueError(message)


def probe(path):
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", path]))


def prepare(request):
    slug, comp, seconds, lines = (request[k] for k in ("episode", "composition", "seconds", "lines"))
    check(re.fullmatch("[a-z0-9][a-z0-9-]{0,62}", slug), "Invalid episode")
    check(re.fullmatch("[A-Za-z][A-Za-z0-9-]{0,63}", comp), "Invalid composition")
    check(type(seconds) is int and 1 <= seconds <= 60, "Expected 1 to 60 seconds")
    check(isinstance(lines, list) and 1 <= len(lines) <= 40, "Expected 1 to 40 captions")
    for line in lines:
        check(isinstance(line, str) and 0 < len(line.strip()) <= 100
              and line.isprintable() and not set(line).intersection('<>{}\\')
              and '-->' not in line, "Use short plain text captions")
    if slug == "pirate-ship":
        check(comp == "PirateShip" and seconds <= 10, "Use PirateShip for up to 10 seconds")
    else:
        check((Path("shorts") / slug / "index.ts").is_file(), "Missing episode index.ts")
    out.mkdir(exist_ok=True)
    write(out / "lines.json", [{"id": f"line{i:02}", "text": s} for i, s in enumerate(lines)])
    return slug, comp, seconds


def render(slug, comp, seconds):
    import shutil
    entry = "examples/pirate_ship/index.ts"
    if slug != "pirate-ship":
        target = kit / "shorts" / slug
        shutil.copytree(Path("shorts") / slug, target)
        entry = f"shorts/{slug}/index.ts"
    subprocess.run(["npx", "--no-install", "remotion", "render", entry, comp,
                    str((out / "picture.mp4").resolve()), f"--frames=0-{30*seconds-1}",
                    "--scale=0.5", "--gl=swangle", "--concurrency=2", "--timeout=120000"],
                   cwd=kit, check=True)


def stamp(t):
    ms = round(t * 1000)
    return f"00:{ms//60000:02}:{ms//1000%60:02},{ms%1000:03}"


def align(seconds):
    rows = read(out / "voice/audio_manifest.json")
    lines = read(out / "lines.json")
    check(len(rows) == len(lines), "Incomplete narration")
    raw = out / "raw.wav"
    length = float(probe(raw)["format"]["duration"])
    speed = max(1, length / (seconds - 0.2))
    check(0 < length and speed <= 1.25, "Shorten narration to avoid excessive speed")
    cursor, cues = 0, []
    for i, (row, line) in enumerate(zip(rows, lines), 1):
        d = float(row["duration_sec"])
        check(math.isfinite(d) and d > 0 and row["text"] == line["text"], "Invalid voice manifest")
        end = cursor + d
        cues.append(f"{i}\n{stamp(cursor/speed)} --> {stamp(end/speed)}\n{line['text']}\n")
        cursor = end + 0.25
    check(abs(end - length) < 0.05, "Manifest and WAV length mismatch")
    (out / "khmer.srt").write_text("\n".join(cues), encoding="utf8")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", f"atempo={speed},apad",
                    "-ar", "48000", "-ac", "1", "-t", str(seconds), out / "narration.wav"], check=True)
    import wave
    from array import array
    with wave.open(str(out / "narration.wav")) as wav:
        samples = array("h", wav.readframes(wav.getnframes()))
        check(len(samples) == 48000 * seconds, "Incorrect audio length")
        check(max(map(abs, samples)) > 64, "Silent narration")


def mix(seconds):
    dest = out / "preview.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", out / "picture.mp4",
                    "-i", out / "narration.wav", "-map", "0:v:0", "-map", "1:a:0",
                    "-vf", "subtitles=out/khmer.srt:force_style='FontName=Noto Sans Khmer,FontSize=18,Outline=2,MarginV=28'",
                    "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac",
                    "-movflags", "+faststart", dest], check=True)
    info = probe(dest)
    v, a = info["streams"]
    check((v["codec_name"], v["width"], v["height"], v["avg_frame_rate"], int(v["nb_frames"]))
          == ("h264", 540, 960, "30/1", 30 * seconds), "Unexpected picture format")
    check(a["codec_name"] == "aac" and a["sample_rate"] == "48000", "Unexpected audio format")
    check(all(abs(float(s["duration"]) - seconds) < 0.1 for s in (v, a)), "Duration mismatch")
    write(out / "media-check.json", info)


if __name__ == "__main__":
    args = prepare(read(Path("render-request.json")))
    if sys.argv[1] == "align":
        align(args[2])
    elif sys.argv[1] == "render":
        render(*args)
        mix(args[2])
    elif sys.argv[1] != "prepare":
        raise SystemExit("Expected prepare, align or render")
