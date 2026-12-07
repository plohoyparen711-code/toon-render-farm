// Ice Age Encounters — эпизод 2 (Arctodus simus, IT), переделка в стиле эп. 3 (12-07). Озвучка прежняя (narration_ep2_it.wav),
// картинка новая: Blender-локации Берингии + звери кодом, Commons-съёмка, бумажные карты. Без «вжухов», без гула, тихие SFX только на действиях.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, getInputProps, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timings from './timings_ep2_it.json';
import {EP2_NEW_SHOTS} from './ep2_new_shots';
import {EpCtx} from './ep3_kit';
import {Fonts} from './scenes';
import {LangContext} from './i18n';

type T = {chapter: number; n: number; text: string; start: number; end: number; pause_after: number};
const TT = timings as T[];
export const EP2N_SEC = TT[TT.length - 1].end + 2.0;
const LEAD = 0.1;

type Cut = {from: number; to: number; key: string; sub: number};
const cuts: Cut[] = [];
TT.forEach((e, i) => {
  const key = `${e.chapter}.${e.n}`;
  const from = i === 0 ? 0 : e.start - LEAD;
  const to = i + 1 < TT.length ? TT[i + 1].start - LEAD : EP2N_SEC;
  const entry = EP2_NEW_SHOTS[key];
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
  return [start, next ? next.start - LEAD : EP2N_SEC];
};

// музыка по главам (треки эп. 2), соседние перекрываются на 1 с, fade 1.5 с
const CH_MUSIC: [number, string, number][] = [
  [1, 'ep2_music_dusk', 0.17], [2, 'ep2_music_science', 0.15], [3, 'ep2_music_echo', 0.15], [4, 'ep2_music_science', 0.15],
  [5, 'ep2_music_echo', 0.15], [6, 'ep2_music_tension', 0.16], [7, 'ep2_music_dusk', 0.16], [8, 'ep2_music_tension', 0.16], [9, 'ep2_music_echo', 0.17],
];
const MUSIC_SPANS = CH_MUSIC.map(([ch, file, vol]) => {
  const [a, b] = chBounds(ch);
  return {from: Math.max(0, a - 0.5), to: b + 1.0, file, vol};
});

// тихие звуки только на действиях в кадре (время — от начала фразы)
const SFX: {key: string; at: number; file: string; vol: number}[] = [
  {key: '1.12', at: 0.4, file: 'sfx_cat_growl', vol: 0.14},   // смилодон рычит
  {key: '1.17', at: 0.9, file: 'sfx_step_heavy', vol: 0.14},  // медведь останавливается
  {key: '2.5', at: 0.2, file: 'sfx_tick_ui', vol: 0.1}, {key: '2.6', at: 0.2, file: 'sfx_tick_ui', vol: 0.1}, {key: '2.7', at: 0.2, file: 'sfx_tick_ui', vol: 0.1},
  {key: '2.8', at: 0.2, file: 'sfx_tick_ui', vol: 0.1}, {key: '2.9', at: 0.2, file: 'sfx_tick_ui', vol: 0.1}, {key: '2.10', at: 0.2, file: 'sfx_tick_ui', vol: 0.1},
  {key: '4.16', at: 4.5, file: 'sfx_tar_bubble', vol: 0.1},   // асфальт крупно
  {key: '6.18', at: 0.3, file: 'sfx_cat_growl', vol: 0.12},
  {key: '7.10', at: 9.0, file: 'sfx_fire_crackle', vol: 0.1}, // костёр в кадре
  {key: '9.8', at: 3.6, file: 'sfx_fire_crackle', vol: 0.1},
];

const ShotAt: React.FC<{c: Cut; fr: number}> = ({c, fr}) => {
  const {fps} = useVideoConfig();
  const t = fr / fps;
  const f30 = Math.floor((fr * 30) / fps);
  const entry = EP2_NEW_SHOTS[c.key];
  const shot = !entry ? null : Array.isArray(entry) ? entry[c.sub][1] : entry;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>
      {shot ? shot({t, f: f30, d: c.to - c.from}) : <rect width={1920} height={1080} fill="#400" />}
    </svg>
  );
};
const ShotView: React.FC<{c: Cut}> = ({c}) => <ShotAt c={c} fr={useCurrentFrame()} />;

export const Ep2New: React.FC = () => {
  const {fps} = useVideoConfig();
  const fadeF = Math.round(1.5 * fps);
  return (
    <LangContext.Provider value="it">
      <EpCtx.Provider value="ep2">
        <AbsoluteFill style={{background: '#000'}}>
          <Fonts />
          {cuts.map((c, i) => (
            <Sequence key={i} from={Math.round(c.from * fps)} durationInFrames={Math.max(1, Math.round(c.to * fps) - Math.round(c.from * fps))}>
              <ShotView c={c} />
            </Sequence>
          ))}
          <Audio src={staticFile('iceage/narration_ep2_it.wav')} />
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
              <Sequence key={`sfx_${i}`} from={Math.round((e.start - LEAD + s.at) * fps)} durationInFrames={Math.round(2 * fps)}>
                <Audio src={staticFile(`iceage/audio/${s.file}.wav`)} volume={s.vol} />
              </Sequence>
            );
          })}
        </AbsoluteFill>
      </EpCtx.Provider>
    </LangContext.Provider>
  );
};

// контактный лист: по одному кадру на склейку (60 % её длины), с ключом
export const EP2N_CUTS = cuts.length;
export const Ep2NewCheck: React.FC = () => {
  const i = useCurrentFrame();
  const c = cuts[Math.min(i, cuts.length - 1)];
  const mid = Math.round((c.to - c.from) * 0.6 * 30);
  return (
    <LangContext.Provider value="it">
      <EpCtx.Provider value="ep2">
        <AbsoluteFill style={{background: '#000'}}>
          <Fonts />
          <ShotAt c={c} fr={mid} />
          <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 40px sans-serif', background: '#000a', padding: '4px 14px'}}>
            {c.key}{c.sub >= 0 ? `/${c.sub}` : ''}
          </div>
        </AbsoluteFill>
      </EpCtx.Provider>
    </LangContext.Provider>
  );
};

// проверка без Blender: карты, инфографика, съёмка (ключ/склейка)
const KEYS = ['1.2/1', '1.3', '1.20', '1.22', '1.23/0', '1.26', '2.3', '2.5', '2.10', '2.11/0', '2.13', '2.14/0', '2.16/2', '2.16/4', '3.1', '3.5', '3.6', '3.7', '3.8', '3.11/0', '3.13', '3.16', '3.19', '3.22',
  '4.2', '4.3/0', '4.5/2', '4.8', '4.16/0', '4.16/3', '5.3', '5.5/2', '5.7', '5.9/1', '5.16', '5.18', '5.20/0', '5.21/0', '6.3', '6.8', '7.4', '7.5/1', '7.8', '7.14/1', '8.6', '8.11', '8.24', '9.2', '9.9/0', '9.13', '9.14/0', '9.15/1'];
const infoCuts = cuts.filter((c) => KEYS.includes(c.sub >= 0 ? `${c.key}/${c.sub}` : c.key));
export const EP2N_INFO = infoCuts.length;
export const Ep2InfoCheck: React.FC = () => {
  const i = useCurrentFrame();
  const c = infoCuts[Math.min(i, infoCuts.length - 1)];
  const mid = Math.round((c.to - c.from) * 0.7 * 30);
  return (
    <LangContext.Provider value="it">
      <EpCtx.Provider value="ep2">
        <AbsoluteFill style={{background: '#000'}}>
          <Fonts />
          <ShotAt c={c} fr={mid} />
          <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 40px sans-serif', background: '#000a', padding: '4px 14px'}}>{c.key}{c.sub >= 0 ? `/${c.sub}` : ''}</div>
        </AbsoluteFill>
      </EpCtx.Provider>
    </LangContext.Provider>
  );
};
// проверка части пролётов: --props='{"keys":"1.5,1.6"}' → по кадру на склейку этих фраз
const partKeys = String((getInputProps() as {keys?: string}).keys ?? '').split(',').filter(Boolean);
const partCuts = cuts.filter((c) => partKeys.includes(c.key));
export const EP2N_PART = Math.max(1, partCuts.length);
export const Ep2PartCheck: React.FC = () => {
  const i = useCurrentFrame();
  const c = partCuts[Math.min(i, partCuts.length - 1)];
  if (!c) return null;
  const mid = Math.round((c.to - c.from) * 0.6 * 30);
  return (
    <LangContext.Provider value="it">
      <EpCtx.Provider value="ep2">
        <AbsoluteFill style={{background: '#000'}}>
          <Fonts />
          <ShotAt c={c} fr={mid} />
          <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 40px sans-serif', background: '#000a', padding: '4px 14px'}}>{c.key}{c.sub >= 0 ? `/${c.sub}` : ''}</div>
        </AbsoluteFill>
      </EpCtx.Provider>
    </LangContext.Provider>
  );
};