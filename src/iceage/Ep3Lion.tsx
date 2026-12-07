// Ice Age Encounters — эпизод 3: пещерный лев (Panthera spelaea), IT. Новый вид (12-06): кадры Blender + звери кодом
// через камеру сцены, картинки-вставки C* только показывают вещь, карты кодом. Без «вжухов» на склейках, без гула.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timings from './timings_ep3_it.json';
import {EP3_SHOTS} from './ep3_shots';
import {Fonts} from './scenes';
import {LangContext} from './i18n';

type T = {chapter: number; n: number; text: string; start: number; end: number; pause_after: number};
const TT = timings as T[];
export const EP3_SEC = TT[TT.length - 1].end + 2.0;
export const EP3_CH1_SEC = TT.find((x) => x.chapter === 2)!.start - 0.1;
const LEAD = 0.1;

type Cut = {from: number; to: number; key: string; sub: number};
const cuts: Cut[] = [];
TT.forEach((e, i) => {
  const key = `${e.chapter}.${e.n}`;
  const from = i === 0 ? 0 : e.start - LEAD;
  const to = i + 1 < TT.length ? TT[i + 1].start - LEAD : EP3_SEC;
  const entry = EP3_SHOTS[key];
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
  return [start, next ? next.start - LEAD : EP3_SEC];
};

// музыка — временная (из эпизода 2), для превью; перед финалом подобрать свои треки
// по главе свой трек по настроению; соседние перекрываются на 1 с и мягко сменяются (fade 1.5 с)
const CH_MUSIC: [number, string, number][] = [
  [1, 'ep2_music_dusk', 0.18], [2, 'ep2_music_science', 0.15], [3, 'ep2_music_echo', 0.16], [4, 'ep2_music_science', 0.15],
  [5, 'ep2_music_tension', 0.15], [6, 'ep2_music_echo', 0.16], [7, 'ep2_music_dusk', 0.16], [8, 'ep2_music_tension', 0.16], [9, 'ep2_music_echo', 0.17],
];
const MUSIC_SPANS = CH_MUSIC.map(([ch, file, vol]) => {
  const [a, b] = chBounds(ch);
  return {from: Math.max(0, a - 0.5), to: b + 1.0, file, vol};
});

// тихие звуки только на действиях в кадре
const SFX: {key: string; at: number; file: string; vol: number}[] = [
  {key: '1.1', at: 1.2, file: 'sfx_tick_ui', vol: 0.12},
  {key: '1.5', at: 4.5, file: 'sfx_tick_ui', vol: 0.12},
  {key: '3.1', at: 3.2, file: 'sfx_tick_ui', vol: 0.1}, // булавка на реке
  {key: '3.15', at: 1.6, file: 'sfx_tick_ui', vol: 0.1}, // булавка Шове
  {key: '7.3', at: 0.2, file: 'sfx_fire_crackle', vol: 0.12}, // костёр в кадре
  {key: '9.6', at: 0.2, file: 'sfx_fire_crackle', vol: 0.1},
  {key: '8.6', at: 0.8, file: 'sfx_cat_growl', vol: 0.14}, // лев смотрит в упор
  {key: '8.9', at: 0.1, file: 'sfx_step_heavy', vol: 0.16}, // бросок
  {key: '8.12', at: 0.1, file: 'sfx_step_heavy', vol: 0.16},
];

const ShotAt: React.FC<{c: Cut; fr: number}> = ({c, fr}) => {
  const {fps} = useVideoConfig();
  const t = fr / fps;
  const f30 = Math.floor((fr * 30) / fps);
  const entry = EP3_SHOTS[c.key];
  const shot = !entry ? null : Array.isArray(entry) ? entry[c.sub][1] : entry;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>
      {shot ? shot({t, f: f30, d: c.to - c.from}) : <rect width={1920} height={1080} fill="#400" />}
    </svg>
  );
};
const ShotView: React.FC<{c: Cut}> = ({c}) => <ShotAt c={c} fr={useCurrentFrame()} />;

export const Ep3Lion: React.FC = () => {
  const {fps} = useVideoConfig();
  const fadeF = Math.round(1.5 * fps);
  return (
    <LangContext.Provider value="it">
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts />
        {cuts.map((c, i) => (
          <Sequence key={i} from={Math.round(c.from * fps)} durationInFrames={Math.max(1, Math.round(c.to * fps) - Math.round(c.from * fps))}>
            <ShotView c={c} />
          </Sequence>
        ))}
        <Audio src={staticFile('iceage/narration_ep3_it.wav')} />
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
    </LangContext.Provider>
  );
};

// контактный лист: по одному кадру на склейку (60 % её длины), с ключом
export const EP3_CUTS = cuts.length;
export const Ep3Check: React.FC = () => {
  const i = useCurrentFrame();
  const c = cuts[Math.min(i, cuts.length - 1)];
  const mid = Math.round((c.to - c.from) * 0.6 * 30);
  return (
    <LangContext.Provider value="it">
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts />
        <ShotAt c={c} fr={mid} />
        <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 40px sans-serif', background: '#000a', padding: '4px 14px'}}>
          {c.key}{c.sub >= 0 ? `/${c.sub}` : ''}
        </div>
      </AbsoluteFill>
    </LangContext.Provider>
  );
};
