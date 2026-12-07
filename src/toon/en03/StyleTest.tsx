// Тест визуального стиля для ролика 3 (26.11): «стройка Великой пирамиды».
// mode 'after' — новый уровень: три плана глубины (передний край кадра, место действия, дымка дали),
// насыщенная декорация, солнечный свет с тенями и кромкой, объём на камнях, цветовой сценарий утра.
// mode 'before' — как мы рисуем сейчас (плоско и пусто), для сравнения.
import React from 'react';
import {getInputProps, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {INK, SW, Hepu} from '../HepuTest';
import {ToonFrame} from '../MammothProbe';
import {Person, Look, walkX} from '../en02/people';
import {Light, Rays, Glow} from '../en02/light';
import {Sky} from '../en02/compose';

const LIN = {coat: '#efe6d2', coatSh: '#cfc2a6', trim: '#efe6d2', outfit: 'linen' as const};
const EG: Record<string, Look> = {
  w1: {sex: 'm', skin: '#b8754a', skinSh: '#8f5532', hair: '#1a1210', hairStyle: 'spiky', beard: 'none', nose: 'round', ...LIN},
  w2: {sex: 'm', skin: '#a8673e', skinSh: '#80482a', hair: '#1a1210', hairStyle: 'tail', beard: 'none', nose: 'long', ...LIN},
  w3: {sex: 'm', skin: '#c2804e', skinSh: '#9a5e36', hair: '#1a1210', hairStyle: 'shaggy', beard: 'stubble', nose: 'round', ...LIN},
  w4: {sex: 'm', skin: '#9c5e38', skinSh: '#744228', hair: '#1a1210', hairStyle: 'spiky', beard: 'short', nose: 'button', ...LIN},
  wat: {sex: 'f', skin: '#b87a4c', skinSh: '#8f5a34', hair: '#120c0a', hairStyle: 'long', nose: 'button', beads: '#3f9aa6', long: true, ...LIN},
  boss: {sex: 'm', age: 'elder', skin: '#a86a40', skinSh: '#80482a', hair: '#e8e4dc', hairStyle: 'band', beard: 'short', nose: 'long', beads: '#d9a23a', ...LIN, coat: '#f4eedc'},
};

// каменный блок с объёмом: светлый верх, средняя грань к солнцу, тёмная — от солнца, следы зубила
const Block: React.FC<{x: number; y: number; w: number; h: number; d?: number; flat?: boolean; marks?: boolean}> = ({x, y, w, h, d = 0.35, flat, marks}) => {
  const dx = w * d * 0.5, dy = -h * d * 0.45;
  if (flat) return <rect x={x - w / 2} y={y - h} width={w} height={h} fill="#e8cf98" stroke={INK} strokeWidth={SW} />;
  return (
    <g strokeLinejoin="round">
      <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2 + dx} ${y + dy} L ${x + w / 2 + dx} ${y - h + dy} L ${x - w / 2 + dx} ${y - h + dy} L ${x - w / 2} ${y - h} Z`} fill="#000" opacity={0.0} />
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill="#e9cf96" stroke={INK} strokeWidth={SW} />
      <path d={`M ${x + w / 2} ${y} L ${x + w / 2 + dx} ${y + dy} L ${x + w / 2 + dx} ${y - h + dy} L ${x + w / 2} ${y - h} Z`} fill="#b8925a" stroke={INK} strokeWidth={SW} />
      <path d={`M ${x - w / 2} ${y - h} L ${x + w / 2} ${y - h} L ${x + w / 2 + dx} ${y - h + dy} L ${x - w / 2 + dx} ${y - h + dy} Z`} fill="#f8e6bc" stroke={INK} strokeWidth={SW} />
      {marks && Array.from({length: 9}, (_, i) => <path key={i} d={`M ${x - w / 2 + 20 + random(`bmx${x}${i}`) * (w - 40)} ${y - h + 20 + random(`bmy${x}${i}`) * (h - 40)} l ${10 + random(`bml${i}`) * 14} ${4}`} stroke="#c4a46c" strokeWidth={4} strokeLinecap="round" />)}
    </g>
  );
};

const Palm: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -6 0 C -4 -60 6 -120 0 -180 L 10 -180 C 14 -120 6 -60 8 0 Z" />
    {[-60, -25, 15, 50, 85].map((a, i) => <path key={i} d={`M 4 -180 C ${4 + Math.cos(((a - 90) * Math.PI) / 180) * 50} ${-200 + Math.sin(((a - 90) * Math.PI) / 180) * 30} ${4 + Math.cos(((a - 90) * Math.PI) / 180) * 90} ${-170 + Math.sin(((a - 90) * Math.PI) / 180) * 10} ${4 + Math.cos(((a - 90) * Math.PI) / 180) * 110} ${-140} C ${4 + Math.cos(((a - 90) * Math.PI) / 180) * 60} -170 20 -170 4 -180 Z`} />)}
  </g>
);

export const StyleTest: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mode = ((getInputProps() as {mode?: string}).mode ?? 'after') as 'before' | 'after';
  const rich = mode === 'after';
  // бригада тянет салазки к пандусу (идут влево); ступни стоят — скорость шага = скорость движения
  const team = [EG.w1, EG.w2, EG.w3, EG.w4];
  const pull = (i: number) => walkX(700 + i * 96, f, 0.34, -1, 0);
  const sledX = pull(3) + 260;
  const pyr = {cx: 980, base: 720, w: 980, h: 560, built: 0.72};
  const topY = pyr.base - pyr.h * pyr.built, halfTop = (pyr.w / 2) * (1 - pyr.built);
  return (
    <ToonFrame f={f} bg="#a9cbe6" vig={rich ? '#5a3a1a' : '#000'} cam={{z: 1, cx: 960, cy: 540}}>
      {/* ===== дальний план ===== */}
      {rich ? <Sky id="stSky" top="#7fb0d8" bot="#fbe3b6" /> : <rect x={-200} y={-200} width={2400} height={1500} fill="#a9cbe6" />}
      {rich && <><circle cx={330} cy={300} r={74} fill="#fff6dc" /><Glow id="stSun" x={330} y={300} r={520} c="#ffd99a" k={0.7} /></>}
      {rich && <g opacity={0.9}>
        <path d="M -200 600 C 200 560 500 590 800 570 C 1200 545 1600 580 2200 560 L 2200 680 L -200 680 Z" fill="#e7d3ac" />
        {[[1560, 600, 150], [1760, 604, 110], [120, 606, 90]].map(([x, y, s], i) => <path key={i} d={`M ${x - s} ${y} L ${x} ${y - s * 0.9} L ${x + s} ${y} Z`} fill={['#e2c99a', '#e6d0a4', '#e8d4aa'][i]} />)}
        <path d="M -200 640 C 300 625 900 650 1400 632 C 1700 622 2000 636 2200 630 L 2200 662 C 1800 670 1200 660 600 672 C 200 678 0 670 -200 676 Z" fill="#a8cfd4" />
        {[60, 190, 280, 1380, 1460, 1840].map((x, i) => <Palm key={i} x={x} y={652 + (i % 2) * 6} s={0.5 + (i % 3) * 0.1} c="#a4ae8c" />)}
        <rect x={-200} y={420} width={2400} height={300} fill="#fbe7c4" opacity={0.35} />
      </g>}
      {/* ===== средний план: земля, пирамида, пандус ===== */}
      <path d={`M -200 ${rich ? 668 : 700} C 500 650 1300 690 2200 660 L 2200 1300 L -200 1300 Z`} fill={rich ? '#e6c58a' : '#e8cf98'} stroke={rich ? 'none' : INK} strokeWidth={SW} />
      {rich && Array.from({length: 26}, (_, i) => <path key={i} d={`M ${random(`gx${i}`) * 2000 - 40} ${720 + random(`gy${i}`) * 360} q 30 -6 60 0`} fill="none" stroke="#cfa868" strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
      {rich ? (
        <g strokeLinejoin="round">
          {/* тень пирамиды на землю (солнце слева) */}
          <path d={`M ${pyr.cx} ${pyr.base} L ${pyr.cx + pyr.w / 2} ${pyr.base} L ${pyr.cx + pyr.w / 2 + 260} ${pyr.base + 40} L ${pyr.cx + 120} ${pyr.base + 60} Z`} fill="#7a5426" opacity={0.18} />
          {/* освещённая грань и теневая */}
          {(() => {
            const F = 56, fx = pyr.cx + 40;                       // передний угол ниже на F
            const lvl = (k: number) => ({y: pyr.base - pyr.h * k, hw: (pyr.w / 2) * (1 - k), fy: pyr.base - pyr.h * k + F * (1 - k)});
            const b = lvl(0), t = lvl(pyr.built);
            return <g>
              <path d={`M ${pyr.cx - b.hw} ${b.y} L ${fx} ${b.fy} L ${fx} ${t.fy} L ${pyr.cx - t.hw} ${t.y} Z`} fill="#f1d7a0" stroke={INK} strokeWidth={SW} />
              <path d={`M ${fx} ${b.fy} L ${pyr.cx + b.hw} ${b.y - 10} L ${pyr.cx + t.hw} ${t.y - 4} L ${fx} ${t.fy} Z`} fill="#c99f62" stroke={INK} strokeWidth={SW} />
              <path d={`M ${pyr.cx - t.hw} ${t.y} L ${fx} ${t.fy} L ${pyr.cx + t.hw} ${t.y - 4} L ${fx} ${t.y - 30} Z`} fill="#f8e6bc" stroke={INK} strokeWidth={5} />
              {Array.from({length: 13}, (_, i) => { const L = lvl(((i + 1) / 14) * pyr.built); return <g key={i}><path d={`M ${pyr.cx - L.hw} ${L.y} L ${fx} ${L.fy}`} stroke="#d4b47a" strokeWidth={4} /><path d={`M ${fx} ${L.fy} L ${pyr.cx + L.hw} ${L.y - 10 * (1 - ((i + 1) / 14) * pyr.built)}`} stroke="#a8844e" strokeWidth={4} /></g>; })}
            </g>;
          })()}
          {/* недостроенный верх: блоки и крошечные рабочие */}
          {[-120, -40, 40, 120].map((x, i) => <rect key={i} x={pyr.cx + x - 30} y={topY - 34 + (x > 0 ? 8 : 0)} width={60} height={34} fill={i > 1 ? '#c99f62' : '#f1d7a0'} stroke={INK} strokeWidth={4} />)}
          {[-160, 10, 150].map((x, i) => <g key={i} transform={`translate(${pyr.cx + x} ${topY}) scale(0.07)`}><Person id={`tp${i}`} f={f + i * 9} look={team[i]} act={i === 1 ? 'work' : 'idle'} /></g>)}
          {/* пандус */}
          <path d={`M ${pyr.cx - pyr.w / 2 - 160} ${pyr.base} L ${pyr.cx - pyr.w / 2 + 40} ${pyr.base} L ${pyr.cx - 130} ${topY + 70} L ${pyr.cx - 220} ${topY + 70} Z`} fill="#d9b67a" stroke={INK} strokeWidth={SW} />
          {Array.from({length: 7}, (_, i) => { const k = (i + 1) / 8; const x0 = pyr.cx - pyr.w / 2 - 160 + (pyr.cx - 220 - (pyr.cx - pyr.w / 2 - 160)) * k, x1 = pyr.cx - pyr.w / 2 + 40 + (pyr.cx - 130 - (pyr.cx - pyr.w / 2 + 40)) * k, y = pyr.base + (topY + 70 - pyr.base) * k; return <path key={i} d={`M ${x0} ${y} L ${x1} ${y}`} stroke="#b8945a" strokeWidth={4} />; })}
          {/* блок на пандусе с бригадой-точками */}
          <g transform={`translate(${pyr.cx - 380} ${pyr.base - 170})`}><rect x={-26} y={-24} width={52} height={24} fill="#f1d7a0" stroke={INK} strokeWidth={3} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${36 + i * 22} ${-4 - i * 12}) scale(0.06)`}><Person id={`rp${i}`} f={f + i * 5} look={team[i]} act="walk" facing={1} /></g>)}</g>
          {/* леса из жердей у теневой грани */}
          {[0, 1, 2].map((i) => <g key={i}><path d={`M ${pyr.cx + 260 + i * 70} ${pyr.base} L ${pyr.cx + 240 + i * 70} ${pyr.base - 220 + i * 40}`} stroke="#7a5228" strokeWidth={8} /></g>)}
          <path d={`M ${pyr.cx + 240} ${pyr.base - 140} L ${pyr.cx + 400} ${pyr.base - 120}`} stroke="#7a5228" strokeWidth={8} />
        </g>
      ) : (
        <path d={`M ${pyr.cx - pyr.w / 2} ${pyr.base} L ${pyr.cx + pyr.w / 2} ${pyr.base} L ${pyr.cx} ${pyr.base - pyr.h} Z`} fill="#e9cf96" stroke={INK} strokeWidth={SW} />
      )}
      {/* склад камня и инструменты у подножия */}
      {rich && <g>
        <Block x={300} y={790} w={150} h={84} />
        <Block x={420} y={800} w={130} h={74} />
        <Block x={360} y={716} w={130} h={70} />
        {[[1620, 780], [1700, 800]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={46} ry={16} fill="#7a5426" opacity={0.2} cx={20} cy={4} /><path d="M -34 0 C -40 -50 -20 -70 0 -70 C 20 -70 40 -50 34 0 Z" fill="#c9844a" stroke={INK} strokeWidth={5} /><path d="M -14 -70 L -12 -86 L 12 -86 L 14 -70" fill="#b8743c" stroke={INK} strokeWidth={4} /></g>)}
        <g transform="translate(1500 806)"><path d="M -60 0 C -60 -40 60 -40 60 0 Z" fill="#c49a5a" stroke={INK} strokeWidth={5} />{[-40, -14, 12, 38].map((x) => <path key={x} d={`M ${x} -4 L ${x + 6} -30`} stroke="#9a7440" strokeWidth={4} />)}</g>
        {/* брёвна-катки и бухта верёвки */}
        <g transform="translate(560 860)">{[0, 1, 2].map((i) => <g key={i}><rect x={-80} y={-20 - i * 22} width={160} height={22} rx={11} fill="#a87a44" stroke={INK} strokeWidth={5} /><circle cx={80} cy={-9 - i * 22} r={11} fill="#d4a86a" stroke={INK} strokeWidth={4} /></g>)}</g>
        <g transform="translate(700 880)">{[0, 1, 2, 3].map((i) => <ellipse key={i} rx={46 - i * 8} ry={18 - i * 3} fill="none" stroke="#c4a46c" strokeWidth={8} />)}<ellipse rx={50} ry={21} fill="none" stroke={INK} strokeWidth={4} /></g>
      </g>}
      {/* ===== бригада с салазками ===== */}
      {(() => {
        const handY = 900 - 0.34 * 470;
        return <g>
          {/* салазки с блоком */}
          <g>
            {rich && <ellipse cx={sledX + 40} cy={918} rx={170} ry={20} fill="#7a5426" opacity={0.22} />}
            <path d={`M ${sledX - 150} 905 L ${sledX + 150} 905 C ${sledX + 170} 905 ${sledX + 176} 892 ${sledX + 170} 884 L ${sledX - 170} 884 C ${sledX - 196} 880 ${sledX - 200} 900 ${sledX - 150} 905 Z`} fill="#9a6a34" stroke={INK} strokeWidth={SW} />
            <Block x={sledX} y={884} w={230} h={120} flat={!rich} marks={rich} />
          </g>
          {/* верёвки от салазок к рукам */}
          {team.map((_, i) => <path key={i} d={`M ${sledX - 170} 880 Q ${(pull(i) + sledX) / 2} ${handY + 30} ${pull(i) + 20} ${handY}`} fill="none" stroke="#6a4a24" strokeWidth={7} />)}
          {team.map((lk, i) => <g key={i} transform={`translate(${pull(i)} ${900 + (i % 2) * 10}) scale(0.34)`}><Person id={`tm${i}`} f={f + i * 7} look={lk} act="walk" facing={-1} /></g>)}
          {/* женщина льёт воду под полозья (чтобы песок не держал) */}
          <g transform={`translate(${sledX - 120} 960) scale(0.34)`}><Person id="wat" f={f} look={EG.wat} act="work" facing={1} hold={<g transform="rotate(30)"><path d="M -30 0 C -36 -46 -18 -64 0 -64 C 18 -64 36 -46 30 0 Z" fill="#c9844a" stroke="#1d100b" strokeWidth={6} /></g>} holdName="jar" /></g>
          {rich && Array.from({length: 6}, (_, i) => { const k = ((f + i * 6) % 30) / 30; return <circle key={i} cx={sledX - 150 + k * 30} cy={870 + k * 50} r={5} fill="#bfe6ff" opacity={1 - k} />; })}
          <g transform="translate(250 930) scale(0.36)"><Person id="boss" f={f} look={EG.boss} act="point" facing={1} /></g>
        </g>;
      })()}
      {/* Хепу смотрит на стройку */}
      <g transform={`translate(1520 ${1000 - 448 * 0.2}) scale(-0.2 0.2)`}><Hepu f={f} fps={fps} shockAt={99999} outfit="egypt" act="point" legs seed={61} /></g>
      {/* ===== передний план: край кадра ===== */}
      {rich && <g>
        <Block x={120} y={1140} w={520} h={250} marks />
        <g transform="translate(240 884) rotate(-12)"><rect x={-90} y={-12} width={180} height={24} rx={8} fill="#8a5a2c" stroke={INK} strokeWidth={6} /><path d="M 90 -16 L 150 -8 L 150 8 L 90 16 Z" fill="#c07a3a" stroke={INK} strokeWidth={6} /></g>
        <g transform="translate(1880 1120)">{Array.from({length: 11}, (_, i) => <path key={i} d={`M ${-180 + i * 30} 40 C ${-190 + i * 30} -120 ${-150 + i * 34 + Math.sin(f / 14 + i) * 10} -260 ${-140 + i * 36 + Math.sin(f / 14 + i) * 14} -380`} fill="none" stroke={i % 2 ? '#5e7a3a' : '#6e8a44'} strokeWidth={16} strokeLinecap="round" />)}{[-120, -40, 40].map((x, i) => <ellipse key={i} cx={x + Math.sin(f / 14 + i) * 14} cy={-390 + i * 20} rx={30} ry={16} fill="#8a6a34" stroke={INK} strokeWidth={4} />)}</g>
      </g>}
      {/* свет: тёплое утро, лучи и пылинки */}
      {rich && <>
        <Rays f={f} x={330} y={300} ang={25} spread={50} len={1900} n={7} c="#fff1c4" k={0.1} />
        <Light f={f} id="stL" dark={0.16} tint="#3a2410" pools={[{x: 330, y: 300, r: 1400, c: '#ffd99a', k: 0.35}]} />
        {Array.from({length: 24}, (_, i) => { const x = (random(`dpx${i}`) * 1900 + f * (0.6 + random(`dpv${i}`))) % 1920, y = 300 + random(`dpy${i}`) * 600 + Math.sin(f / 20 + i) * 10; return <circle key={i} cx={x} cy={y} r={2 + random(`dpr${i}`) * 2} fill="#fff4d8" opacity={0.6} />; })}
      </>}
    </ToonFrame>
  );
};
