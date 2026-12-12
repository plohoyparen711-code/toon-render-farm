// АВТОГЕНЕРАЦИЯ: ice_age/pl/make_ep1_pl.py — не править руками
// Ice Age Encounters — эпизод 2 (Arctodus simus, IT), переделка в стиле эп. 3 (12-07). Озвучка прежняя (narration_it.wav),
// картинка новая: Blender-локации Берингии + звери кодом, Commons-съёмка, бумажные карты. Без «вжухов», без гула, тихие SFX только на действиях.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, getInputProps, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timings from './timings_pl.json';
import {EP1_NEW_SHOTS, isMove} from './ep1_new_shots_pl';
import {EpCtx} from './ep3_kit';
import {Fonts} from './scenes';
import {LangContext} from './i18n';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';

type T = {chapter: number; n: number; text: string; start: number; end: number; pause_after: number};
const TT = timings as T[];
export const EP1N_SEC = TT[TT.length - 1].end + 2.0;
const LEAD = 0.1;

type Cut = {from: number; to: number; key: string; sub: number};
const cuts: Cut[] = [];
TT.forEach((e, i) => {
  const key = `${e.chapter}.${e.n}`;
  const from = i === 0 ? 0 : e.start - LEAD;
  const to = i + 1 < TT.length ? TT[i + 1].start - LEAD : EP1N_SEC;
  const entry = EP1_NEW_SHOTS[key];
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
  return [start, next ? next.start - LEAD : EP1N_SEC];
};

// музыка по главам (свои треки эп. 1, Kevin MacLeod CC BY), соседние перекрываются на 1 с, fade 1.5 с
const CH_MUSIC: [number, string, number][] = [
  [1, 'ep1_music_presence', 0.16], [2, 'ep1_music_earth', 0.14], [3, 'ep1_music_mystery', 0.15], [4, 'ep1_music_earth', 0.14],
  [5, 'ep1_music_mystery', 0.15], [6, 'ep1_music_himalaya', 0.15], [7, 'ep1_music_presence', 0.16], [8, 'ep1_music_desolation', 0.16], [9, 'ep1_music_himalaya', 0.16],
];
// 12-11: громкость по LUFS трека (голос PL ≈ -19,4 LUFS → музыка в паузах ≈ -34), под голосом ×0,35 (как в эп. 5)
const TRACK_LUFS: Record<string, number> = {ep1_music_presence: -15.5, ep1_music_earth: -27.5, ep1_music_mystery: -15.5, ep1_music_himalaya: -23.6, ep1_music_desolation: -18.4};
const MUSIC_TARGET = -34, DUCK = 0.35;
const gainFor = (file: string) => Math.pow(10, (MUSIC_TARGET - (TRACK_LUFS[file] ?? -16)) / 20);
const STEP = 0.05, DUCK_GRID: number[] = (() => {
  const n = Math.ceil(EP1N_SEC / STEP) + 1, g = new Array(n).fill(1);
  TT.forEach((e) => { for (let i = Math.floor((e.start - 0.1) / STEP); i <= Math.ceil((e.end + 0.2) / STEP); i++) if (i >= 0 && i < n) g[i] = DUCK; });
  const r = Math.round(0.35 / STEP), out = g.slice();
  for (let i = 0; i < n; i++) { let m = 1; for (let j = Math.max(0, i - r); j <= Math.min(n - 1, i + r); j++) if (g[j] < 1) m = Math.min(m, DUCK + (1 - DUCK) * (Math.abs(j - i) / r)); out[i] = m; }
  return out;
})();
const duckAt = (t: number) => DUCK_GRID[Math.max(0, Math.min(DUCK_GRID.length - 1, Math.round(t / STEP)))];
const MUSIC_SPANS = CH_MUSIC.map(([ch, file]) => {
  const [a, b] = chBounds(ch);
  return {from: Math.max(0, a - 0.5), to: b + 1.0, file, vol: gainFor(file)};
});

// тихие звуки только на действиях в кадре (время — от начала фразы)
const SFX: {key: string; at: number; file: string; vol: number}[] = [
  {key: '1.4', at: 3.9, file: 'sfx_tar_bubble', vol: 0.1},    // асфальт крупно
  {key: '1.10', at: 0.15, file: 'sfx_bison_bellow', vol: 0.13}, // бизон мычит в кадре
  {key: '1.16', at: 0.7, file: 'sfx_cat_growl', vol: 0.12},   // пасть открывается
  {key: '2.8', at: 0.12, file: 'sfx_tick_ui', vol: 0.09}, {key: '2.9', at: 0.12, file: 'sfx_tick_ui', vol: 0.09}, {key: '2.10', at: 0.12, file: 'sfx_tick_ui', vol: 0.09},
  {key: '2.11', at: 0.12, file: 'sfx_tick_ui', vol: 0.09}, {key: '2.12', at: 0.12, file: 'sfx_tick_ui', vol: 0.09},
  {key: '3.10', at: 0.15, file: 'sfx_bison_bellow', vol: 0.12},
  {key: '5.11', at: 0.9, file: 'sfx_cat_growl', vol: 0.11},
  {key: '6.26', at: 0.7, file: 'sfx_cat_growl', vol: 0.12},   // populator скалятся друг на друга
  {key: '7.5', at: 0.15, file: 'sfx_bison_bellow', vol: 0.12},
  {key: '7.8', at: 0.2, file: 'sfx_step_heavy', vol: 0.12},   // «passi bassi e pesanti»
  {key: '7.27', at: 0.15, file: 'sfx_bison_bellow', vol: 0.11},
  {key: '8.13', at: 0.2, file: 'sfx_fire_crackle', vol: 0.1}, // пожар в кадре
  {key: '8.15', at: 0.2, file: 'sfx_fire_crackle', vol: 0.09},
  {key: '9.20', at: 3.4, file: 'sfx_tar_bubble', vol: 0.1},
];

const ShotAt: React.FC<{c: Cut; fr: number}> = ({c, fr}) => {
  const {fps} = useVideoConfig();
  const t = fr / fps;
  const f30 = Math.floor((fr * 30) / fps);
  const entry = EP1_NEW_SHOTS[c.key];
  const shot = !entry ? null : Array.isArray(entry) ? entry[c.sub][1] : entry;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>
      {shot ? shot({t, f: f30, d: c.to - c.from}) : <rect width={1920} height={1080} fill="#400" />}
    </svg>
  );
};
const ShotView: React.FC<{c: Cut}> = ({c}) => <ShotAt c={c} fr={useCurrentFrame()} />;

export const Ep1NewPl: React.FC = () => {
  const {fps} = useVideoConfig();
  const fadeF = Math.round(1.5 * fps);
  return (
    <LangContext.Provider value="pl">
      <EpCtx.Provider value="ep1">
        <AbsoluteFill style={{background: '#000'}}>
          <Fonts />
          {cuts.map((c, i) => (
            <Sequence key={i} from={Math.round(c.from * fps)} durationInFrames={Math.max(1, Math.round(c.to * fps) - Math.round(c.from * fps))}>
              <ShotView c={c} />
            </Sequence>
          ))}
          <Audio src={staticFile('iceage/pl/narration_pl.wav')} />
          {MUSIC_SPANS.map((m, i) => {
            const dur = Math.max(1, Math.round((m.to - m.from) * fps));
            return (
              <Sequence key={`mus_${i}`} from={Math.round(m.from * fps)} durationInFrames={dur}>
                <Audio src={staticFile(`iceage/audio/${m.file}.wav`)} loop
                  volume={(fr) => m.vol * duckAt(m.from + fr / fps) * interpolate(fr, [0, fadeF], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) *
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
export const EP1N_CUTS = cuts.length;
export const Ep1NewCheckPl: React.FC = () => {
  const i = useCurrentFrame();
  const c = cuts[Math.min(i, cuts.length - 1)];
  const mid = Math.round((c.to - c.from) * 0.6 * 30);
  return (
    <LangContext.Provider value="pl">
      <EpCtx.Provider value="ep1">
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
// все склейки, где нет кадра Blender (карты, инфографика, съёмка, фото)
const shotOf = (c: Cut) => { const e = EP1_NEW_SHOTS[c.key]; return !e ? null : Array.isArray(e) ? e[c.sub][1] : e; };
const infoCuts = cuts.filter((c) => !isMove(shotOf(c)));
export const EP1N_INFO = infoCuts.length;
export const Ep1InfoCheck: React.FC = () => {
  const i = useCurrentFrame();
  const c = infoCuts[Math.min(i, infoCuts.length - 1)];
  const mid = Math.round((c.to - c.from) * 0.7 * 30);
  return (
    <LangContext.Provider value="pl">
      <EpCtx.Provider value="ep1">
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
export const EP1N_PART = Math.max(1, partCuts.length);
export const Ep1PartCheck: React.FC = () => {
  const i = useCurrentFrame();
  const c = partCuts[Math.min(i, partCuts.length - 1)];
  if (!c) return null;
  const mid = Math.round((c.to - c.from) * 0.6 * 30);
  return (
    <LangContext.Provider value="pl">
      <EpCtx.Provider value="ep1">
        <AbsoluteFill style={{background: '#000'}}>
          <Fonts />
          <ShotAt c={c} fr={mid} />
          <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 40px sans-serif', background: '#000a', padding: '4px 14px'}}>{c.key}{c.sub >= 0 ? `/${c.sub}` : ''}</div>
        </AbsoluteFill>
      </EpCtx.Provider>
    </LangContext.Provider>
  );
};
/* ================= Shorts 9:16 из эпизода: заголовок сверху, кадр эпизода по центру, субтитры снизу ================= */
export type ShortDef = {a: number; b: number; t1: string; t2: string};
export const EP1_SHORTSPl: Record<string, ShortDef> = {
  s1: {a: 0, b: 51.6, t1: '20.000 ANNI FA', t2: 'COSA TI STA GUARDANDO?'},
  s2: {a: 169.6, b: 219.2, t1: 'LA POZZA CHE', t2: 'MANGIAVA I PREDATORI'},
  s3: {a: 359.4, b: 417.6, t1: 'DENTI A SCIABOLA,', t2: 'MA UN MORSO DEBOLE?!'},
};
const chunksOf = (e: T) => {
  const w = e.text.split(' '), out: {s: string; a: number; b: number}[] = [];
  const groups: string[] = [];
  const weak = /^(il|lo|la|i|gli|le|un|una|uno|e|di|a|da|in|con|su|per|che|del|della|non|si|ma|o|l'.*|un'.*)$/i;
  let cur: string[] = [];
  w.forEach((x) => { if (cur.length && (cur.join(' ').length + x.length > 16) && !weak.test(cur[cur.length - 1])) { groups.push(cur.join(' ')); cur = []; } cur.push(x); if (/[.,:;?!]$/.test(x)) { groups.push(cur.join(' ')); cur = []; } });
  if (cur.length) groups.push(cur.join(' '));
  const tot = groups.reduce((s, g) => s + g.length, 0);
  let acc = 0;
  groups.forEach((g) => { const a = e.start + (acc / tot) * (e.end - e.start); acc += g.length; out.push({s: g, a, b: e.start + (acc / tot) * (e.end - e.start)}); });
  return out;
};
const VW = 1188, VH = VW * 9 / 16, VX = (1080 - VW) / 2, VY = 640;
const ANTON = loadAnton().fontFamily;
export const Ep1ShortPl: React.FC<{id: string}> = ({id}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const fr = useCurrentFrame();
  const S = EP1_SHORTS[id];
  const now = S.a + fr / fps;
  const my = cuts.filter((c) => c.to > S.a && c.from < S.b);
  const lines = TT.filter((e) => e.end > S.a && e.start < S.b).flatMap(chunksOf);
  const cap = lines.find((c) => now >= c.a - 0.05 && now < c.b + 0.25);
  const mus = MUSIC_SPANS.filter((m) => m.to > S.a && m.from < S.b)[0];
  const fade = (f: number, inS: number, outS: number) => interpolate(f, [0, inS * fps], [0, 1], {extrapolateRight: 'clamp'}) *
    interpolate(f, [durationInFrames - outS * fps, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'});
  const endO = interpolate(fr, [durationInFrames - 2.2 * fps, durationInFrames - 1.8 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shots = my.map((c, i) => (
    <Sequence key={i} from={Math.round((c.from - S.a) * fps)} durationInFrames={Math.max(1, Math.round((c.to - c.from) * fps))}>
      <ShotView c={c} />
    </Sequence>
  ));
  const sh = '0 4px 18px rgba(0,0,0,0.75)';
  return (
    <LangContext.Provider value="pl">
      <EpCtx.Provider value="ep1">
        <AbsoluteFill style={{background: '#000', fontFamily: ANTON}}>
          <Fonts />
          {/* фон: тот же кадр, растянут на весь экран, размыт и затемнён */}
          <div style={{position: 'absolute', left: -1167, top: -60, width: 3414, height: 2040, filter: 'blur(38px) brightness(0.42) saturate(1.15)'}}>{shots}</div>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.1) 70%, rgba(0,0,0,0.6) 100%)'}} />
          <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', lineHeight: 1.08, textShadow: sh}}>
            <div style={{fontSize: 92, color: '#fff'}}>{S.t1}</div>
            <div style={{fontSize: 92, color: '#E3201B'}}>{S.t2}</div>
          </div>
          <div style={{position: 'absolute', left: VX, top: VY, width: VW, height: VH, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.7)'}}>{shots}</div>
          {cap && <div style={{position: 'absolute', top: VY + VH + 120, left: 60, right: 60, textAlign: 'center', color: '#fff', fontSize: 78, lineHeight: 1.1, textTransform: 'uppercase', textShadow: sh}}>{cap.s}</div>}
          <div style={{position: 'absolute', bottom: 230, width: '100%', textAlign: 'center', opacity: endO}}>
            <span style={{background: '#E3201B', color: '#fff', fontSize: 50, padding: '8px 28px', letterSpacing: 1}}>VIDEO COMPLETO SUL CANALE</span>
          </div>
          <Audio src={staticFile('iceage/pl/narration_pl.wav')} trimBefore={Math.round(S.a * fps)} volume={(f) => fade(f, 0.05, 0.25)} />
          {mus && <Audio src={staticFile(`iceage/audio/${mus.file}.wav`)} loop trimBefore={Math.round(Math.max(0, S.a - mus.from) * fps)} volume={(f) => mus.vol * fade(f, 0.8, 1.2)} />}
          {SFX.map((s, i) => {
            const e = TT.find((x) => `${x.chapter}.${x.n}` === s.key);
            const at = e ? e.start - LEAD + s.at : -1;
            if (at < S.a || at > S.b - 0.5) return null;
            return <Sequence key={`sx${i}`} from={Math.round((at - S.a) * fps)} durationInFrames={Math.round(2 * fps)}><Audio src={staticFile(`iceage/audio/${s.file}.wav`)} volume={s.vol} /></Sequence>;
          })}
        </AbsoluteFill>
      </EpCtx.Provider>
    </LangContext.Provider>
  );
};
