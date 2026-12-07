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
LIMIT = 1800 * 1024 * 1024
GH = r'C:\Program Files\GitHub CLI\gh.exe'
EP3_CLIPS = ['ai_03_mammoths', 'ai_07_hunters_fire', 'ai_lioness_po']


def files_base():
    yield from (p for p in (PUB / 'fonts').rglob('*') if p.is_file())
    yield PUB / 'iceage' / 'narration_ep2_it.wav'
    for d in ('audio', 'art', 'footage', 'poses', 'ref'):
        yield from (p for p in (PUB / 'iceage' / d).rglob('*') if p.is_file())
    for c in EP3_CLIPS:
        yield PUB / 'iceage' / 'ep3' / 'footage' / f'{c}.mp4'


def files_footage():
    yield from (p for p in (PUB / 'iceage' / 'ep2').rglob('*') if p.is_file() and 'moves' not in p.relative_to(PUB / 'iceage' / 'ep2').parts[:1])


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


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--only', default='base,footage,moves'); ap.add_argument('--no-upload', action='store_true')
    a = ap.parse_args(); parts = a.only.split(','); OUT.mkdir(exist_ok=True)
    made = []
    for part in parts:
        for old in OUT.glob(f'{part}_*.tar'): old.unlink()
        pk = Packer(part)
        if part == 'base':
            for p in files_base(): pk.add_file(p)
        elif part == 'footage':
            for p in files_footage(): pk.add_file(p)
        elif part == 'moves':
            frames = sorted((PUB / 'iceage' / 'ep2' / 'moves').rglob('*.png'))
            with ProcessPoolExecutor(max_workers=os.cpu_count()) as ex:
                for arc, data in ex.map(convert, frames, chunksize=16): pk.add_bytes(arc, data)
            for cj in (PUB / 'iceage' / 'ep2' / 'moves').rglob('*.json'): pk.add_file(cj)
        names = pk.close(); made += names
        print(part, [f'{n.name} {n.stat().st_size // 2**20} MB' for n in names], flush=True)
    if a.no_upload: return
    subprocess.run([GH, 'release', 'view', 'assets'], capture_output=True).returncode == 0 or \
        subprocess.run([GH, 'release', 'create', 'assets', '--title', 'assets', '--notes', 'render inputs'], check=True)
    # remove stale parts of the re-packed groups, then upload
    have = subprocess.run([GH, 'release', 'view', 'assets', '--json', 'assets', '-q', '.assets[].name'], capture_output=True, text=True).stdout.split()
    for h in have:
        if any(h.startswith(f'{p}_') for p in parts) and h not in [m.name for m in made]:
            subprocess.run([GH, 'release', 'delete-asset', 'assets', h, '-y'], check=True)
    for m in made:
        print('upload', m.name, flush=True)
        subprocess.run([GH, 'release', 'upload', 'assets', str(m), '--clobber'], check=True)
    print('UPLOADED')


if __name__ == '__main__':
    main()
