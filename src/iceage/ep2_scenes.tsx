// Многослойные 2.5D-сцены для выпуска №2 (Arctodus simus).
// Строгое правило: кодовые животные и люди ставятся ТОЛЬКО на векторные локации (WorldStage).
// Сгенерированные фоны B1–B5 используются ТОЛЬКО чистыми через PhotoCard (без животных и людей).
import React from 'react';
import {Easing} from 'remotion';
import {P, BG, Grade, Fog, k01} from './scenes';
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
import {
  BeringiaBG, BeringiaFG,
  NightTundraBG, NightTundraFG,
  YukonCanyonBG, YukonCanyonFG,
  BearCaveBG, BearCaveFG,
  BerryTaigaBG, BerryTaigaFG,
  CloudForestBG, CloudForestFG,
} from './bgs_ep2';
import {PampasBG, HuntBG, MuseumBG} from './bgs_code';
import {WoodlandBG, AndesBG, Soarers} from './bgs_new';
import {Bear, BearRear, Cat, CatKind, CatPose, Bison, DireWolf, Horse, Camel, Person} from './cast';
import {View} from './views';
import {Snow, DustMotes} from './ep2_gfx';

export type VecLoc =
  | 'BERINGIA'
  | 'BERINGIA_DAY'
  | 'NTUNDRA'
  | 'YUKON'
  | 'BCAVE'
  | 'BCAVE_PLAIN'
  | 'TAIGA'
  | 'CLOUD'
  | 'PAMPAS'
  | 'OAK'
  | 'FORD'
  | 'HUNT'
  | 'MUSEUM';

const LOC_BG: Record<VecLoc, () => React.ReactNode> = {
  BERINGIA: () => <BeringiaBG mood="dusk" />,
  BERINGIA_DAY: () => <BeringiaBG mood="day" />,
  NTUNDRA: () => <NightTundraBG />,
  YUKON: () => <YukonCanyonBG />,
  BCAVE: () => <BearCaveBG claws />,
  BCAVE_PLAIN: () => <BearCaveBG claws={false} />,
  TAIGA: () => <BerryTaigaBG />,
  CLOUD: () => <CloudForestBG />,
  PAMPAS: () => <PampasBG />,
  OAK: () => <WoodlandBG />,
  FORD: () => <AndesBG />,
  HUNT: () => <HuntBG />,
  MUSEUM: () => <MuseumBG />,
};

const LOC_FG: Partial<Record<VecLoc, () => React.ReactNode>> = {
  BERINGIA: () => <BeringiaFG mood="dusk" />,
  BERINGIA_DAY: () => <BeringiaFG mood="day" />,
  NTUNDRA: () => <NightTundraFG />,
  YUKON: () => <YukonCanyonFG />,
  BCAVE: () => <BearCaveFG />,
  BCAVE_PLAIN: () => <BearCaveFG />,
  TAIGA: () => <BerryTaigaFG />,
  CLOUD: () => <CloudForestFG />,
};

/* ----- 1. Многослойная 2.5D-сцена с параллаксом (ТОЛЬКО векторные локации) ----- */
export const WorldStage: React.FC<
  P & {
    loc: VecLoc;
    zoom?: [number, number];
    panX?: [number, number];
    panY?: [number, number];
    cx?: number;
    cy?: number;
    shake?: number;
    grade?: 'warm' | 'night' | 'dusty' | 'fresh' | 'none';
    snow?: boolean;
    dust?: boolean;
    birds?: boolean;
    mist?: number;
    fg?: boolean;
    children?: React.ReactNode;
  }
> = ({
  f, t, d, loc,
  zoom = [1.0, 1.07],
  panX = [0, 0],
  panY = [0, 0],
  cx = 960,
  cy = 640,
  shake = 0,
  grade = 'none',
  snow = false,
  dust = false,
  birds = false,
  mist = 0,
  fg = true,
  children,
}) => {
  const k = k01(t, 0, Math.max(0.5, d), Easing.inOut(Easing.quad));
  const z = lerp(zoom[0], zoom[1], k);
  const px = lerp(panX[0], panX[1], k);
  const py = lerp(panY[0], panY[1], k);
  const sx = shake > 0 ? Math.sin(f * 2.1) * shake * 11 : 0;
  const sy = shake > 0 ? Math.cos(f * 2.9) * shake * 8 : 0;

  // 2.5D-параллакс: фон движется мягче, герои 1×, передний план быстрее (1.35×)
  const bgTx = `translate(${(960 + px * 0.45 + sx * 0.5).toFixed(1)} ${(540 + py * 0.5 + sy * 0.5).toFixed(1)}) scale(${(1 + (z - 1) * 0.72).toFixed(4)}) translate(${-cx} ${-cy + (cy - 540)})`;
  const midTx = `translate(${(960 + px + sx).toFixed(1)} ${(540 + py + sy).toFixed(1)}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy + (cy - 540)})`;
  const fgTx = `translate(${(960 + px * 1.38 + sx * 1.2).toFixed(1)} ${(540 + py * 1.15 + sy * 1.2).toFixed(1)}) scale(${(1 + (z - 1) * 1.25).toFixed(4)}) translate(${-cx} ${-cy + (cy - 540)})`;

  const FgComp = LOC_FG[loc];

  return (
    <g>
      {/* слой 1: дальний и средний фон */}
      <g transform={bgTx}>
        {LOC_BG[loc]()}
        {birds && <Soarers f={f} x={1360} y={160} r={140} s={0.55} c="#4a3830" />}
      </g>

      {/* лёгкая воздушная дымка между фоном и героями */}
      {mist > 0 && <Fog f={f} id={`wm-${loc}`} y0={640} y1={1040} k={mist} />}

      {/* слой 2: персонажи и интерактивные объекты сцены */}
      <g transform={midTx}>{children}</g>

      {/* слой 3: ближний передний план (сугробы, камни, кусты, ели) поверх лап */}
      {fg && FgComp && <g transform={fgTx}>{FgComp()}</g>}

      {/* слой 4: атмосфера и цветокор */}
      {snow && <Snow f={f} />}
      {dust && <DustMotes f={f} />}
      {grade !== 'none' && <Grade id={`wg-${loc}`} g={grade} vig={0.35} f={f} />}
    </g>
  );
};

/* ----- 2. Чистая пейзажная карточка для сгенерированных фонов B1–B5 (БЕЗ животных и людей!) ----- */
export const PhotoCard: React.FC<
  P & {
    bg: string;
    zoom?: [number, number];
    panX?: [number, number];
    panY?: [number, number];
    grade?: 'warm' | 'night' | 'dusty' | 'fresh' | 'none';
    snow?: boolean;
    dust?: boolean;
    mist?: number;
    darken?: number;
  }
> = ({f, t, d, bg, zoom = [1.0, 1.09], panX = [-18, 18], panY = [0, 0], grade = 'none', snow = false, dust = false, mist = 0, darken = 0}) => {
  const k = k01(t, 0, Math.max(0.5, d), Easing.inOut(Easing.quad));
  const z = lerp(zoom[0], zoom[1], k);
  const px = lerp(panX[0], panX[1], k);
  const py = lerp(panY[0], panY[1], k);
  return (
    <g>
      <g transform={`translate(${(960 + px).toFixed(1)} ${(540 + py).toFixed(1)}) scale(${z.toFixed(4)}) translate(-960 -540)`}>
        <BG id={bg} />
      </g>
      {mist > 0 && <Fog f={f} id={`pc-${bg}`} y0={600} y1={1050} k={mist} />}
      {snow && <Snow f={f} />}
      {dust && <DustMotes f={f} />}
      {grade !== 'none' && <Grade id={`pg-${bg}`} g={grade} vig={0.38} f={f} />}
      {darken > 0 && <rect width={1920} height={1080} fill="#0e0c0a" opacity={darken} />}
    </g>
  );
};

/* ----- 3. Персонаж с перспективой по глубине и синхронной контактной тенью ----- */
// Скорость шага (px/сек в масштабе scale=1), согласованная с cast.tsx, чтобы тень никогда не отставала от лап
const WALK_PX_SEC: Record<string, number> = {
  bear: 152,
  cat: 105,
  lion: 140,
  wolf: 115,
  bison: 145,
  horse: 175,
  camel: 155,
  person: 115,
};

const SHADOW_CX: Record<ActorKind, number> = {
  bear: -52,
  bearRear: 10,
  cat: -20,
  lion: -20,
  wolf: -15,
  bison: -30,
  horse: -25,
  camel: -25,
  person: 0,
};

export type Depth = 'far' | 'mid' | 'near';
const DEPTH_CFG: Record<Depth, {y: number; s: number; op: number}> = {
  far: {y: 825, s: 0.56, op: 1},
  mid: {y: 925, s: 0.78, op: 1},
  near: {y: 1015, s: 0.96, op: 1},
};

export type ActorKind = 'bear' | 'bearRear' | 'cat' | 'lion' | 'wolf' | 'bison' | 'horse' | 'camel' | 'person';

const SHADOW_RX: Record<ActorKind, number> = {
  bear: 175,
  bearRear: 135,
  cat: 135,
  lion: 145,
  wolf: 105,
  bison: 165,
  horse: 135,
  camel: 145,
  person: 62,
};

export const Actor: React.FC<{
  kind: ActorKind;
  id: string;
  f: number;
  x: number;
  y?: number;
  depth?: Depth;
  scale?: number;
  dir?: 1 | -1;
  walk?: number;
  walkFor?: number;
  view?: View;
  roar?: number;
  jaw?: number;
  head?: number;
  pose?: CatPose;
  pull?: number;
  bellow?: number;
  howl?: number;
  catKind?: CatKind;
  opacity?: number;
}> = ({
  kind, id, f, x, y, depth = 'mid', scale = 1, dir = 1,
  walk = 0, walkFor = 99, view = 'side',
  roar = 0.65, jaw = 0, head = 0, pose, pull = 0, bellow = 0, howl = 0, catKind = 'fatalis', opacity,
}) => {
  const dc = DEPTH_CFG[depth];
  const yy = y ?? dc.y;
  const sc = dc.s * scale;
  const op = opacity ?? dc.op;

  // синхронное смещение тени при шаге (в локальной системе координат персонажа)
  const tau = Math.min((f - (f % 2)) / 30, walkFor);
  const viewMul = view === 'side' ? 1 : view === 'q3f' || view === 'q3b' ? 0.66 : 0;
  const moving = walk > 0 || (pose?.walk ?? 0) > 0 || (pose?.run ?? 0) > 0;
  const speed = WALK_PX_SEC[kind] ?? 0;
  const shDx = moving ? tau * speed * viewMul : 0;
  const shRx = SHADOW_RX[kind] * (view === 'front' || view === 'back' ? 0.72 : 1);

  const renderChar = () => {
    switch (kind) {
      case 'bear':
        return <Bear id={id} f={f} walk={walk} walkFor={walkFor} jaw={jaw} head={head} view={view} />;
      case 'bearRear':
        return <BearRear id={id} f={f} roar={roar} />;
      case 'cat':
        return <Cat id={id} kind={catKind} f={f} pose={{walk, ...pose}} walkFor={walkFor} view={view} />;
      case 'lion':
        return <Cat id={id} kind="lion" f={f} pose={{walk, ...pose}} walkFor={walkFor} view={view} />;
      case 'wolf':
        return <DireWolf id={id} f={f} walk={walk} howl={howl} view={view} />;
      case 'bison':
        return <Bison id={id} f={f} walk={walk} walkFor={walkFor} pull={pull} bellow={bellow} view={view} />;
      case 'horse':
        return <Horse id={id} f={f} walk={walk} view={view} />;
      case 'camel':
        return <Camel id={id} f={f} walk={walk} view={view} />;
      case 'person':
        return <Person id={id} f={f} walk={walk} view={view} />;
    }
  };

  return (
    <g transform={`translate(${x.toFixed(1)} ${yy.toFixed(1)}) scale(${(dir * sc).toFixed(4)} ${sc.toFixed(4)})`} opacity={op}>
      {/* контактная тень в той же системе координат — всегда под лапами */}
      <ellipse cx={SHADOW_CX[kind] + shDx} cy={6} rx={shRx} ry={18} fill="#18110a" opacity={0.32} />
      {renderChar()}
    </g>
  );
};
