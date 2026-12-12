// Ice Age Encounters — эпизод 5: lupo terribile (Aenocyon dirus, Romolo e Remo), IT, 12-09. КАРКАС: ИИ-вставки автора, документальная съёмка,
// инфографика нового стиля (ep5_infog), карты; 3D-сцены и фото пока заглушками (ep5_shots: S3/PH). Без «вжухов» на склейках, без гула.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timings from './timings_ep5_it.json';
import {EP5_SHOTS} from './ep5_shots';
import {Fonts} from './scenes';
import {LangContext} from './i18n';
import {EpCtx, ThemeCtx} from './ep3_kit';
import {InterFonts, IBgCtx, IBgTheme} from './ep5_infog';
import {LayoutProbe} from './lint_probe';

type T = {chapter: number; n: number; text: string; start: number; end: number; pause_after: number};
const TT = timings as T[];
export const EP5_SEC = TT[TT.length - 1].end + 2.0;
export const EP5_CH1_SEC = TT.find((x) => x.chapter === 2)!.start - 0.1;
const LEAD = 0.1;

type Cut = {from: number; to: number; key: string; sub: number};
const cuts: Cut[] = [];
TT.forEach((e, i) => {
  const key = `${e.chapter}.${e.n}`;
  const from = i === 0 ? 0 : e.start - LEAD;
  const to = i + 1 < TT.length ? TT[i + 1].start - LEAD : EP5_SEC;
  const entry = EP5_SHOTS[key];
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
  return [start, next ? next.start - LEAD : EP5_SEC];
};

// музыка — Scott Buckley (CC BY 4.0, scottbuckley.com.au; указать в описании), по главам: [глава, файл, громкость, старт трека, с].
// Соседние перекрываются на 1 с и мягко сменяются (fade 1.5 с).
const CH_MUSIC: [number, string, number, number][] = [
  [1, 'Penumbra', 0.16, 0], [2, 'chronicle', 0.15, 0], [3, 'Anabasis_I', 0.16, 0], [4, 'Anabasis_I', 0.16, 280], [5, 'sbeor', 0.14, 0],
  [6, 'Penumbra', 0.15, 220], [7, 'MemoriesOfStone', 0.15, 0], [8, 'chronicle', 0.15, 120], [9, 'EyesInTheVoid', 0.15, 0], [10, 'TheGreatSea', 0.15, 0],
];
// 12-11 «музыка на 5-й минуте слишком громкая, голос плохо слышно»: громкость считается от громкости трека (LUFS),
// чтобы все треки сидели одинаково: в паузах ≈ -31 LUFS, под голосом приглушаются ещё на ~9 дБ (голос ≈ -16 LUFS).
const TRACK_LUFS: Record<string, number> = {Penumbra: -15.4, chronicle: -18.3, Anabasis_I: -20.4, sbeor: -14.8, MemoriesOfStone: -14.6, EyesInTheVoid: -14.1, TheGreatSea: -14.1};
const MUSIC_TARGET = -31, DUCK = 0.35;
const gainFor = (file: string) => Math.pow(10, (MUSIC_TARGET - (TRACK_LUFS[file] ?? -15)) / 20);
// сетка 0,05 с: 1 = пауза, DUCK = говорит; плавные склоны 0,35 с
const STEP = 0.05, DUCK_GRID: number[] = (() => {
  const n = Math.ceil(EP5_SEC / STEP) + 1, g = new Array(n).fill(1);
  TT.forEach((e) => { for (let i = Math.floor((e.start - 0.1) / STEP); i <= Math.ceil((e.end + 0.2) / STEP); i++) if (i >= 0 && i < n) g[i] = DUCK; });
  const r = Math.round(0.35 / STEP), out = g.slice();
  for (let i = 0; i < n; i++) { let m = 1; for (let j = Math.max(0, i - r); j <= Math.min(n - 1, i + r); j++) if (g[j] < 1) m = Math.min(m, DUCK + (1 - DUCK) * (Math.abs(j - i) / r)); out[i] = m; }
  return out;
})();
const duckAt = (t: number) => DUCK_GRID[Math.max(0, Math.min(DUCK_GRID.length - 1, Math.round(t / STEP)))];
const MUSIC_SPANS = CH_MUSIC.map(([ch, file, , off]) => {
  const [a, b] = chBounds(ch);
  return {from: Math.max(0, a - 0.5), to: b + 1.0, file, vol: gainFor(file), off};
});

// тихие звуки только на действиях в кадре
const SFX: {key: string; at: number; file: string; vol: number}[] = [];   // звуки — после того, как встанут 3D-сцены

// фон схем по главам (шаблон для следующих эпизодов): {глава: {src: стоп-кадр 3D этой главы, dim, tint}}. Эп. 5 — пусто (финал уже отрендерен).
const CH_BG: Record<number, IBgTheme> = {};

const ShotAt: React.FC<{c: Cut; fr: number}> = ({c, fr}) => {
  const {fps} = useVideoConfig();
  const t = fr / fps;
  const f30 = Math.floor((fr * 30) / fps);
  const entry = EP5_SHOTS[c.key];
  const shot = !entry ? null : Array.isArray(entry) ? entry[c.sub][1] : entry;
  return (
    <IBgCtx.Provider value={CH_BG[+c.key.split('.')[0]] ?? {}}><svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>
      {shot ? shot({t, f: f30, d: c.to - c.from}) : <rect width={1920} height={1080} fill="#400" />}
    </svg></IBgCtx.Provider>
  );
};
const ShotView: React.FC<{c: Cut}> = ({c}) => <ShotAt c={c} fr={useCurrentFrame()} />;

export const Ep5Lupo: React.FC = () => {
  const {fps} = useVideoConfig();
  const fadeF = Math.round(1.5 * fps);
  return (
    <LangContext.Provider value="it"><EpCtx.Provider value="ep5"><ThemeCtx.Provider value="dark">
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts /><InterFonts />
        {cuts.map((c, i) => (
          <Sequence key={i} from={Math.round(c.from * fps)} durationInFrames={Math.max(1, Math.round(c.to * fps) - Math.round(c.from * fps))}>
            <ShotView c={c} />
          </Sequence>
        ))}
        <Audio src={staticFile('iceage/narration_ep5_it.wav')} />
        {MUSIC_SPANS.map((m, i) => {
          const dur = Math.max(1, Math.round((m.to - m.from) * fps));
          return (
            <Sequence key={`mus_${i}`} from={Math.round(m.from * fps)} durationInFrames={dur}>
              <Audio src={staticFile(`iceage/music_sb/${m.file}.mp3`)} trimBefore={Math.round(m.off * fps)} loop
                volume={(fr) => m.vol * duckAt(m.from + fr / fps) * interpolate(fr, [0, fadeF], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) *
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
export const EP5_CUTS = cuts.length;
export const Ep5Check: React.FC = () => {
  const i = useCurrentFrame();
  const c = cuts[Math.min(i, cuts.length - 1)];
  const mid = Math.round((c.to - c.from) * 0.6 * 30);
  return (
    <LangContext.Provider value="it"><EpCtx.Provider value="ep5"><ThemeCtx.Provider value="dark">
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts /><InterFonts />
        <ShotAt c={c} fr={mid} />
        <LayoutProbe tag={`${c.key}${c.sub >= 0 ? '/' + c.sub : ''}`} />
        <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 40px sans-serif', background: '#000a', padding: '4px 14px'}}>
          {c.key}{c.sub >= 0 ? `/${c.sub}` : ''}
        </div>
      </AbsoluteFill>
    </ThemeCtx.Provider></EpCtx.Provider></LangContext.Provider>
  );
};
