"""Pack the assets a farm render needs into tar files (each under ~1.8 GB, the GitHub release limit is 2 GB) and upload
them to the release 'assets'. Move frames are converted: background PNG -> JPEG q90, foreground PNG -> WebP q88 with alpha.

  python tools/pack_assets.py [--only base,footage,moves] [--no-upload]
"""
import argparse, io, os, subprocess, sys, tarfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parents[1]
PUB = HERE.parent / 'econ_channel' / 'video' / 'public'
OUT = HERE / '_tar'
LIMIT = int(os.environ.get('PART_MB', '1800')) * 1024 * 1024   # PART_MB=150: мелкие куски, грузятся параллельно
GH = r'C:\Program Files\GitHub CLI\gh.exe'
REPO = 'plohoyparen711-code/toon-render-farm'
EP = os.environ.get('EP', 'ep2')   # ep1: ходы из blender/out/ep1/moves (--src)
SRC = HERE.parent / 'econ_channel' / 'video' / 'src' / 'iceage'
EP3_CLIPS = ['ai_03_mammoths', 'ai_07_hunters_fire', 'ai_lioness_po']


def files_base():
    yield from (p for p in (PUB / 'fonts').rglob('*') if p.is_file())
    if EP == 'ep2': yield PUB / 'iceage' / 'narration_ep2_it.wav'
    for d in ('audio', 'art', 'footage', 'poses', 'ref'):
        yield from (p for p in (PUB / 'iceage' / d).rglob('*') if p.is_file())
    for c in EP3_CLIPS:
        yield PUB / 'iceage' / 'ep3' / 'footage' / f'{c}.mp4'


def files_footage():
    yield from (p for p in (PUB / 'iceage' / 'ep2').rglob('*') if p.is_file() and 'moves' not in p.relative_to(PUB / 'iceage' / 'ep2').parts[:1])


def files_ep1():
    """эп.1: озвучка IT + своя съёмка/фото Commons (ходы идут отдельными moves_ep1_*.tar)"""
    yield PUB / 'iceage' / 'narration_it.wav'
    for d in ('footage', 'photos'):
        yield from (p for p in (PUB / 'iceage' / 'ep1' / d).rglob('*') if p.is_file())


EP4_AUDIO = ['ep1_music_mystery', 'ep1_music_earth', 'ep1_music_presence', 'ep1_music_himalaya', 'ep1_music_desolation', 'sfx_bone_snap', 'sfx_fire_crackle', 'sfx_step_heavy']


def files_ep4a():
    """эп.4, часть без Blender: озвучка, музыка/звуки, рельеф карты, фото, съёмка Commons/ИИ, арт (кроме стоп-кадров st_*)"""
    yield PUB / 'iceage' / 'narration_ep4_it.wav'
    for a in EP4_AUDIO: yield PUB / 'iceage' / 'audio' / f'{a}.wav'
    yield from (p for p in (PUB / 'iceage' / 'relief').rglob('*') if p.is_file())
    yield from (p for p in (PUB / 'iceage' / 'ep4' / 'photos').rglob('*') if p.is_file())
    yield from (p for p in (PUB / 'iceage' / 'ep4' / 'footage').rglob('*') if p.is_file() and not p.name.startswith('r_'))
    yield from (p for p in (PUB / 'iceage' / 'ep4' / 'art').rglob('*') if p.is_file() and not p.name.startswith('st_'))


def files_ep4b():
    """эп.4, Blender: 3D-сцены r_*.mp4 и стоп-кадры st_*.jpg (1440p)"""
    yield from (p for p in (PUB / 'iceage' / 'ep4' / 'footage').glob('r_*.mp4'))
    yield from (p for p in (PUB / 'iceage' / 'ep4' / 'art').glob('st_*.jpg'))


def files_ep6():
    """эп.6: озвучка, своя съёмка/ИИ-клипы и фото (3D-клипы bl/ отдельно — ep6bl)"""
    yield PUB / 'iceage' / 'narration_ep6_it.wav'
    for d in ('footage', 'photos'):
        yield from (p for p in (PUB / 'iceage' / 'ep6' / d).rglob('*') if p.is_file())
    for c in ('grizzly_cubs_grass', 'grizzly_lake'):   # съёмка эп.2, используется в эп.6 (DOC2)
        yield PUB / 'iceage' / 'ep2' / 'footage' / f'{c}.mp4'


def files_ep6bl():   # BL=a,b — только эти шоты, BLSKIP=a,b — все, кроме этих
    only = [x for x in os.environ.get('BL', '').split(',') if x]; skip = os.environ.get('BLSKIP', '').split(',')
    yield from (p for p in (PUB / 'iceage' / 'ep6' / 'bl').glob('*.mp4') if (p.stem in only if only else p.stem not in skip))


def files_ep5():
    """эп.5: озвучка, музыка Scott Buckley, вся папка ep5 (3D-клипы 1440, съёмка, фото), шрифты latin-ext"""
    yield PUB / 'iceage' / 'narration_ep5_it.wav'
    yield from (p for p in (PUB / 'iceage' / 'music_sb').rglob('*') if p.is_file())
    yield from (p for p in (PUB / 'iceage' / 'ep5').rglob('*') if p.is_file())
    yield from (PUB / 'fonts').glob('*latin-ext*')


def files_pl():
    """польские версии: озвучка PL (тайминги и строки идут с кодом)"""
    yield from (p for p in (PUB / 'iceage' / 'pl').rglob('*') if p.is_file())


def convert(p: Path):
    """returns (arcname, bytes) for one move frame"""
    rel = p.relative_to(PUB).as_posix()
    im = Image.open(p)
    buf = io.BytesIO()
    if p.parent.name == 'bg':
        im.convert('RGB').save(buf, 'JPEG', quality=90, subsampling=0); rel = rel[:-4] + '.jpg'
    else:
        im.convert('RGBA').save(buf, 'WEBP', quality=88, method=4); rel = rel[:-4] + '.webp'
    return rel, buf.getvalue()


class Packer:
    def __init__(self, stem):
        self.stem, self.n, self.size, self.tar, self.names = stem, 0, 0, None, []

    def _open(self):
        self.n += 1; name = OUT / f'{self.stem}_{self.n}.tar'; self.names.append(name)
        self.tar = tarfile.open(name, 'w'); self.size = 0

    def add_bytes(self, arc, data):
        if self.tar is None or self.size + len(data) > LIMIT:
            if self.tar: self.tar.close()
            self._open()
        ti = tarfile.TarInfo(arc); ti.size = len(data); self.tar.addfile(ti, io.BytesIO(data)); self.size += len(data) + 1024

    def add_file(self, p: Path):
        self.add_bytes(p.relative_to(PUB).as_posix(), p.read_bytes())

    def close(self):
        if self.tar: self.tar.close()
        return self.names


def pack_move(name, src_root=None):
    """one Blender move -> bg.mp4 (h264) + fg.webm (vp9 with alpha) + cams.json -> _tar/moves_<name>.tar"""
    src = (Path(src_root) / name) if src_root else PUB / 'iceage' / EP / 'moves' / name; tmp = OUT / 'mv' / name; tmp.mkdir(parents=True, exist_ok=True)
    crf = os.environ.get('MOVE_CRF', '14')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(src / 'bg' / '%04d.png'), '-c:v', 'libx264', '-crf', crf,
                    '-pix_fmt', 'yuv420p', '-g', '15', str(tmp / 'bg.mp4')], check=True)
    if (src / 'fg' / '0000.png').exists():
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', str(src / 'fg' / '%04d.png'), '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p',
                        '-crf', str(int(crf) + 10), '-b:v', '0', '-g', '15', '-row-mt', '1', str(tmp / 'fg.webm')], check=True)
    if src_root and (src / 'cams.json').exists():   # локальная копия видео для превью + камера для Remotion
        import shutil
        loc = PUB / 'iceage' / EP / 'moves' / name; loc.mkdir(parents=True, exist_ok=True)
        for p in tmp.iterdir(): shutil.copy2(p, loc / p.name)
        (loc / 'QUICK').unlink(missing_ok=True)   # временный ход для раскладки заменён настоящим
        (SRC / f'{EP}cams').mkdir(exist_ok=True); shutil.copy2(src / 'cams.json', SRC / f'{EP}cams' / f'{name}_move.json')
    name_t = OUT / (f'moves_{name}.tar' if EP == 'ep2' else f'moves_{EP}_{name}.tar')
    with tarfile.open(name_t, 'w') as tf:
        for p in tmp.iterdir(): tf.add(p, f'iceage/{EP}/moves/{name}/{p.name}')
    return name_t


def _up(m):
    for k in range(3):
        if subprocess.run([GH, 'release', 'upload', 'assets', str(m), '--clobber', '--repo', REPO]).returncode == 0:
            print('uploaded', m.name, flush=True); return
    raise SystemExit(f'upload failed {m.name}')


def upload(paths):
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(int(os.environ.get('UP_THREADS', '1'))) as ex:
        list(ex.map(_up, paths))


def watch(log, total, src_root=None):
    """upload each move as soon as the Blender batch log says it is done; stops after ALLDONE"""
    import time
    done = set()
    while True:
        txt = Path(log).read_text(encoding='utf-8', errors='ignore')
        new = [ln.split()[2] for ln in txt.splitlines() if ' done ' in ln and ln.split()[2] not in done]
        for n in new:
            time.sleep(20)   # the batch copies frames right after 'done'
            upload([pack_move(n, src_root)]); done.add(n)
            if src_root:   # 1440: кадры большие, после загрузки удаляем
                import shutil; shutil.rmtree(Path(src_root) / n, ignore_errors=True); print('moves uploaded', len(done), flush=True)
        if 'ALLDONE' in txt and not new: break
        time.sleep(30)
    print('WATCH DONE', len(done))


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--only', default='base,footage'); ap.add_argument('--no-upload', action='store_true')
    ap.add_argument('--moves', default=''); ap.add_argument('--watch', default=''); ap.add_argument('--src', default='')
    a = ap.parse_args(); OUT.mkdir(exist_ok=True)
    if a.watch: return watch(a.watch, 0, a.src or None)
    if a.moves:
        made = [pack_move(n) for n in a.moves.split(',')]
        if not a.no_upload: upload(made)
        return
    parts = a.only.split(','); made = []
    for part in parts:
        for old in OUT.glob(f'{part}_*.tar'): old.unlink()
        pk = Packer(part)
        for p in {'base': files_base, 'ep1': files_ep1, 'ep4a': files_ep4a, 'ep4b': files_ep4b, 'ep5': files_ep5, 'ep6': files_ep6, 'ep6bl': files_ep6bl, 'ep6blz': files_ep6bl, 'pl': files_pl}.get(part, files_footage)(): pk.add_file(p)
        names = pk.close(); made += names
        print(part, [f'{n.name} {n.stat().st_size // 2**20} MB' for n in names], flush=True)
    if not a.no_upload: upload(made)
    print('UPLOADED')


if __name__ == '__main__':
    main()