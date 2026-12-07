"""Download the parts of a farm render, join them and mix the sound to -14 LUFS / TP -1.

  python tools/finish.py out-ep2-preview <output.mp4> [local_audio.wav]
"""
import json, re, subprocess, sys
from pathlib import Path

GH = r'C:\Program Files\GitHub CLI\gh.exe'
tag, out = sys.argv[1], Path(sys.argv[2]).resolve()
work = Path(__file__).resolve().parents[1] / '_parts' / tag
work.mkdir(parents=True, exist_ok=True)
import os
SKIP_DL = os.environ.get('SKIP_DL') == '1'          # куски уже скачаны
ONLY_DL = os.environ.get('ONLY_DL') == '1'          # только скачать
if not SKIP_DL:
    for old in work.glob('*'): old.unlink()
# 12-07: gh release download через VPN ~10 МБ/мин, curl по публичным ссылкам в 4 потока ~40 МБ/мин
from concurrent.futures import ThreadPoolExecutor
assets = [] if SKIP_DL else json.loads(subprocess.run([GH, 'release', 'view', tag, '--json', 'assets'], capture_output=True, text=True, check=True).stdout)['assets']
def _get(a):
    subprocess.run(['curl', '-sSL', '--retry', '5', '-o', str(work / a['name']), a['url']], check=True)
    print('got', a['name'], flush=True)
if not SKIP_DL:
    with ThreadPoolExecutor(4) as ex:
        list(ex.map(_get, sorted(assets, key=lambda a: -a['size'])))
if ONLY_DL: sys.exit(0)
parts = sorted(work.glob('part_*.mp4'))
print(len(parts), 'parts')
(work / 'list.txt').write_text(''.join(f"file '{p.name}'\n" for p in parts), encoding='utf-8')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', 'video.mp4'], cwd=work, check=True)
AUD = 'audio.flac' if (work / 'audio.flac').exists() else 'audio.wav'
if len(sys.argv) > 3: AUD = str(Path(sys.argv[3]).resolve())     # звук, отрендеренный локально
# loudness: pass 1 measures, pass 2 applies linear normalisation
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', AUD, '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'],
                   cwd=work, capture_output=True, text=True, encoding='utf-8', errors='replace')
m = json.loads(r.stderr[r.stderr.rfind('{'):r.stderr.rfind('}') + 1])
af = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'video.mp4', '-i', AUD, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-af', af, '-ar', '48000', '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', 'final.mp4'], cwd=work, check=True)
out.parent.mkdir(parents=True, exist_ok=True)
(work / 'final.mp4').replace(out)
print('DONE', out, out.stat().st_size // 2**20, 'MB')
