// Реальные видео-вставки (12-04): клипы Pexels и VOA из public/iceage/footage (перегнаны в 30 fps, без звука).
// Источники и лицензии: ice_age/footage/SOURCES.md.
// Клип играет с секунды from исходника (trimBefore) от начала шота; Freeze внутри foreignObject не срабатывал.
import React from 'react';
import {OffthreadVideo, staticFile} from 'remotion';
import {Tag} from './scenes';

const FPS = 30;
// длина клипа в секундах (для зацикливания) и форма кадра
export const CLIPS: Record<string, {dur: number; shape: 'wide' | 'tall' | 'tv'}> = {
  '04_la_skyline': {dur: 25.7, shape: 'wide'}, '05_wilshire': {dur: 5.7, shape: 'wide'}, '06_lion_pride': {dur: 22, shape: 'wide'},
  '07_lions_feeding': {dur: 20, shape: 'wide'}, '08_tiger_walking': {dur: 41, shape: 'wide'}, '09_cougar_forest': {dur: 15, shape: 'wide'},
  '10_jaguar_vertical': {dur: 7.6, shape: 'tall'}, '11_clouded_leopard': {dur: 38.2, shape: 'wide'}, '12_bison_herd': {dur: 60, shape: 'wide'},
  '13_horses_vertical': {dur: 8, shape: 'tall'}, '14_camel_vertical': {dur: 12.7, shape: 'tall'}, '15_fire_aerial': {dur: 15.4, shape: 'wide'},
  '16_fire_forest': {dur: 14.9, shape: 'wide'}, '17_tall_grass': {dur: 11.9, shape: 'wide'}, '18_museum_skeleton': {dur: 6.6, shape: 'wide'},
  '19_lioness_vertical': {dur: 16.3, shape: 'tall'},
  '01_labrea_trove': {dur: 166.7, shape: 'tv'}, '02_mammoth_dig': {dur: 128.2, shape: 'tv'}, '03_climate_clues': {dur: 148.3, shape: 'tv'},
  '20_grizzly_alaska': {dur: 20, shape: 'wide'}, '21_grizzly_yellowstone': {dur: 20, shape: 'wide'},
  '22_alaska_glacier_aerial': {dur: 20, shape: 'wide'}, '23_wolves_snow': {dur: 20, shape: 'wide'},
  '24_aurora_alaska': {dur: 20, shape: 'wide'}, '25_brown_bear_river': {dur: 20, shape: 'wide'},
  '27_limestone_cave': {dur: 17.7, shape: 'wide'}, '28_caribou_tundra': {dur: 12.6, shape: 'wide'},
  '29_snow_blizzard': {dur: 18, shape: 'wide'}, '31_campfire_night': {dur: 18, shape: 'wide'},
};

const LOOK: Record<string, string> = {
  none: 'none',
  dusk: 'sepia(0.35) saturate(1.15) brightness(0.92) contrast(1.05)',
  night: 'brightness(0.6) saturate(0.55) contrast(1.1) sepia(0.15)',
  warm: 'sepia(0.18) saturate(1.1)',
  cold: 'saturate(0.75) brightness(0.95) contrast(1.05)',
};

/**
 * Клип на весь кадр (wide, mode fill) или в рамке поверх размытой копии самого себя (вертикальные и 4:3 из VOA).
 * from — секунда исходника, с которой начинается шот; zoom/ox/oy — кадрирование (например, спрятать решётку зоопарка).
 */
export const Clip: React.FC<{id: string; f: number; from?: number; mode?: 'fill' | 'frame'; zoom?: number; ox?: number; oy?: number; look?: keyof typeof LOOK; tag?: string; t?: number; sub?: string}> = ({id, f, from = 0, mode, zoom = 1, ox = 50, oy = 50, look = 'none', tag, t = 9, sub}) => {
  const c = CLIPS[id];
  const m = mode ?? (c.shape === 'wide' ? 'fill' : 'frame');
  const src = staticFile(`iceage/footage/${id}.mp4`);
  const vid = (style: React.CSSProperties) => <OffthreadVideo src={src} muted trimBefore={Math.round(from * FPS)} style={style} />;
  const filter = LOOK[look];
  // рамка: высота 900 (вертикальные) или 840 (4:3), по центру
  const fw = c.shape === 'tall' ? 506 : c.shape === 'tv' ? 1120 : 1440, fh = c.shape === 'tall' ? 900 : 840;
  return (
    <g>
      <foreignObject x={0} y={0} width={1920} height={1080}>
        <div style={{width: 1920, height: 1080, position: 'relative', overflow: 'hidden', background: '#0e0b09'}}>
          {m === 'fill' ? (
            vid({position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: `${ox}% ${oy}%`, filter})
          ) : (
            <>
              {vid({position: 'absolute', inset: -60, width: 2040, height: 1200, objectFit: 'cover', filter: `blur(28px) brightness(0.38) saturate(0.8)`})}
              <div style={{position: 'absolute', left: (1920 - fw) / 2 - 10, top: (1080 - fh) / 2 - 10, width: fw + 20, height: fh + 20, background: '#efe2c4', borderRadius: 10, boxShadow: '0 18px 50px rgba(0,0,0,0.55)'}} />
              <div style={{position: 'absolute', left: (1920 - fw) / 2, top: (1080 - fh) / 2, width: fw, height: fh, overflow: 'hidden', borderRadius: 4}}>
                {vid({width: fw, height: fh, objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: `${ox}% ${oy}%`, filter})}
              </div>
            </>
          )}
        </div>
      </foreignObject>
      {/* мягкая виньетка, чтобы стоковое видео не выпадало из мультяшного ролика */}
      <defs><radialGradient id={`cv_${id}`} cx="50%" cy="50%" r="70%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.45} /></radialGradient></defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#cv_${id})`} />
      {tag && <Tag x={960} y={m === 'frame' ? 1050 : 990} text={tag} t={t} at={0.3} size={56} />}
      {sub && <Tag x={960} y={m === 'frame' ? 120 : 140} text={sub} t={t} at={0.6} hand size={52} />}
    </g>
  );
};

/** Документальное музейное/полевое фото с плавным Ken Burns, рамкой и подписью */
export const DocPhoto: React.FC<{file: string; t: number; d: number; tag?: string; sub?: string; zoom?: [number, number]}> = ({
  file, t, d, tag, sub, zoom = [1.0, 1.12],
}) => {
  const prog = Math.max(0, Math.min(1, t / Math.max(d, 0.5)));
  const s = zoom[0] + (zoom[1] - zoom[0]) * prog;
  const src = staticFile(`iceage/footage/${file}`);
  return (
    <g>
      <foreignObject x={0} y={0} width={1920} height={1080}>
        <div style={{width: 1920, height: 1080, position: 'relative', overflow: 'hidden', background: '#110e0c'}}>
          <img src={src} style={{position: 'absolute', inset: -50, width: 2020, height: 1180, objectFit: 'cover', filter: 'blur(26px) brightness(0.32)'}} />
          <div style={{position: 'absolute', left: 170, top: 84, width: 1580, height: 912, background: '#efe2c4', borderRadius: 12, boxShadow: '0 22px 60px rgba(0,0,0,0.65)'}} />
          <div style={{position: 'absolute', left: 184, top: 98, width: 1552, height: 884, overflow: 'hidden', borderRadius: 6}}>
            <img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s})`, transformOrigin: '50% 50%'}} />
          </div>
        </div>
      </foreignObject>
      {tag && <Tag x={960} y={1044} text={tag} t={t} at={0.2} size={52} c="#ffe27a" />}
      {sub && <Tag x={960} y={150} text={sub} t={t} at={0.4} hand size={48} />}
    </g>
  );
};
