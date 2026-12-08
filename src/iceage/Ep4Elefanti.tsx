// Ice Age Encounters — эпизод 4: elefanti d'Italia (Palaeoloxodon antiquus, P. falconeri, mammut), IT, 12-08. 3D-кадры Blender (слоны в сцене)
// + ИИ-клипы автора, картинки I1–I4, фото Commons, карты и инфографика кодом. Без «вжухов» на склейках, без гула.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timings from './timings_ep4_it.json';
import {EP4_SHOTS} from './ep4_shots';
import {Fonts} from './scenes';
import {LangContext} from './i18n';
import {EpCtx, ThemeCtx} from './ep3_kit';

type T = {chapter: number; n: number; text: string; start: number; end: number; pause_after: number};
const TT = timings as T[];
export const EP4_SEC = TT[TT.length - 1].end + 2.0;
export const EP4_CH1_SEC = TT.find((x) => x.chapter === 2)!.start - 0.1;
const LEAD = 0.1;

type Cut = {from: number; to: number; key: string; sub: number};
const cuts: Cut[] = [];
TT.forEach((e, i) => {
  const key = `${e.chapter}.${e.n}`;
  const from = i === 0 ? 0 : e.start - LEAD;
  const to = i + 1 < TT.length ? TT[i + 1].start - LEAD : EP4_SEC;
  const entry = EP4_SHOTS[key];
  if (Array.isArray(entry)) {
    entry.forEach(([frac], j) => {
      const a = j === 0 ? from : e.start + frac * (e.end - e.start);
      const b = j + 1 < entry.length ? e.start + entry[j + 1][0] * (e.end - e.start) : to;
      cuts.push({from: a, to: b, key, sub: j});
    });
  } else cuts.push({from, to, key, sub: -1});
});

const chBounds = (ch: number): [number, number] => {
  const items = TT.filter((x) => x.chapter === ch);
  const start = ch === 1 ? 0 : items[0].start - LEAD;
  const next = TT.find((x) => x.chapter === ch + 1);
  return [start, next ? next.start - LEAD : EP4_SEC];
};

// музыка — временная (треки эп.1, Kevin MacLeod, CC BY), по главам; соседние перекрываются на 1 с и мягко сменяются (fade 1.5 с)
const CH_MUSIC: [number, string, number][] = [
  [1, 'ep1_music_mystery', 0.16], [2, 'ep1_music_earth', 0.15], [3, 'ep1_music_presence', 0.15], [4, 'ep1_music_himalaya', 0.15],
  [5, 'ep1_music_desolation', 0.15], [6, 'ep1_music_earth', 0.15], [7, 'ep1_music_mystery', 0.16], [8, 'ep1_music_presence', 0.16], [9, 'ep1_music_desolation', 0.16],
];
const MUSIC_SPANS = CH_MUSIC.map(([ch, file, vol]) => {
  const [a, b] = chBounds(ch);
  return {from: Math.max(0, a - 0.5), to: b + 1.0, file, vol};
});

// тихие звуки только на действиях в кадре
const SFX: {key: string; at: number; file: string; vol: number}[] = [
  {key: '4.5', at: 0.2, file: 'sfx_fire_crackle', vol: 0.1},   // костёр неандертальцев в кадре
  {key: '8.4', at: 0.9, file: 'sfx_bone_snap', vol: 0.14},     // ветка ломается
  {key: '8.13', at: 4.0, file: 'sfx_step_heavy', vol: 0.15},   // шаги атаки
  {key: '8.20', at: 1.2, file: 'sfx_step_heavy', vol: 0.13},
];

const ShotAt: React.FC<{c: Cut; fr: number}> = ({c, fr}) => {
  const {fps} = useVideoConfig();
  const t = fr / fps;
  const f30 = Math.floor((fr * 30) / fps);
  const entry = EP4_SHOTS[c.key];
  const shot = !entry ? null : Array.isArray(entry) ? entry[c.sub][1] : entry;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>
      {shot ? shot({t, f: f30, d: c.to - c.from}) : <rect width={1920} height={1080} fill="#400" />}
    </svg>
  );
};
const ShotView: React.FC<{c: Cut}> = ({c}) => <ShotAt c={c} fr={useCurrentFrame()} />;

export const Ep4Elefanti: React.FC = () => {
  const {fps} = useVideoConfig();
  const fadeF = Math.round(1.5 * fps);
  return (
    <LangContext.Provider value="it"><EpCtx.Provider value="ep4"><ThemeCtx.Provider value="dark">
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts />
        {cuts.map((c, i) => (
          <Sequence key={i} from={Math.round(c.from * fps)} durationInFrames={Math.max(1, Math.round(c.to * fps) - Math.round(c.from * fps))}>
            <ShotView c={c} />
          </Sequence>
        ))}
        <Audio src={staticFile('iceage/narration_ep4_it.wav')} />
        {MUSIC_SPANS.map((m, i) => {
          const dur = Math.max(1, Math.round((m.to - m.from) * fps));
          return (
            <Sequence key={`mus_${i}`} from={Math.round(m.from * fps)} durationInFrames={dur}>
              <Audio src={staticFile(`iceage/audio/${m.file}.wav`)} loop
                volume={(fr) => m.vol * interpolate(fr, [0, fadeF], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) *
                  interpolate(fr, [Math.max(0, dur - fadeF), dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
            </Sequence>
          );
        })}
        {SFX.map((s, i) => {
          const e = TT.find((x) => `${x.chapter}.${x.n}` === s.key);
          if (!e) return null;
          return (
            <Sequence key={`sfx_${i}`} from={Math.round(((e.chapter === 1 && e.n === 1 ? 0 : e.start - LEAD) + s.at) * fps)} durationInFrames={Math.round(2 * fps)}>
              <Audio src={staticFile(`iceage/audio/${s.file}.wav`)} volume={s.vol} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </ThemeCtx.Provider></EpCtx.Provider></LangContext.Provider>
  );
};

// контактный лист: по одному кадру на склейку (60 % её длины), с ключом
export const EP4_CUTS = cuts.length;
export const Ep4Check: React.FC = () => {
  const i = useCurrentFrame();
  const c = cuts[Math.min(i, cuts.length - 1)];
  const mid = Math.round((c.to - c.from) * 0.6 * 30);
  return (
    <LangContext.Provider value="it"><EpCtx.Provider value="ep4"><ThemeCtx.Provider value="dark">
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts />
        <ShotAt c={c} fr={mid} />
        <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 40px sans-serif', background: '#000a', padding: '4px 14px'}}>
          {c.key}{c.sub >= 0 ? `/${c.sub}` : ''}
        </div>
      </AbsoluteFill>
    </ThemeCtx.Provider></EpCtx.Provider></LangContext.Provider>
  );
};
