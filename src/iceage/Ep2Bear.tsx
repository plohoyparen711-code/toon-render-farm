// Ice Age Encounters — Выпуск №2: Гигантский короткомордый медведь (Arctodus simus), IT, 60 fps.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timings from './timings_ep2_it.json';
import {EP2_SHOTS} from './ep2_shots';
import {Fonts, Tag, k01} from './scenes';
import {LangContext} from './i18n';

type T = {chapter: number; n: number; text: string; start: number; end: number; pause_after: number};
const TT = timings as T[];
export const EP2_SEC = TT[TT.length - 1].end + 2.0;
const LEAD = 0.1;

type Cut = {from: number; to: number; key: string; sub: number};
const cuts: Cut[] = [];
TT.forEach((e, i) => {
  const key = `${e.chapter}.${e.n}`;
  const from = i === 0 ? 0 : e.start - LEAD;
  const to = i + 1 < TT.length ? TT[i + 1].start - LEAD : EP2_SEC;
  const entry = EP2_SHOTS[key];
  if (Array.isArray(entry)) {
    entry.forEach(([frac], j) => {
      const a = j === 0 ? from : e.start + frac * (e.end - e.start);
      const b = j + 1 < entry.length ? e.start + entry[j + 1][0] * (e.end - e.start) : to;
      cuts.push({from: a, to: b, key, sub: j});
    });
  } else cuts.push({from, to, key, sub: -1});
});

const CHAPTERS: Record<number, string> = {
  2: 'DOVE POTRESTI INCONTRARLO',
  3: 'QUANTO ERA GRANDE?',
  4: 'LE GROTTE E I GRAFFI',
  5: 'CACCIATORE O LADRO?',
  6: 'ARCTODUS VS. SMILODON',
  7: 'LA BARRIERA DEGLI ORSI',
  8: 'FACCIA A FACCIA',
  9: 'PERCHÉ È SCOMPARSO?',
};

const chBounds = (ch: number): [number, number] => {
  const items = TT.filter((x) => x.chapter === ch);
  const start = ch === 1 ? 0 : items[0].start - LEAD;
  const next = TT.find((x) => x.chapter === ch + 1);
  const end = next ? next.start - LEAD : EP2_SEC;
  return [start, end];
};

const MUSIC_SPANS = [
  {from: chBounds(1)[0], to: chBounds(2)[1], file: 'ep2_music_dusk', vol: 0.22},
  {from: chBounds(3)[0], to: chBounds(3)[1], file: 'ep2_music_science', vol: 0.20},
  {from: chBounds(4)[0], to: chBounds(4)[1], file: 'ep2_music_tension', vol: 0.20},
  {from: chBounds(5)[0], to: chBounds(5)[1], file: 'ep2_music_science', vol: 0.20},
  {from: chBounds(6)[0], to: chBounds(7)[1], file: 'ep2_music_tension', vol: 0.21},
  {from: chBounds(8)[0], to: chBounds(8)[1], file: 'ep2_music_tension', vol: 0.22},
  {from: chBounds(9)[0], to: chBounds(9)[1], file: 'ep2_music_echo', vol: 0.24},
];

const SFX_MAP: Record<string, {file: string; vol: number; delay?: number}> = {
  '1.10': {file: 'sfx_cat_growl', vol: 0.18},
  '1.14': {file: 'sfx_step_heavy', vol: 0.24},
  '1.18': {file: 'sfx_cat_growl', vol: 0.22, delay: 0.4},
  '2.5': {file: 'sfx_tick_ui', vol: 0.15},
  '3.4': {file: 'sfx_tick_ui', vol: 0.15, delay: 0.3},
  '3.14': {file: 'sfx_step_heavy', vol: 0.2},
  '4.4': {file: 'sfx_bone_snap', vol: 0.2},
  '4.12': {file: 'sfx_bone_snap', vol: 0.22, delay: 0.4},
  '5.5': {file: 'sfx_step_heavy', vol: 0.2},
  '5.11': {file: 'sfx_cat_growl', vol: 0.2},
  '6.7': {file: 'sfx_cat_growl', vol: 0.2},
  '6.12': {file: 'sfx_step_heavy', vol: 0.26, delay: 0.3},
  '7.10': {file: 'sfx_cat_growl', vol: 0.2},
  '8.3': {file: 'sfx_cat_growl', vol: 0.22},
  '8.6': {file: 'sfx_tick_ui', vol: 0.16},
  '8.10': {file: 'sfx_step_heavy', vol: 0.24},
  '8.13': {file: 'sfx_tick_ui', vol: 0.16},
  '8.18': {file: 'sfx_tick_ui', vol: 0.16},
  '9.9': {file: 'sfx_tick_ui', vol: 0.15},
};

const ShotAt: React.FC<{c: Cut; fr: number}> = ({c, fr}) => {
  const {fps} = useVideoConfig();
  const t = fr / fps;
  const d = c.to - c.from;
  const f30 = Math.floor((fr * 30) / fps);
  const entry = EP2_SHOTS[c.key];
  const shot = !entry ? null : Array.isArray(entry) ? entry[c.sub][1] : entry;
  return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>{shot ? shot({t, f: f30, d}) : <rect width={1920} height={1080} fill="#400" />}</svg>;
};

const ShotView: React.FC<{c: Cut}> = ({c}) => <ShotAt c={c} fr={useCurrentFrame()} />;

const ChapterTitle: React.FC<{text: string}> = ({text}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = fr / fps;
  const o = k01(t, 0, 0.4) * (1 - k01(t, 2.6, 3.0));
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>
      <g opacity={o}>
        <rect x={0} y={60} width={text.length * 30 + 140} height={80} fill="#120c0a" opacity={0.8} />
        <rect x={0} y={60} width={14} height={80} fill="#e8742a" />
        <Tag x={60} y={118} text={text} t={9} at={0} size={44} anchor="start" c="#ffe27a" />
      </g>
    </svg>
  );
};

export const Ep2Bear: React.FC = () => {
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
        {TT.filter((e) => e.n === 1 && CHAPTERS[e.chapter]).map((e) => (
          <Sequence key={`ch${e.chapter}`} from={Math.round((e.start - LEAD) * fps)} durationInFrames={Math.round(3 * fps)}>
            <ChapterTitle text={CHAPTERS[e.chapter]} />
          </Sequence>
        ))}
        <Audio src={staticFile('iceage/narration_ep2_it.wav')} />
        {MUSIC_SPANS.map((m, i) => {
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
        {[2, 3, 4, 5, 6, 7, 8].map((ch) => (
          <Sequence key={`whoosh_${ch}`} from={Math.round(chBounds(ch)[0] * fps)} durationInFrames={Math.round(1.5 * fps)}>
            <Audio src={staticFile('iceage/audio/sfx_whoosh.wav')} volume={0.16} />
          </Sequence>
        ))}
        {TT.map((e) => {
          const k = `${e.chapter}.${e.n}`;
          const sfx = SFX_MAP[k];
          if (!sfx) return null;
          return (
            <Sequence key={`sfx_${k}`} from={Math.round((e.start + (sfx.delay ?? 0)) * fps)} durationInFrames={Math.round(5.5 * fps)}>
              <Audio src={staticFile(`iceage/audio/${sfx.file}.wav`)} volume={sfx.vol} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </LangContext.Provider>
  );
};

export const EP2_CUTS = cuts.length;
export const Ep2Check: React.FC = () => {
  const i = useCurrentFrame();
  const c = cuts[Math.min(i, cuts.length - 1)];
  const mid = Math.round(((c.to - c.from) * 0.6) * 30);
  return (
    <LangContext.Provider value="it">
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts />
        <ShotAt c={c} fr={mid} />
        <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 48px sans-serif', background: '#000a', padding: '4px 14px'}}>
          {c.key}{c.sub >= 0 ? `/${c.sub}` : ''}
        </div>
      </AbsoluteFill>
    </LangContext.Provider>
  );
};
