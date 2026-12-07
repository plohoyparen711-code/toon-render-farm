// Фоновая музыка (тёмный эмбиент по главам) и тихие документальные SFX (12-04).
import React from 'react';
import {Audio, Sequence, interpolate, staticFile, useVideoConfig} from 'remotion';
import timings from './timings.json';
import timingsIt from './timings_it.json';
import type {Lang} from './i18n';

type T = {chapter: number; n: number; start: number; end: number};

const buildBounds = (TT: T[]) => (ch: number): [number, number] => {
  const items = TT.filter((x) => x.chapter === ch);
  const start = ch === 1 ? 0 : items[0].start - 0.1;
  const next = TT.find((x) => x.chapter === ch + 1);
  const end = next ? next.start - 0.1 : TT[TT.length - 1].end + 2.0;
  return [start, end];
};

const CH_MUSIC: Record<number, {file: string; vol: number}> = {
  1: {file: 'amb_dusk', vol: 0.14},
  2: {file: 'amb_dusk', vol: 0.14},
  3: {file: 'amb_tension', vol: 0.14},
  4: {file: 'amb_science', vol: 0.14},
  5: {file: 'amb_tension', vol: 0.15},
  6: {file: 'amb_science', vol: 0.14},
  7: {file: 'amb_tension', vol: 0.15},
  8: {file: 'amb_science', vol: 0.14},
  9: {file: 'amb_echo', vol: 0.15},
};

const SFX_MAP: Record<string, {file: string; vol: number; delay?: number}> = {
  // переходы/атмосфера/действия
  '1.6': {file: 'sfx_tar_bubble', vol: 0.2},
  '1.10': {file: 'sfx_bison_bellow', vol: 0.2},
  '1.12': {file: 'sfx_wind_night', vol: 0.18},
  '1.15': {file: 'sfx_step_heavy', vol: 0.22},
  '1.16': {file: 'sfx_cat_growl', vol: 0.18, delay: 0.4},
  '1.21': {file: 'sfx_cat_growl', vol: 0.18},
  '2.1': {file: 'sfx_tick_ui', vol: 0.15, delay: 0.3},
  '2.5': {file: 'sfx_tick_ui', vol: 0.15, delay: 0.3},
  '3.5': {file: 'sfx_tar_bubble', vol: 0.2},
  '3.6': {file: 'sfx_tar_bubble', vol: 0.2},
  '3.10': {file: 'sfx_bison_bellow', vol: 0.22},
  '3.17': {file: 'sfx_tick_ui', vol: 0.15},
  '3.18': {file: 'sfx_tick_ui', vol: 0.15},
  '3.22': {file: 'sfx_tick_ui', vol: 0.15, delay: 0.5},
  '3.23': {file: 'sfx_tick_ui', vol: 0.15},
  '4.2': {file: 'sfx_tick_ui', vol: 0.15, delay: 0.3},
  '5.1': {file: 'sfx_cat_growl', vol: 0.18},
  '5.15': {file: 'sfx_tick_ui', vol: 0.15, delay: 0.4},
  '5.20': {file: 'sfx_bone_snap', vol: 0.28, delay: 1.1},
  '5.24': {file: 'sfx_step_heavy', vol: 0.22, delay: 0.2},
  '5.33': {file: 'sfx_step_heavy', vol: 0.25, delay: 0.4},
  '6.23': {file: 'sfx_bone_snap', vol: 0.22, delay: 0.8},
  '6.26': {file: 'sfx_cat_growl', vol: 0.2},
  '7.5': {file: 'sfx_bison_bellow', vol: 0.2},
  '7.6': {file: 'sfx_wind_night', vol: 0.18},
  '7.8': {file: 'sfx_step_heavy', vol: 0.24},
  '7.11': {file: 'sfx_tick_ui', vol: 0.16},
  '7.17': {file: 'sfx_step_heavy', vol: 0.24, delay: 0.3},
  '7.20': {file: 'sfx_cat_growl', vol: 0.2},
  '7.21': {file: 'sfx_tick_ui', vol: 0.16},
  '7.27': {file: 'sfx_bison_bellow', vol: 0.2},
  '7.28': {file: 'sfx_tick_ui', vol: 0.16},
  '7.42': {file: 'sfx_bison_bellow', vol: 0.18},
  '7.48': {file: 'sfx_tar_bubble', vol: 0.2},
  '8.7': {file: 'sfx_tick_ui', vol: 0.15},
  '8.13': {file: 'sfx_fire_crackle', vol: 0.2},
  '8.15': {file: 'sfx_fire_crackle', vol: 0.18},
  '9.20': {file: 'sfx_tar_bubble', vol: 0.2},
  '9.24': {file: 'sfx_tick_ui', vol: 0.15},
};

export const IceAudio: React.FC<{lang?: Lang}> = ({lang = 'en'}) => {
  const {fps} = useVideoConfig();
  const fadeF = Math.round(1.5 * fps);
  const TT = (lang === 'it' ? timingsIt : timings) as T[];
  const chBounds = buildBounds(TT);
  const spans = [
    {from: chBounds(1)[0], to: chBounds(2)[1], ...CH_MUSIC[1]},
    ...[3, 4, 5, 6, 7, 8, 9].map((ch) => ({from: chBounds(ch)[0], to: chBounds(ch)[1], ...CH_MUSIC[ch]})),
  ];

  return (
    <>
      {/* Фоновый эмбиент по главам с плавным кроссфейдом */}
      {spans.map((m, i) => {
        const dur = Math.max(1, Math.round((m.to - m.from) * fps));
        return (
          <Sequence key={`mus_${i}`} from={Math.round(m.from * fps)} durationInFrames={dur}>
            <Audio
              src={staticFile(`iceage/audio/${m.file}.wav`)}
              loop
              volume={(fr) =>
                m.vol *
                interpolate(fr, [0, fadeF], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) *
                interpolate(fr, [Math.max(0, dur - fadeF), dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
              }
            />
          </Sequence>
        );
      })}

      {/* Мягкий воздушный переход на старте глав 2–9 */}
      {[2, 3, 4, 5, 6, 7, 8, 9].map((ch) => {
        const [start] = chBounds(ch);
        return (
          <Sequence key={`whoosh_${ch}`} from={Math.round(start * fps)} durationInFrames={Math.round(1.5 * fps)}>
            <Audio src={staticFile('iceage/audio/sfx_whoosh.wav')} volume={0.16} />
          </Sequence>
        );
      })}

      {/* Точечные документальные SFX */}
      {TT.map((e) => {
        const k = `${e.chapter}.${e.n}`;
        const sfx = SFX_MAP[k];
        if (!sfx) return null;
        const at = Math.max(0, e.start + (sfx.delay ?? 0));
        return (
          <Sequence key={`sfx_${k}`} from={Math.round(at * fps)} durationInFrames={Math.round(5.5 * fps)}>
            <Audio src={staticFile(`iceage/audio/${sfx.file}.wav`)} volume={sfx.vol} />
          </Sequence>
        );
      })}
    </>
  );
};
