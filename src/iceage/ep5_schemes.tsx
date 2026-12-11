// Ice Age ep5 (lupo terribile), 12-10: схемы кодом в стиле ep5_infog (белый + красный, Inter, тонкие линии).
// HuntTop — охота/стая сверху (prey: окружают добычу; fan: веером вокруг тебя; tree: кружат под деревом);
// BoneDna — кость рассыпается на крошечные фрагменты ДНК; FamilyTree — дерево псовых (name: ветка Aenocyon; last: последний выживший);
// GeneEdit — клетка серого волка → спираль, 20 точек правки; Surrogate — эмбрион → собака-мать → щенки; NewsWorld — новость по миру;
// FilmWolf — «киношный» волк-великан перечёркнут; PonyWolf — метаволк ростом с пони; RunnerBoxer — бегун и боксёр; RivalRow — соперники.
import React from 'react';
import {Easing, staticFile} from 'remotion';
import {SP} from './ep3_kit';
import {SvgImage, IBg, Head, Lab, Num, Draw, Chip, W, RED, MUTE, LINE, k, WolfSil, ManSil} from './ep5_infog';
import {Cat, Bear} from './cast';
import {Quad, quadStand, Species} from './quad';
import {HORSE} from './horse';
import {CAMEL} from './camel';
import {SLOTH} from './sloth_v2';

const WHITE = {filter: 'brightness(0) invert(1)'};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = Easing.inOut(Easing.cubic);
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- волк сверху: тело, голова, хвост; смотрит по углу a (рад) ---------- */
const TopWolf: React.FC<{x: number; y: number; a: number; s?: number; c?: string; o?: number}> = ({x, y, a, s = 1, c = W, o = 1}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((a * 180) / Math.PI).toFixed(1)}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={22} ry={9} fill={c} />
    <ellipse cx={24} cy={0} rx={9} ry={7} fill={c} />
    <path d="M28 -6 L34 -10 L33 -3 Z M28 6 L34 10 L33 3 Z" fill={c} />
    <path d="M-20 0 Q -34 0 -40 4" stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);
const TopBison: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((a * 180) / Math.PI).toFixed(1)})`}>
    <ellipse cx={0} cy={0} rx={70} ry={30} fill={RED} />
    <ellipse cx={58} cy={0} rx={26} ry={24} fill={RED} />
    <path d="M70 -20 Q 86 -30 90 -18 M70 20 Q 86 30 90 18" stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
const You: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={20} fill={RED} />
    <circle r={20 + 26 * ((t * 0.8) % 1)} fill="none" stroke={RED} strokeWidth={2} opacity={1 - ((t * 0.8) % 1)} />
    <Lab x={0} y={-40} s={26} c={W} a="middle">TU</Lab>
  </g>
);

/* земля сверху: редкие штрихи травы, чтобы было ощущение поля */
const Field: React.FC = () => (
  <g opacity={0.22}>
    {Array.from({length: 140}, (_, i) => {
      const x = 80 + rnd(i) * 1760, y = 230 + rnd(i + 500) * 800;
      return <path key={i} d={`M${x.toFixed(0)} ${y.toFixed(0)} l6 -14 M${(x + 8).toFixed(0)} ${y.toFixed(0)} l2 -16 M${(x + 14).toFixed(0)} ${y.toFixed(0)} l-4 -12`} stroke={W} strokeWidth={1.6} strokeLinecap="round" />;
    })}
  </g>
);

export const HuntTop: React.FC<SP & {mode?: 'prey' | 'fan' | 'tree'; title?: string}> = ({t, d, mode = 'prey', title}) => {
  const N = mode === 'tree' ? 6 : mode === 'fan' ? 7 : 10;
  const C = mode === 'prey' ? {x: 1060 + 60 * k(t, 0, d, Easing.linear), y: 620} : mode === 'fan' ? {x: 960, y: 760} : {x: 960, y: 630};
  const heads = mode === 'prey' ? 'CIRCONDANO · STANCANO · AFFERRANO' : mode === 'fan' ? 'IL BRANCO SI APRE A VENTAGLIO' : 'I LUPI NON SI ARRAMPICANO';
  const wolves = Array.from({length: N}, (_, i) => {
    let x: number, y: number, a: number;
    if (mode === 'prey') {
      // старт: группа слева; затем расходятся по кольцу; в конце кольцо сжимается
      const sx = 260 + rnd(i) * 220, sy = 520 + rnd(i + 9) * 220;
      const ang = (i / N) * Math.PI * 2 + 0.3;
      const u = k(t, 0.6 + i * 0.12, 3.4 + i * 0.12, ease), shrink = k(t, d - 3.2, d - 1.0, ease);
      const r = lerp(260, 120, shrink);
      const ex = C.x + Math.cos(ang) * r, ey = C.y + Math.sin(ang) * r * 0.8;
      x = lerp(sx, ex, u) + Math.sin(t * 3 + i) * 4; y = lerp(sy, ey, u) + Math.cos(t * 2.6 + i) * 4;
      a = u < 0.95 ? Math.atan2(ey - sy, ex - sx) : Math.atan2(C.y - y, C.x - x);
    } else if (mode === 'fan') {
      const sx = 960 + (i - (N - 1) / 2) * 40, sy = 330 + rnd(i) * 40;
      const ang = Math.PI * (1.05 + (i / (N - 1)) * 0.9);   // дуга сверху вокруг тебя
      const u = k(t, 1.0 + Math.abs(i - (N - 1) / 2) * 0.15, 4.6, ease);
      const ex = C.x + Math.cos(ang) * 360, ey = C.y + Math.sin(ang) * 330;
      x = lerp(sx, ex, u); y = lerp(sy, ey, u);
      a = u < 0.95 ? Math.atan2(ey - sy, ex - sx) : Math.atan2(C.y - y, C.x - x);
    } else {
      const ang = (i / N) * Math.PI * 2 + t * 0.55;
      x = C.x + Math.cos(ang) * 230; y = C.y + Math.sin(ang) * 190;
      a = ang + Math.PI / 2;
    }
    return {x, y, a};
  });
  return (
    <g>
      <IBg dim={0.18} />
      <Field />
      <Head t={t} text={title ?? heads} />
      {mode === 'prey' && <g>
        {/* следы-пунктиры от группы к кольцу */}
        {wolves.map((w, i) => <path key={`tr${i}`} d={`M${(260 + rnd(i) * 220).toFixed(0)} ${(520 + rnd(i + 9) * 220).toFixed(0)} L${w.x.toFixed(0)} ${w.y.toFixed(0)}`} stroke={W} strokeWidth={1.5} strokeDasharray="4 10" opacity={0.35 * k(t, 0.8, 1.4)} fill="none" />)}
        <TopBison x={C.x} y={C.y} a={0} />
        <Lab x={C.x} y={C.y - 84} s={24} c={RED} a="middle" o={k(t, 0.3, 0.8)}>PREDA</Lab>
        <Chip x={150} y={960} text="ZAMPE E COLLO · TUTTI INSIEME" o={k(t, d - 2.2, d - 1.8)} />
      </g>}
      {mode === 'fan' && <g>
        <You x={C.x} y={C.y} t={t} />
        {/* дуга окружения + куда двигаться: шаг назад к скале */}
        <path d={`M ${C.x - 380} ${C.y + 20} A 370 330 0 0 1 ${C.x + 380} ${C.y + 20}`} fill="none" stroke={RED} strokeWidth={3} strokeDasharray="8 12" opacity={k(t, 3.6, 4.4)} />
        <Draw d={`M ${C.x} ${C.y + 30} L ${C.x} ${C.y + 160}`} p={k(t, 5.0, 6.0)} c={W} w={4} />
        <path d={`M ${C.x - 14} ${C.y + 140} L ${C.x} ${C.y + 166} L ${C.x + 14} ${C.y + 140}`} stroke={W} strokeWidth={4} fill="none" opacity={k(t, 5.8, 6.0)} />
        <Chip x={150} y={960} text="MUOVITI · SENZA CORRERE" o={k(t, 5.4, 5.8)} />
      </g>}
      {mode === 'tree' && <g>
        <circle cx={C.x} cy={C.y} r={130} fill="rgba(255,255,255,0.06)" stroke={W} strokeWidth={2.5} strokeDasharray="10 10" />
        <Lab x={C.x} y={C.y + 58} s={22} a="middle">ALBERO</Lab>
        <You x={C.x} y={C.y + 8} t={t} />
      </g>}
      {wolves.map((w, i) => <TopWolf key={i} x={w.x} y={w.y} a={w.a} o={k(t, 0.1 + i * 0.05, 0.5 + i * 0.05)} />)}
    </g>
  );
};

/* ---------- кость → фрагменты ДНК ---------- */
const BONE = 'M -300 -40 C -360 -100 -420 -40 -380 0 C -420 40 -360 100 -300 40 L 300 40 C 360 100 420 40 380 0 C 420 -40 360 -100 300 -40 Z';
const Frag: React.FC<{len: number}> = ({len}) => {
  const pts = Array.from({length: 9}, (_, i) => i / 8);
  const a = pts.map((u) => `${(u * len - len / 2).toFixed(1)} ${(Math.sin(u * Math.PI * 2) * 7).toFixed(1)}`).join(' L');
  const b = pts.map((u) => `${(u * len - len / 2).toFixed(1)} ${(-Math.sin(u * Math.PI * 2) * 7).toFixed(1)}`).join(' L');
  return <g><path d={`M${a}`} stroke={W} strokeWidth={2.5} fill="none" /><path d={`M${b}`} stroke={RED} strokeWidth={2.5} fill="none" /></g>;
};
export const BoneDna: React.FC<SP> = ({t}) => {
  const crack = k(t, 0.8, 1.4), fly = k(t, 1.2, 3.6, Easing.out(Easing.cubic));
  return (
    <g>
      <IBg />
      <Head t={t} text="IL DNA ANTICO SI ROMPE" />
      <g transform="translate(960 560)">
        <path d={BONE} fill="rgba(255,255,255,0.08)" stroke={W} strokeWidth={4} opacity={1 - 0.6 * fly} />
        <Draw d="M -120 -40 L -80 -5 L -110 20 L -70 40" p={crack} c={RED} w={3} />
        <Draw d="M 140 -40 L 110 0 L 150 40" p={crack} c={RED} w={3} />
        {Array.from({length: 34}, (_, i) => {
          const ang = rnd(i) * Math.PI * 2, dist = 120 + rnd(i + 40) * 520;
          const x = Math.cos(ang) * dist * fly, y = Math.sin(ang) * dist * 0.55 * fly;
          return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(rnd(i + 80) * 360 + t * 20 * (rnd(i) - 0.5)).toFixed(1)})`} opacity={k(t, 1.2, 1.5) * (1 - 0.5 * k(t, 3.5, 5))}>
            <Frag len={24 + rnd(i + 7) * 30} />
          </g>;
        })}
      </g>
      <Lab x={960} y={940} s={26} c={W} a="middle" o={k(t, 2.4, 2.9)}>FRAMMENTI MINUSCOLI</Lab>
    </g>
  );
};

/* ---------- дерево псовых (гравированные тонкие линии) ---------- */
export const FamilyTree: React.FC<SP & {mode?: 'name' | 'last'}> = ({t, mode = 'name'}) => {
  const X0 = 200, X1 = 1480, Y0 = 600;
  const xOf = (ma: number) => X1 - (ma / 12) * (X1 - X0);
  const p = (a: number) => k(t, a, a + 0.9, ease);
  // ветви: [от Ma, y-конец, подпись, красная?, конец Ma (0 = до сегодня)]
  const branches: [number, number, string, boolean, number][] = [
    [11, 300, 'VOLPI', false, 0],
    [5.7, 860, 'AENOCYON', true, mode === 'last' ? 0.013 : 0.013],
    [3.5, 480, 'SCIACALLI', false, 0],
    [1.2, 520, 'COYOTE', false, 0],
    [0.9, 690, 'LUPI GRIGI · CANI', false, 0],
  ];
  return (
    <g>
      <IBg />
      <Head t={t} text={mode === 'name' ? 'UN NUOVO NOME' : "L'ULTIMO DI UNA FAMIGLIA ANTICA"} />
      <g opacity={k(t, 0.1, 0.5)}>
        <line x1={X0} y1={960} x2={X1} y2={960} stroke={LINE} strokeWidth={2} />
        {[12, 9, 6, 3, 0].map((m) => <g key={m}><line x1={xOf(m)} y1={952} x2={xOf(m)} y2={968} stroke={LINE} strokeWidth={2} />
          <Lab x={xOf(m)} y={1005} s={20} a="middle">{m === 0 ? 'OGGI' : `${m} MLN`}</Lab></g>)}
      </g>
      <Draw d={`M ${X0 - 40} ${Y0} L ${xOf(0.9)} ${Y0}`} p={p(0.1)} w={4} />
      {branches.map(([ma, y, lab, red, end], i) => {
        const xs = xOf(ma), xe = end ? xOf(end) : X1;
        const lit = red && mode === 'name' ? k(t, 1.4, 2.0) : red ? 1 : 0;
        const c = red ? (mode === 'name' ? `rgba(227,32,27,${0.35 + 0.65 * lit})` : RED) : W;
        const xc = Math.min(xs + 130, xe - 4);   // поздние ветки: изгиб не заходит за конец линии (иначе линия возвращается назад под подпись)
        const path = `M ${xs} ${Y0} C ${xs + 0.55 * (xc - xs)} ${Y0} ${xs + 0.4 * (xc - xs)} ${y} ${xc} ${y} L ${xe} ${y}`;
        return <g key={i}>
          <Draw d={path} p={p(0.3 + i * 0.15)} c={c} w={red ? 6 : 3} />
          {!(red && mode === 'name') && <Lab x={red ? xe - 10 : xe + 22} y={red ? y - 18 : y + 8} s={red ? 30 : 22} c={red ? RED : MUTE} a={red ? 'end' : 'start'} o={k(t, 1.0 + i * 0.15, 1.4 + i * 0.15)}>{lab}</Lab>}
        </g>;
      })}
      {mode === 'name' && <g>
        <Lab x={xOf(5.7) + 150} y={912} s={26} o={k(t, 1.8, 2.2)}>CANIS DIRUS</Lab>
        <line x1={xOf(5.7) + 146} y1={903} x2={xOf(5.7) + 146 + 260 * k(t, 2.2, 2.6)} y2={903} stroke={RED} strokeWidth={4} />
        <Num x={xOf(5.7) + 150} y={815} s={84} c={W} o={k(t, 2.3, 2.7)}>Aenocyon</Num>
      </g>}
      {mode === 'last' && <g>
        {/* отмершие боковые веточки старой ветви, последняя — dirus, обрывается 13 000 лет назад */}
        {[4.6, 3.4, 2.2].map((ma, i) => {
          const x = xOf(ma), y2 = 860 - 70 - i * 10;
          return <g key={i} opacity={k(t, 0.9 + i * 0.3, 1.3 + i * 0.3)}>
            <path d={`M ${x} 860 Q ${x + 30} ${y2} ${x + 140} ${y2}`} stroke={RED} strokeWidth={2.5} fill="none" strokeDasharray="5 8" />
            <g transform={`translate(${x + 150} ${y2})`} stroke={RED} strokeWidth={4} strokeLinecap="round"><line x1={-9} y1={-9} x2={9} y2={9} /><line x1={-9} y1={9} x2={9} y2={-9} /></g>
          </g>;
        })}
        <g transform={`translate(${xOf(0.013) + 14} 860)`} opacity={k(t, 2.2, 2.5)} stroke={RED} strokeWidth={6} strokeLinecap="round"><line x1={-14} y1={-14} x2={14} y2={14} /><line x1={-14} y1={14} x2={14} y2={-14} /></g>
        <Lab x={xOf(0.013)} y={920} s={22} c={W} a="end" o={k(t, 2.3, 2.7)}>13.000 ANNI FA</Lab>
      </g>}
    </g>
  );
};

/* ---------- правка генома: клетка → спираль, 20 точек ---------- */
export const GeneEdit: React.FC<SP> = ({t, d}) => {
  const cell = 1 - k(t, 1.4, 2.2), hel = k(t, 1.6, 2.6);
  const X0 = 260, X1 = 1660, Y = 560, A = 90;
  const pts = Array.from({length: 121}, (_, i) => i / 120);
  const s1 = pts.map((u) => `${(X0 + u * (X1 - X0)).toFixed(1)} ${(Y + Math.sin(u * Math.PI * 9 + t * 0.6) * A).toFixed(1)}`).join(' L');
  const s2 = pts.map((u) => `${(X0 + u * (X1 - X0)).toFixed(1)} ${(Y - Math.sin(u * Math.PI * 9 + t * 0.6) * A).toFixed(1)}`).join(' L');
  const dots = Array.from({length: 20}, (_, i) => 0.04 + rnd(i + 3) * 0.92).sort();
  const groups = ['DIMENSIONI', 'CRANIO', 'DENTI', 'PELLICCIA'];
  return (
    <g>
      <IBg />
      <Head t={t} text="CELLULE DI UN LUPO GRIGIO VIVO" />
      {cell > 0 && <g opacity={cell} transform={`translate(960 560) scale(${1 + 2 * (1 - cell)})`}>
        <circle r={190} fill="rgba(255,255,255,0.06)" stroke={W} strokeWidth={3} />
        <circle r={70} fill="rgba(227,32,27,0.25)" stroke={RED} strokeWidth={3} />
        <Lab x={0} y={250} s={24} a="middle" c={W}>CELLULA</Lab>
      </g>}
      {hel > 0 && <g opacity={hel}>
        {pts.filter((_, i) => i % 4 === 0).map((u, i) => {
          const x = X0 + u * (X1 - X0), y = Math.sin(u * Math.PI * 9 + t * 0.6) * A;
          return <line key={i} x1={x} y1={Y + y} x2={x} y2={Y - y} stroke={LINE} strokeWidth={2} />;
        })}
        <path d={`M${s1}`} stroke={W} strokeWidth={4} fill="none" />
        <path d={`M${s2}`} stroke={W} strokeWidth={4} fill="none" opacity={0.6} />
        {dots.map((u, i) => {
          const at = 2.8 + i * 0.16, x = X0 + u * (X1 - X0), y = Y + Math.sin(u * Math.PI * 9 + t * 0.6) * A, o = k(t, at, at + 0.25);
          return <g key={i} opacity={o}><circle cx={x} cy={y} r={11} fill={RED} /><circle cx={x} cy={y} r={11 + 16 * (1 - o)} fill="none" stroke={RED} strokeWidth={2} /></g>;
        })}
        <Num x={X0} y={330} s={110} o={k(t, 2.8, 3.1)}>{Math.round(20 * k(t, 2.8, 2.8 + 20 * 0.16, Easing.linear))}<tspan dx={14} fontSize={44} fill={RED}>PUNTI</tspan></Num>
        <Num x={X1} y={330} s={110} a="end" o={k(t, 6.4, 6.8)}>14<tspan dx={14} fontSize={44} fill={MUTE}>GENI</tspan></Num>
        {groups.map((g, i) => <Lab key={g} x={X0 + (i + 0.5) * ((X1 - X0) / 4)} y={800} s={26} c={W} a="middle" o={k(t, Math.min(d - 3, 7.5) + i * 0.5, Math.min(d - 3, 7.5) + i * 0.5 + 0.4)}>{g}</Lab>)}
      </g>}
    </g>
  );
};

/* ---------- эмбрион → собака-мать → щенки ---------- */
export const Surrogate: React.FC<SP> = ({t}) => {
  const Y = 600;
  return (
    <g>
      <IBg />
      <Head t={t} text="MADRI SURROGATE" />
      <g opacity={k(t, 0.2, 0.6)} transform={`translate(420 ${Y})`}>
        <circle r={90} fill="rgba(255,255,255,0.07)" stroke={W} strokeWidth={3} />
        {[[-24, -18], [22, -20], [-20, 22], [24, 20], [0, 0]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={24} fill="none" stroke={W} strokeWidth={2.5} />)}
        <Lab x={0} y={150} s={24} a="middle" c={W}>EMBRIONE</Lab>
      </g>
      <Draw d={`M 560 ${Y} L 700 ${Y}`} p={k(t, 0.9, 1.4)} c={RED} w={4} />
      <path d={`M 686 ${Y - 14} L 704 ${Y} L 686 ${Y + 14}`} stroke={RED} strokeWidth={4} fill="none" opacity={k(t, 1.3, 1.4)} />
      <g opacity={k(t, 1.2, 1.8)}>
        <WolfSil x={960} gy={Y + 120} back={0.6} pxm={330} t={t} id="sg-dog" o={0.9} />
        <Lab x={960} y={Y + 180} s={24} a="middle" c={W}>CANE DOMESTICO</Lab>
      </g>
      <Draw d={`M 1240 ${Y} L 1380 ${Y}`} p={k(t, 2.4, 2.9)} c={RED} w={4} />
      <path d={`M 1366 ${Y - 14} L 1384 ${Y} L 1366 ${Y + 14}`} stroke={RED} strokeWidth={4} fill="none" opacity={k(t, 2.8, 2.9)} />
      <g opacity={k(t, 2.8, 3.4)}>
        <WolfSil x={1520} gy={Y + 120} back={0.26} pxm={330} t={t + 1} id="sg-p1" />
        <WolfSil x={1660} gy={Y + 120} back={0.26} pxm={330} t={t + 2} id="sg-p2" />
        <Lab x={1590} y={Y + 180} s={24} a="middle" c={RED}>CUCCIOLI</Lab>
      </g>
    </g>
  );
};

/* ---------- новость по миру: ночная карта из точек-городов, вспышки расходятся от Далласа ---------- */
const CITIES: [number, number][] = [[-96.8, 32.8], [-74, 40.7], [-87.6, 41.9], [-118.2, 34], [-122.4, 37.8], [-79.4, 43.7], [-73.6, 45.5], [-99.1, 19.4], [-80.2, 25.8], [-84.4, 33.7], [-104.9, 39.7], [-122.3, 47.6],
  [-46.6, -23.5], [-43.2, -22.9], [-58.4, -34.6], [-70.6, -33.4], [-77, -12], [-74.1, 4.7], [-66.9, 10.5], [-0.1, 51.5], [2.35, 48.85], [12.5, 41.9], [9.2, 45.5], [14.3, 40.85], [13.4, 52.5],
  [-3.7, 40.4], [2.2, 41.4], [4.9, 52.4], [16.4, 48.2], [21, 52.2], [18.1, 59.3], [10.75, 59.9], [24.9, 60.2], [37.6, 55.75], [30.5, 50.45], [28.98, 41], [23.7, 38], [31.2, 30], [3.4, 6.5],
  [36.8, -1.3], [28, -26.2], [18.4, -33.9], [55.3, 25.3], [46.7, 24.7], [51.4, 35.7], [72.9, 19.1], [77.2, 28.6], [80.3, 13.1], [88.4, 22.6], [90.4, 23.8], [100.5, 13.75], [106.8, -6.2],
  [103.8, 1.35], [121, 14.6], [114.2, 22.3], [121.5, 31.2], [116.4, 39.9], [126.98, 37.57], [139.7, 35.7], [135.5, 34.7], [151.2, -33.9], [144.96, -37.8], [174.8, -36.85], [-157.9, 21.3]];
export const NewsWorld: React.FC<SP> = ({t}) => {
  const X = (lon: number) => 960 + lon * 4.9, Y = (lat: number) => 600 - lat * 5.6;
  const dist = (a: [number, number]) => Math.hypot(a[0] - CITIES[0][0], (a[1] - CITIES[0][1]) * 1.4);
  return (
    <g>
      <IBg dim={0.14} />
      <Head t={t} text="IN POCHE ORE" />
      {/* сетка широт/долгот */}
      <g opacity={0.25}>
        {[-60, -30, 0, 30, 60].map((la) => <line key={la} x1={X(-180)} y1={Y(la)} x2={X(180)} y2={Y(la)} stroke={LINE} strokeWidth={1} strokeDasharray="3 9" />)}
        {[-150, -90, -30, 30, 90, 150].map((lo) => <line key={lo} x1={X(lo)} y1={Y(75)} x2={X(lo)} y2={Y(-55)} stroke={LINE} strokeWidth={1} strokeDasharray="3 9" />)}
      </g>
      {CITIES.map((c, i) => {
        const at = 0.3 + (dist(c) / 300) * 2.0, o = k(t, at, at + 0.25), ring = Math.max(0, Math.min(1, (t - at) / 0.8));
        return <g key={i} transform={`translate(${X(c[0]).toFixed(1)} ${Y(c[1]).toFixed(1)})`}>
          <circle r={4} fill={W} opacity={0.3} />
          <circle r={i === 0 ? 12 : 7} fill={RED} opacity={o} />
          {ring > 0 && ring < 1 && <circle r={7 + 30 * ring} fill="none" stroke={RED} strokeWidth={2} opacity={1 - ring} />}
        </g>;
      })}
      <g opacity={k(t, 0.2, 0.6)}><rect x={X(CITIES[0][0]) - 62} y={Y(CITIES[0][1]) + 24} width={124} height={34} rx={4} fill="rgba(10,8,6,0.85)" />
        <Lab x={X(CITIES[0][0])} y={Y(CITIES[0][1]) + 48} s={22} c={W} a="middle">TEXAS</Lab></g>
    </g>
  );
};

/* ---------- киношный волк-великан, перечёркнут ---------- */
export const FilmWolf: React.FC<SP> = ({t}) => {
  const GY = 900, x = k(t, 2.0, 2.5);
  return (
    <g>
      <IBg />
      <Head t={t} text="I LUPI GIGANTI DEI FILM" />
      <ManSil x={330} gy={GY} pxm={330} o={0.45} id="fw-man" />
      <WolfSil x={1240} gy={GY} back={1.8} pxm={330} t={t} o={0.85 * k(t, 0.3, 0.9)} id="fw-w" />
      <g stroke={RED} strokeWidth={14} strokeLinecap="round" opacity={x}>
        <line x1={760} y1={300} x2={760 + 820 * x} y2={300 + 560 * x} />
        <line x1={1580} y1={300} x2={1580 - 820 * x} y2={300 + 560 * x} />
      </g>
      <Chip x={150} y={990} text="DIMENTICALI" o={k(t, 2.4, 2.7)} />
    </g>
  );
};

/* ---------- метаволк ростом с пони (выдумка сериала) ---------- */
export const PonyWolf: React.FC<SP> = ({t}) => {
  const GY = 860, pxm = 330;
  return (
    <g>
      <IBg />
      <Head t={t} text="NELLE SERIE TV" />
      <ManSil x={420} gy={GY} pxm={pxm} o={0.35} id="pw-man" />
      <g opacity={0.4 * k(t, 0.3, 0.8)}><rect x={1100 - 0.6 * pxm} y={GY - 1.4 * pxm} width={1.2 * pxm} height={1.4 * pxm} rx={20} fill="none" stroke={W} strokeWidth={3} strokeDasharray="10 10" /></g>
      <Lab x={1100} y={GY - 1.4 * pxm - 24} s={28} c={W} a="middle" o={0.9 * k(t, 0.3, 0.8)}>PONY · 1,4 M</Lab>
      <WolfSil x={1100} gy={GY} back={1.4} pxm={pxm} t={t} o={0.9 * k(t, 1.0, 1.6)} id="pw-w" />
      <Lab x={1100} y={GY + 60} s={26} c={W} a="middle" o={k(t, 1.4, 1.8)}>METALUPO</Lab>
      <Chip x={150} y={990} text="FANTASIA" o={k(t, 2.8, 3.1)} />
    </g>
  );
};

/* ---------- бегун и боксёр ---------- */
export const RunnerBoxer: React.FC<SP> = ({t}) => {
  const GY = 800, pxm = 330;
  return (
    <g>
      <IBg />
      <WolfSil x={600} gy={GY} back={0.66} pxm={pxm} t={t} o={0.6 * k(t, 0.1, 0.6)} id="rb-g" />
      {[0, 1, 2].map((i) => <line key={i} x1={300 - 60 * i} y1={GY - 120 - i * 40} x2={300 - 60 * i - 140 * k(t, 0.5, 1.0)} y2={GY - 120 - i * 40} stroke={W} strokeWidth={3} opacity={0.5} strokeLinecap="round" />)}
      <Lab x={600} y={GY + 70} s={30} c={MUTE} a="middle" o={k(t, 0.4, 0.8)}>CORRIDORE</Lab>
      <Lab x={600} y={GY + 110} s={22} a="middle" o={k(t, 0.5, 0.9)}>LUPO GRIGIO</Lab>
      <WolfSil x={1380} gy={GY} back={0.8} pxm={pxm} t={t + 1} o={k(t, 1.2, 1.7)} id="rb-d" />
      <ellipse cx={1530} cy={GY - 230} rx={120} ry={80} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="14 10" opacity={k(t, 2.0, 2.4)} />
      <Lab x={1380} y={GY + 70} s={30} c={RED} a="middle" o={k(t, 1.6, 2.0)}>PUGILE</Lab>
      <Lab x={1380} y={GY + 110} s={22} c={W} a="middle" o={k(t, 1.7, 2.1)}>LUPO TERRIBILE</Lab>
    </g>
  );
};

/* ---------- соперники на тех же добычах: смилодон, американский лев, короткомордый медведь ---------- */
export const RivalRow: React.FC<SP> = ({t, f}) => {
  const GY = 760;
  const items: [React.ReactNode, number, string][] = [
    [<Cat id="rv-s" kind="fatalis" f={f} />, 430, 'TIGRE DAI DENTI A SCIABOLA'],
    [<Cat id="rv-l" kind="lion" f={f} />, 980, 'LEONE AMERICANO'],
    [<Bear id="rv-b" f={f} />, 1520, 'ORSO DAL MUSO CORTO'],
  ];
  return (
    <g>
      <IBg />
      <Head t={t} text="SULLE STESSE PREDE" />
      <line x1={150} y1={GY} x2={1770} y2={GY} stroke={LINE} strokeWidth={2} />
      {items.map(([node, x, lab], i) => {
        const o = k(t, 0.2 + i * 0.4, 0.7 + i * 0.4);
        return <g key={i} opacity={o}>
          <g transform={`translate(${x} ${GY}) scale(0.62)`} style={WHITE} opacity={0.85}>{node}</g>
          <Lab x={x} y={GY + 60} s={22} c={W} a="middle">{lab}</Lab>
        </g>;
      })}
    </g>
  );
};

/* ---------- фото-экспонат: в тонкой рамке на размытом фоне, лёгкий наезд, подпись и автор ---------- */
// src — путь в public; sw/sh — размер исходника; crop — [x, y, w, h] в пикселях исходника (крупный план)
export const Exhibit: React.FC<SP & {src: string; sw: number; sh: number; crop?: [number, number, number, number]; cap?: string; credit?: string; box?: [number, number]; mute?: boolean}> =
  ({t, d, src, sw, sh, crop, cap, credit, box = [1500, 800], mute}) => {
  const [cx, cy, cw, ch] = crop ?? [0, 0, sw, sh];
  const sc = Math.min(box[0] / cw, box[1] / ch);
  const W = cw * sc, H = ch * sc, x0 = 960 - W / 2, y0 = 520 - H / 2;
  const z = 1 + 0.035 * k(t, 0, Math.max(1, d), Easing.inOut(Easing.sin));
  const o = k(t, 0, 0.35);
  return (
    <g>
      <IBg dim={0.22} />
      <g opacity={o} transform={`translate(960 520) scale(${z.toFixed(4)}) translate(-960 -520)`}>
        <rect x={x0 - 14} y={y0 - 14} width={W + 28} height={H + 28} fill="#f4efe6" style={{filter: 'drop-shadow(0 18px 40px rgba(0,0,0,0.6))'}} />
        <svg x={x0} y={y0} width={W} height={H} viewBox={`${cx} ${cy} ${cw} ${ch}`} preserveAspectRatio="xMidYMid slice">
          <SvgImage href={staticFile(src)} x={0} y={0} width={sw} height={sh} style={mute ? {filter: 'saturate(0.3) brightness(0.8) sepia(0.25)'} : undefined} />
        </svg>
      </g>
      {cap && <g opacity={k(t, 0.4, 0.8)}><Lab x={x0 - 14} y={y0 + H + 70} s={24} c={W_}>{cap}</Lab>
        <line x1={x0 - 14} y1={y0 + H + 88} x2={x0 - 14 + 300 * k(t, 0.5, 1.1)} y2={y0 + H + 88} stroke={RED} strokeWidth={3} /></g>}
      {credit && <text x={1880} y={1055} textAnchor="end" fontFamily="IAE Inter" fontWeight={600} fontSize={16} fill="#fff" opacity={0.5}>{credit}</text>}
    </g>
  );
};
const W_ = W;

/* ---------- позвоночник: суставы с болезнью подсвечиваются ---------- */
export const SpineJoints: React.FC<SP> = ({t}) => {
  const N = 14, X0 = 360, X1 = 1560, Y = 560;
  const sick = [3, 4, 8, 11];
  return (
    <g>
      <IBg />
      <Head t={t} text="STUDIO 2023 · ARTICOLAZIONI MALATE" />
      {Array.from({length: N}, (_, i) => {
        const x = X0 + (i / (N - 1)) * (X1 - X0), y = Y + Math.sin(i * 0.45) * 30, o = k(t, 0.1 + i * 0.05, 0.4 + i * 0.05);
        const bad = sick.includes(i), on = bad ? k(t, 1.6 + sick.indexOf(i) * 0.35, 2.0 + sick.indexOf(i) * 0.35) : 0;
        return <g key={i} opacity={o}>
          {/* позвонок сбоку: тело + остистый отросток назад-вверх + поперечный отросток */}
          <path d={`M ${x - 30} ${y - 18} Q ${x - 30} ${y - 26} ${x - 22} ${y - 26} L ${x + 22} ${y - 26} Q ${x + 30} ${y - 26} ${x + 30} ${y - 18} L ${x + 30} ${y + 18} Q ${x + 30} ${y + 26} ${x + 22} ${y + 26} L ${x - 22} ${y + 26} Q ${x - 30} ${y + 26} ${x - 30} ${y + 18} Z`} fill="rgba(255,255,255,0.12)" stroke={W} strokeWidth={3} />
          <path d={`M ${x - 14} ${y - 26} L ${x - 30} ${y - 92} L ${x - 12} ${y - 96} L ${x + 12} ${y - 26}`} fill="rgba(255,255,255,0.08)" stroke={W} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M ${x + 6} ${y - 4} L ${x + 30} ${y - 40}`} stroke={W} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
          {i < N - 1 && <g>
            <circle cx={x + 46} cy={y + Math.sin((i + 0.5) * 0.45) * 30 - Math.sin(i * 0.45) * 0} r={11} fill={bad ? RED : 'none'} opacity={bad ? on : 0.6} stroke={bad ? RED : LINE} strokeWidth={2.5} />
            {bad && on > 0 && <circle cx={x + 46} cy={y + Math.sin((i + 0.5) * 0.45) * 30} r={11 + 26 * ((t * 0.9) % 1)} fill="none" stroke={RED} strokeWidth={2} opacity={on * (1 - ((t * 0.9) % 1))} />}
          </g>}
        </g>;
      })}
      <Lab x={960} y={760} s={26} c={W} a="middle" o={k(t, 3.0, 3.4)}>COME IN ALCUNI CANI DI RAZZA DI OGGI</Lab>
    </g>
  );
};

/* ================= 12-10: схемы для мест без 3D ================= */
const Spear: React.FC<{x: number; gy: number; pxm: number}> = ({x, gy, pxm}) =>
  <line x1={x + 0.18 * pxm} y1={gy - 0.2 * pxm} x2={x + 0.42 * pxm} y2={gy - 2.05 * pxm} stroke={W} strokeWidth={5} strokeLinecap="round" opacity={0.85} />;

/* Европа: серый волк и пещерный лев */
export const EuroRivals: React.FC<SP> = ({t, f}) => {
  const GY = 780;
  return (
    <g>
      <IBg />
      <Head t={t} text="INTANTO, IN EUROPA" />
      <line x1={150} y1={GY} x2={1770} y2={GY} stroke={LINE} strokeWidth={2} />
      <g opacity={k(t, 0.2, 0.7)}><WolfSil x={620} gy={GY} back={0.7} pxm={330} t={t} id="er-w" /><Lab x={620} y={GY + 60} s={24} c={W} a="middle">LUPO GRIGIO</Lab></g>
      <g opacity={k(t, 0.8, 1.3)}><g transform={`translate(1290 ${GY}) scale(1.15)`} style={WHITE}><Cat id="er-l" kind="lion" f={f} /></g>
        <Lab x={1290} y={GY + 60} s={24} c={W} a="middle">LEONE DELLE CAVERNE</Lab></g>
    </g>
  );
};

/* лапы: короче и толще, чем у серого */
export const LegsCompare: React.FC<SP> = ({t}) => {
  const GY = 820, pxm = 360;
  return (
    <g>
      <IBg />
      <Head t={t} text="ZAMPE PIÙ CORTE E ROBUSTE" />
      {/* серый: выше на ногах и стройнее (ноги длиннее относительно тела) */}
      <g transform={`translate(560 ${GY}) scale(0.9 1.12) translate(-560 ${-GY})`}><WolfSil x={560} gy={GY} back={0.68} pxm={pxm} t={t} o={0.55 * k(t, 0.1, 0.5)} id="lc-g" /></g>
      <WolfSil x={1350} gy={GY} back={0.74} pxm={pxm} t={t + 0.7} o={k(t, 0.5, 1.0)} id="lc-d" />
      {[[560, 0.68, MUTE, 'LUPO GRIGIO'], [1350, 0.74, RED, 'LUPO TERRIBILE']].map(([x, b, c, lab], i) => {
        const hh = (b as number) * pxm * (i === 0 ? 0.62 : 0.46), o = k(t, 1.2 + i * 0.4, 1.6 + i * 0.4);
        return <g key={i} opacity={o}>
          <line x1={(x as number) + 230} y1={GY} x2={(x as number) + 230} y2={GY - hh} stroke={c as string} strokeWidth={5} />
          <line x1={(x as number) + 215} y1={GY - hh} x2={(x as number) + 245} y2={GY - hh} stroke={c as string} strokeWidth={5} />
          <Lab x={x as number} y={GY + 70} s={24} c={W} a="middle">{lab as string}</Lab>
        </g>;
      })}
    </g>
  );
};

/* охотники и собака / охотники с копьями и серые волки */
export const HuntersRow: React.FC<SP & {mode: 'dog' | 'wolves' | 'dire'}> = ({t, mode}) => {
  const GY = 820, pxm = 300, dx = -40 * t;
  return (
    <g>
      <IBg />
      <Head t={t} text={mode === 'dog' ? 'CON GLI UOMINI, IL CANE' : mode === 'dire' ? 'STESSE PREDE, STESSE PRATERIE' : 'NUOVI ARRIVATI'} />
      <line x1={150} y1={GY} x2={1770} y2={GY} stroke={LINE} strokeWidth={2} />
      {[0, 1, 2].map((i) => <g key={i} opacity={k(t, 0.1 + 0.25 * i, 0.5 + 0.25 * i)} transform={`translate(${dx} 0)`}>
        <ManSil x={(mode === 'dog' ? 820 : 470) + 210 * i} gy={GY} pxm={pxm} o={0.85} id={`hr-m${i}`} /><Spear x={(mode === 'dog' ? 820 : 470) + 210 * i} gy={GY} pxm={pxm} /></g>)}
      {mode === 'dog'
        ? <g opacity={k(t, 1.2, 1.7)} transform={`translate(${dx} 0)`}><WolfSil x={500} gy={GY} back={0.45} pxm={pxm} t={t} id="hr-dog" />
            <Lab x={500} y={GY + 60} s={24} c={RED} a="middle">IL PRIMO CANE</Lab></g>
        : [0, 1].map((i) => <g key={i} opacity={k(t, 1.2 + 0.3 * i, 1.7 + 0.3 * i)}><WolfSil x={1150 + 460 * i} gy={GY} back={mode === 'dire' ? 0.7 : 0.6} pxm={pxm} t={t + i} id={`hr-w${i}`} /></g>)}
      {mode !== 'dog' && <Lab x={1390} y={GY + 60} s={24} c={mode === 'dire' ? RED : W} a="middle" o={k(t, 1.8, 2.2)}>{mode === 'dire' ? 'LUPI TERRIBILI' : 'LUPI GRIGI'}</Lab>}
    </g>
  );
};

/* лупа → собака на диване */
export const SofaDog: React.FC<SP> = ({t}) => {
  const GY = 760;
  const sofa = 'M 1100 760 L 1100 600 Q 1100 560 1140 560 L 1700 560 Q 1740 560 1740 600 L 1740 760 M 1060 760 L 1060 660 Q 1060 630 1090 630 L 1100 630 M 1780 760 L 1780 660 Q 1780 630 1750 630 L 1740 630 M 1060 760 L 1780 760 M 1100 690 L 1740 690';
  return (
    <g>
      <IBg />
      <WolfSil x={500} gy={GY} back={0.72} pxm={330} t={t} o={0.6 * k(t, 0.1, 0.6)} id="sd-w" />
      <Lab x={500} y={GY + 60} s={24} c={MUTE} a="middle" o={k(t, 0.3, 0.7)}>LUPO</Lab>
      <Draw d="M 820 640 L 990 640" p={k(t, 0.9, 1.4)} c={RED} w={5} />
      <Draw d="M 965 620 L 995 640 L 965 660" p={k(t, 1.3, 1.5)} c={RED} w={5} />
      <Draw d={sofa} p={k(t, 1.2, 2.4)} w={4} />
      <g opacity={k(t, 2.0, 2.6)}><WolfSil x={1420} gy={690} back={0.3} pxm={330} t={t} id="sd-d" /></g>
      <Lab x={1420} y={GY + 60} s={24} c={W} a="middle" o={k(t, 2.4, 2.8)}>IL TUO CANE</Lab>
    </g>
  );
};

/* силуэт белого волка совпадает с реконструкцией ужасного */
export const SilMatch: React.FC<SP> = ({t}) => {
  const GY = 820, u = k(t, 0.8, 2.2, ease);
  return (
    <g>
      <IBg />
      <Head t={t} text="RICOSTRUZIONE · LUPO TERRIBILE" />
      <WolfSil x={960} gy={GY} back={0.8} pxm={420} t={0} o={0.35 * k(t, 0.1, 0.5)} id="sm-r" />
      <g transform={`translate(${lerp(560, 0, u)} 0)`}><WolfSil x={960} gy={GY} back={0.8} pxm={420} t={0} o={0.9 * k(t, 0.3, 0.8)} id="sm-w" /></g>
      <Chip x={150} y={990} text="QUASI IDENTICI" o={k(t, 2.3, 2.6)} />
    </g>
  );
};

/* учёные и знак вопроса */
export const ScientistsQ: React.FC<SP> = ({t}) => {
  const GY = 820, pxm = 300;
  return (
    <g>
      <IBg />
      {[0, 1, 2, 3].map((i) => <ManSil key={i} x={560 + 260 * i} gy={GY} pxm={pxm} o={0.7 * k(t, 0.1 * i, 0.4 + 0.1 * i)} id={`sq-${i}`} />)}
      <text x={960} y={240} textAnchor="middle" fontFamily="IAE Inter" fontWeight={900} fontSize={190} fill={RED} opacity={k(t, 0.6, 1.0)}>?</text>
      <Lab x={960} y={GY + 70} s={28} c={W} a="middle" o={k(t, 1.0, 1.4)}>NON TUTTI SONO D'ACCORDO</Lab>
    </g>
  );
};

/* «рентген»: снаружи ужасный, внутри серый */
export const XRayWolf: React.FC<SP> = ({t}) => {
  const GY = 840, scan = k(t, 0.8, 3.2, ease);
  const x0 = 960 - 0.8 * 420 * 0.9, x1 = 960 + 0.8 * 420 * 1.2, sx = lerp(x0 - 60, x1 + 60, scan);
  return (
    <g>
      <IBg />
      <Head t={t} text="FUORI · DENTRO" />
      <g opacity={1 - 0.7 * scan}><WolfSil x={960} gy={GY} back={0.8} pxm={420} t={0} o={0.85 * k(t, 0.1, 0.5)} id="xr-out" /></g>
      <clipPath id="xr-clip"><rect x={x0 - 80} y={200} width={Math.max(0, sx - x0 + 80)} height={760} /></clipPath>
      <g clipPath="url(#xr-clip)">

        <WolfSil x={990} gy={GY} back={0.66} pxm={420} t={0} o={0.95} id="xr-in" />
      </g>
      <line x1={sx} y1={220} x2={sx} y2={940} stroke={RED} strokeWidth={4} opacity={scan > 0 && scan < 1 ? 1 : 0} />
      <Lab x={560} y={960} s={26} c={W} a="middle" o={k(t, 3.2, 3.6)}>ASPETTO: LUPO TERRIBILE</Lab>
      <Lab x={1360} y={960} s={26} c={RED} a="middle" o={k(t, 3.6, 4.0)}>DNA: LUPO GRIGIO</Lab>
    </g>
  );
};

/* вымершие крупные травоядные: силуэты, красный крест по очереди */
export const ExtinctRow: React.FC<SP> = ({t}) => {
  const GY = 760, pxm = 260;
  const items: [Species, number, number, number, string][] = [[HORSE, 600, 1.4, 470, 'CAVALLI'], [CAMEL, 640, 2.0, 960, 'CAMMELLI'], [SLOTH, 620, 1.6, 1450, 'BRADIPI GIGANTI']];
  return (
    <g>
      <IBg />
      <Head t={t} text="SCOMPARSI CON LUI" />
      <line x1={150} y1={GY} x2={1770} y2={GY} stroke={LINE} strokeWidth={2} />
      {items.map(([sp, u, h, x, lab], i) => {
        const o = k(t, 0.2 + i * 0.3, 0.7 + i * 0.3), xo = k(t, 1.4 + i * 0.45, 1.7 + i * 0.45), sc = (h * pxm) / u;
        return <g key={i}>
          <g opacity={o * (1 - 0.45 * xo)} transform={`translate(${x} ${GY}) scale(${-sc} ${sc})`} style={{filter: 'brightness(0) invert(1)'}}><Quad sp={sp} p={{dy: 0, head: 0, jaw: 0, tail: 0, legs: quadStand(sp), blink: false}} id={`ex-${i}`} /></g>
          <Lab x={x} y={GY + 60} s={24} c={W} a="middle" o={o}>{lab}</Lab>
          <g opacity={xo} stroke={RED} strokeWidth={10} strokeLinecap="round"><line x1={x - 110} y1={GY - 330} x2={x + 110} y2={GY - 80} /><line x1={x + 110} y1={GY - 330} x2={x - 110} y2={GY - 80} /></g>
        </g>;
      })}
    </g>
  );
};
