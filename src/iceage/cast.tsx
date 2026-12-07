// Прослойка (12-04): прежние вызовы персонажей глав 1–5 (Cat, Bison, DireWolf, Camel, Sloth, Glyptodont, Person, Horse)
// рисуют новых зверей, нарисованных кодом. Масштаб прежний: 1 ≈ 250 px на метр, земля y = 0, все смотрят вправо.
// Ходьба: walk > 0 — шаг с неподвижными стопами, тело само уходит вперёд на bx (сцене двигать зверя не нужно).
// walkFor — сколько секунд идти (потом стоп). Кадры на двойках.
import React from 'react';
import {Smilo, SmiloPose, standLegs, walkGait} from './smilo';
import {Quad, quadGait, quadStand, QuadPose, Species} from './quad';
import {LION} from './lion';
import {POPULATOR} from './populator';
import {BISON} from './bison';
import {DIRE_WOLF} from './wolf';
import {CAMEL} from './camel';
import {HORSE} from './horse';
import {BEAR} from './bear';
import {BearRearArt} from './bear_rear';
import {SlothArt, SLOTH_REST} from './sloth';
import {GlyptoArt, glyptoGait} from './glyptodont';
import {Human, humanGait, humanStand, HOLD} from './human';
import {View} from './views';
import {SmiloView} from './smilo_views';
import {QuadView} from './quad_views';
import {HumanView} from './human_views';
// view — ракурс (12-04): side (по умолчанию), q3f, front, q3b, back. В 3/4 шаг тот же, тело уходит на bx·0,66; анфас и спина — без шага.

export type CatKind = 'fatalis' | 'populator' | 'lion' | 'gracilis';
export type CatPose = {walk?: number; run?: number; crouch?: number; gape?: number; pitch?: number; look?: number; blink?: boolean; stuck?: number; eyeGlow?: boolean; shadowOnly?: boolean};

const tw = (f: number) => (f - (f % 2)) / 30;
const blinkAt = (f: number, seed = 0) => ((f + seed * 37) % 110) < 4;
// масштаб кодового зверя к прежнему: высота в холке (м) × 250 / высота холки в единицах рига
const K = {fatalis: 0.40, gracilis: 0.32, populator: 0.48, lion: 0.53, bison: 0.77, wolf: 0.33, camel: 0.86, horse: 0.62, sloth: 0.78, glypto: 0.59, bear: 0.62, bearRear: 0.65};

// подсветка части тела: пунктирное кольцо (в единицах рига смилодона)
const HI: Record<string, [number, number, number, number]> = {legs: [-180, -150, 420, 170], front: [110, -260, 130, 270], neck: [300, -520, 120, 130], tail: [-575, -430, 80, 70]};
const Hi: React.FC<{k: string | null | undefined}> = ({k}) => {
  if (!k || !HI[k]) return null;
  const [x, y, rx, ry] = HI[k];
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#ffe27a" fillOpacity={0.12} stroke="#ffe27a" strokeWidth={10} strokeDasharray="34 18" />;
};

const furFilter = (fur?: string) => (fur ? (fur === '#888888' ? 'grayscale(1) brightness(0.9)' : 'saturate(0.55) brightness(0.8)') : undefined);

export const Cat: React.FC<{id: string; kind?: CatKind; f?: number; pose?: CatPose; hi?: 'legs' | 'neck' | 'tail' | 'front' | null; fur?: string; walkFor?: number; view?: View}> = ({id, kind = 'fatalis', f = 0, pose = {}, hi = null, fur, walkFor = 99, view = 'side'}) => {
  const {walk = 0, run = 0, crouch = 0, gape = 0, pitch = 0, look = 0} = pose;
  const tau = Math.min(tw(f), walkFor);
  const moving = walk > 0 || run > 0;
  const blink = pose.blink ?? blinkAt(f, id.length);
  const sc = K[kind];
  let bx = 0, node: React.ReactNode;
  if (kind === 'fatalis' || kind === 'gracilis') {
    const g = moving ? walkGait(tau, run > 0 ? 0.75 : 1.4, run > 0 ? 440 : 300) : {bx: 0, dy: 0, legs: standLegs()};
    bx = g.bx;
    const p: SmiloPose = {dy: g.dy + crouch * 90, head: -look * 7 + (moving ? Math.sin(tau * 9) * 1.5 : 0), jaw: gape, blink, tail: moving ? Math.sin(tau * 4.5) * 4 : 0, pitch: pitch + crouch * 4, legs: g.legs};
    node = view === 'side' ? <Smilo p={p} id={id} /> : <SmiloView view={view} id={id} p={{blink, jaw: gape, head: -look * 7, legs: g.legs, dy: g.dy + crouch * 90}} />;
  } else {
    const sp: Species = kind === 'lion' ? LION : POPULATOR;
    const g = moving ? quadGait(sp, tau, run > 0 ? 1.9 : 1) : {bx: 0, dy: 0, legs: quadStand(sp), T: sp.gait.T};
    bx = g.bx;
    const p: QuadPose = {dy: g.dy + crouch * 90, head: -look * 7, jaw: gape, blink, tail: moving ? Math.sin(tau * 4.5) * 4 : 0, pitch: pitch + crouch * 4, legs: g.legs};
    node = view === 'side' ? <Quad sp={sp} p={p} id={id} /> : <QuadView kind={kind === 'lion' ? 'lion' : 'populator'} view={view} id={id} p={{blink, legs: g.legs, dy: p.dy}} />;
  }
  if (view !== 'side') bx = view === 'q3f' || view === 'q3b' ? bx * 0.66 : 0;
  return (
    <g transform={`translate(${bx * sc} 0) scale(${sc})`} style={{filter: furFilter(fur)}}>
      {node}
      <Hi k={hi} />
    </g>
  );
};

// общий четвероногий на quad-риге
const QuadActor: React.FC<{sp: Species; k: number; id: string; f: number; walk: number; walkFor?: number; head?: number; jaw?: number; pitch?: number; c?: string; view?: View}> = ({sp, k, id, f, walk, walkFor = 99, head = 0, jaw = 0, pitch = 0, c, view = 'side'}) => {
  const tau = Math.min(tw(f), walkFor);
  const g = walk > 0 ? quadGait(sp, tau) : {bx: 0, dy: 0, legs: quadStand(sp), T: sp.gait.T};
  const p: QuadPose = {dy: g.dy, head: head + (walk > 0 ? Math.sin(tau * 8) * 2 : 0), jaw, blink: blinkAt(f, id.length), tail: Math.sin(tau * 3) * 4, pitch, legs: g.legs};
  const vbx = view === 'side' ? g.bx : view === 'q3f' || view === 'q3b' ? g.bx * 0.66 : 0;
  return <g transform={`translate(${vbx * k} 0) scale(${k})`} style={{filter: c ? 'saturate(0.6) brightness(0.8)' : undefined}}>{view === 'side' ? <Quad sp={sp} p={p} id={id} /> : <QuadView kind={sp.id} view={view} id={id} p={{blink: p.blink, legs: g.legs, dy: g.dy}} />}</g>;
};

export const Bison: React.FC<{id: string; f?: number; walk?: number; pull?: number; bellow?: number; walkFor?: number; view?: View}> = ({id, f = 0, walk = 0, pull = 0, bellow = 0, walkFor, view}) => {
  const t = tw(f);
  const head = Math.sin(t * 5) * 8 * pull - bellow * 12;
  const jaw = bellow * (0.55 + 0.25 * Math.sin(t * 3));
  const pitch = Math.sin(t * 4) * 3 * pull;
  return <QuadActor sp={BISON} k={K.bison} id={id} f={f} walk={walk} walkFor={walkFor} head={head} jaw={jaw} pitch={pitch} view={view} />;
};
export const DireWolf: React.FC<{id: string; f?: number; walk?: number; howl?: number; c?: string; view?: View}> = ({id, f = 0, walk = 0, howl = 0, c, view}) => (
  <QuadActor sp={DIRE_WOLF} k={K.wolf} id={id} f={f} walk={walk} head={-howl * 30} jaw={howl * 0.6} c={c && c !== '#8a7a66' ? c : undefined} view={view} />
);
export const Camel: React.FC<{id: string; f?: number; walk?: number; view?: View}> = ({id, f = 0, walk = 0, view}) => <QuadActor sp={CAMEL} k={K.camel} id={id} f={f} walk={walk} view={view} />;
export const Horse: React.FC<{id: string; f?: number; walk?: number; view?: View}> = ({id, f = 0, walk = 0, view}) => <QuadActor sp={HORSE} k={K.horse} id={id} f={f} walk={walk} view={view} />;
export const Bear: React.FC<{id: string; f?: number; walk?: number; walkFor?: number; jaw?: number; head?: number; view?: View}> = ({id, f = 0, walk = 0, walkFor, jaw = 0, head = 0, view}) => (
  <QuadActor sp={BEAR} k={K.bear} id={id} f={f} walk={walk} walkFor={walkFor} head={head} jaw={jaw} view={view} />
);
export const BearRear: React.FC<{id: string; f?: number; roar?: number}> = ({f = 0, roar = 0.6}) => {
  const t = tw(f);
  return (
    <g transform={`scale(${K.bearRear})`}>
      <BearRearArt
        p={{
          blink: blinkAt(f, 9),
          head: Math.sin(t * 1.6) * 2.5 - roar * 3,
          jaw: roar * (0.7 + 0.3 * Math.sin(t * 4)),
          armN: Math.sin(t * 2.2) * 5,
          armF: -Math.sin(t * 2.0 + 0.8) * 6,
        }}
      />
    </g>
  );
};
export const Sloth: React.FC<{id: string; f?: number}> = ({f = 0}) => {
  const t = tw(f);
  return <g transform={`scale(${K.sloth})`}><SlothArt p={{...SLOTH_REST, blink: blinkAt(f, 3), head: Math.sin(t * 0.8) * 3}} /></g>;
};
export const Glyptodont: React.FC<{id: string; f?: number; walk?: number}> = ({f = 0, walk = 0}) => {
  const tau = tw(f), g = glyptoGait(walk > 0 ? tau : 0, walk > 0);
  return <g transform={`translate(${g.bx * 0.5307 * K.glypto} 0) scale(${K.glypto})`}><GlyptoArt p={{...g.p, blink: blinkAt(f, 5)}} /></g>;
};

// человек-путник; h — рост в пикселях (прежний Person: 437 = 1,75 м)
export const Person: React.FC<{id: string; h?: number; back?: boolean; c?: string; f?: number; walk?: number; arm?: number; view?: View}> = ({id, h = 437, f = 0, walk = 0, view = 'side'}) => {
  const k = h / 1700, t = tw(f), blink = blinkAt(f, 7);
  if (view !== 'side') return <g transform={`scale(${k})`}><HumanView view={view} id={id} p={{blink, head: Math.sin(t * 0.7) * 2}} /></g>;
  if (walk > 0) {
    const g = humanGait(t);
    const cyc = (t / g.T) * Math.PI * 2;
    return <g transform={`translate(${g.bx * k} 0) scale(${k})`}><Human id={id} p={{dy: g.dy, lean: g.lean, head: Math.sin(cyc * 2) * 1.2, blink, n: g.n, f: g.f, armN: {hold: [HOLD[0], HOLD[1] + g.dy * 0.3]}, armF: {swing: 12 + g.swing, bend: 8 + Math.max(0, g.swing) * 0.8}}} /></g>;
  }
  const s = humanStand();
  return <g transform={`scale(${k})`}><Human id={id} p={{dy: 0, lean: 0, head: Math.sin(t * 0.7) * 2, blink, n: s.n, f: s.f, armN: {hold: HOLD}, armF: {swing: 12, bend: 8}}} /></g>;
};
