// 27.11 пилот «проработанного» стиля: детальная оксфордская улица + простые люди без «милых личиков» (режимы лица).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {mix} from '../en01/shots1';
import {Roundie, RLook, RAct, FaceCtx, FaceMode} from '../en03/round';
import {Fog, Haze, Far, Bloom, Grade, SoftShadow, Smoke} from '../fx';
import {SkyS} from './base4';
import {LK} from './FxTest';
import {DHouse, DLamp, DStreet, DTower} from './detail4';

export const PilotStreet: React.FC<{f: number; night: boolean}> = ({f, night}) => {
  const id = night ? 'pn' : 'pd';
  return (
    <g>
      <SkyS f={f} t={night ? 'night' : 'gold'} id={`${id}s`} moon={night ? [1460, 150] : undefined} sun={night ? undefined : [1500, 170]} clouds={night ? 2 : 3} />
      {/* дальние крыши: силуэты с огнями */}
      <Far id={`${id}far`} blur={1.6}>
        <g fill={night ? '#252640' : '#8a8aa0'}>
          {Array.from({length: 14}, (_, i) => { const x = -60 + i * 150, h = 120 + ((i * 53) % 90); return <g key={i}><rect x={x} y={760 - h} width={140} height={h + 40} /><path d={`M ${x - 8} ${760 - h} L ${x + 70} ${700 - h} L ${x + 148} ${760 - h} Z`} />{night && [0, 1].map((k) => <rect key={k} x={x + 30 + k * 60} y={780 - h} width={14} height={20} fill="#e8a860" opacity={(i + k) % 3 ? 0.8 : 0} />)}</g>; })}
        </g>
      </Far>
      <Haze id={`${id}hz`} y0={500} y1={860} c={night ? '#3a3a60' : '#e8dcc4'} k={0.5} />
      <DTower id={`${id}tw`} x={960} y={800} s={0.82} c={night ? '#8a8278' : '#c4b294'} night={night} f={f} />
      {/* дальний ряд домов в глубине улицы */}
      <g>
        <DHouse id={`${id}m1`} x={600} y={850} w={170} h={250} floors={2} wall={night ? '#8c7a64' : '#cbb38e'} roof="#5a4a48" kind="plaster" roofType="gable" night={night} f={f} pipe={false} />
        <DHouse id={`${id}m2`} x={1150} y={850} w={190} h={270} floors={2} wall={night ? '#7a6a62' : '#b89c84'} roof="#4a4a58" kind="brick" night={night} f={f} pipe={false} light="right" slate />
      </g>
      <Haze id={`${id}hz2`} y0={560} y1={880} c={night ? '#2e2e50' : '#efe2c8'} k={0.32} />
      {/* передний ряд */}
      <DHouse id={`${id}h1`} x={-50} y={890} w={380} h={500} floors={3} wall={night ? '#cdbb9a' : '#e2d2b0'} roof="#5a4844" kind="timber" jetty win="lattice" night={night} f={f} sign="book" litK={0.6} />
      <DHouse id={`${id}h2`} x={370} y={890} w={230} h={410} floors={3} wall={night ? '#a89a86' : '#c8b89c'} roof="#7a3e32" kind="stone" roofType="gable" door={0.5} night={night} f={f} shutters="#3e5a4a" pipe={false} />
      <DHouse id={`${id}h3`} x={1330} y={890} w={300} h={450} floors={3} wall={night ? '#9a5a44' : '#a8644a'} roof="#3e4250" kind="brick" door={0.28} dormer slate night={night} f={f} light="right" sign="key" litK={0.55} />
      <DHouse id={`${id}h4`} x={1650} y={890} w={320} h={400} floors={3} wall={night ? '#c2b090' : '#d8c6a2'} roof="#6a3a34" kind="plaster" night={night} f={f} light="right" shutters="#6a2e2a" dormer />
      <Smoke f={f} id={`${id}sm`} x={1560} y={300} s={0.6} c={night ? '#6a6a88' : '#e8e4ee'} k={0.3} />
      <DStreet id={`${id}st`} y0={890} c={night ? '#5a5462' : '#a49888'} night={night} puddles={[[700, 1050], [1250, 1060]]} />
      <DLamp id={`${id}l1`} x={640} y={930} h={330} night={night} f={f} />
      <DLamp id={`${id}l2`} x={1300} y={930} h={330} night={night} f={f} />
      {night && <Fog f={f} id={`${id}fog`} y0={760} y1={980} c="#8a86b0" k={0.18} />}
    </g>
  );
};

const PEOPLE: [RLook, RAct][] = [
  [{...LK.student, hat: 'mortar', build: 'tall'}, 'talk'],
  [{skin: '#f0d0b0', hair: '#e8e4dc', cloth: '#4a3a5a', trim: '#d8a030', hairStyle: 'short', dress: 'robe', beard: 'full', build: 'stout', nose: 'big'}, 'think'],
  [{...LK.student2, build: 'stout'}, 'shock'],
];

export const Pilot04: React.FC<{face: FaceMode; night: boolean}> = ({face, night}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <AbsoluteFill style={{background: '#101018'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round" strokeLinecap="round">
        <PilotStreet f={f} night={night} />
        <FaceCtx.Provider value={face}>
          {PEOPLE.map(([lk, act], i) => { const x = 800 + i * 170; return <g key={i}><SoftShadow id={`pp${i}`} x={x} y={1020} w={90} k={0.4} /><g transform={`translate(${x} 1020) scale(0.42)`}><Roundie f={f + i * 11} id={`pp${i}`} act={act} soft look={lk} facing={i === 2 ? -1 : 1} /></g></g>; })}
        </FaceCtx.Provider>
        <Grade id="pg" g={night ? 'night' : 'golden'} f={f} vig={0.45} grain={false} />
      </svg>
    </AbsoluteFill>
  );
};

// лист лиц: 4 режима × 3 эмоции
export const FaceTest: React.FC = () => {
  const f = useCurrentFrame();
  const modes: FaceMode[] = ['full', 'none', 'dots', 'stern'];
  const acts: RAct[] = ['idle', 'talk', 'shock'];
  const lk: RLook = {...LK.student, build: 'tall'};
  return (
    <AbsoluteFill style={{background: '#d8ccb4'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {modes.map((m, r) => acts.map((a, c) => { const x = 160 + r * 470 + c * 140, y = 760; return <FaceCtx.Provider key={`${m}${a}`} value={m}><g transform={`translate(${x} ${y}) scale(0.62)`}><Roundie f={f} id={`ft${r}${c}`} act={a} soft look={c === 1 ? {...lk, beard: 'full', hair: '#c8c4bc'} : c === 2 ? {...LK.student2} : lk} /></g></FaceCtx.Provider>; }))}
        {['было', 'A: без лица', 'B: точки', 'C: точки + брови'].map((t, r) => <text key={t} x={300 + r * 470} y={960} textAnchor="middle" fontFamily="'Inter', sans-serif" fontWeight={700} fontSize={40} fill={mix('#3a2a20', '#000', 0)}>{t}</text>)}
      </svg>
    </AbsoluteFill>
  );
};
