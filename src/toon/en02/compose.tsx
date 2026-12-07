// Детали для новых композиций (отзыв 5): человек со спины, человек сверху, рука из-за края кадра.
// Тот же стиль, что у people.tsx: толстый контур INK, цвета из CAST (Look). 'hepu' — Хепу в меховой парке.
import React from 'react';
import {INK, SW} from '../HepuTest';
import {Look, taperPath} from './people';
import {mix} from '../en01/shots1';

type V = [number, number];
// сужающийся отрезок от a к b (ширина w0 → w1)
const tp = (a: V, b: V, w0: number, w1: number) => taperPath([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], [w0, (w0 + w1) / 2, w1]);

const HEPU_LOOK: Look = {sex: 'm', skin: '#c97a45', skinSh: '#a65e30', coat: '#8a6238', coatSh: '#654324', trim: '#f1e4c8', hair: '#2a1a10', hairStyle: 'hood'};
export const lookOf = (l: Look | 'hepu') => (l === 'hepu' ? HEPU_LOOK : l);

/* ---------- человек со спины: ступни на y = 0, рост ≈ 880 (как Person) ---------- */
export const BackFig: React.FC<{f: number; look: Look | 'hepu'; walk?: boolean; ph?: number; arms?: 'down' | 'up' | 'hug' | 'carry'}> = ({f, look, walk = false, ph = 0, arms = 'down'}) => {
  const L = lookOf(look), hepu = look === 'hepu', kid = L.age === 'kid';
  const k = kid ? 0.78 : 1;
  const t = walk ? f / 14 + ph : 0;
  const bob = walk ? Math.abs(Math.sin(t)) * 10 : Math.sin(f / 40 + ph) * 2;
  const lift = (s: number) => (walk ? Math.max(0, Math.sin(t + s)) * 26 : 0);
  const legs = [-1, 1].map((s) => {
    const hx = s * 60, ly = -lift(s > 0 ? 0 : Math.PI);
    return (
      <g key={s}>
        <path d={tp([hx, -330], [s * 64, -40 + ly], 74, 56)} fill={L.coatSh} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d={`M ${s * 64 - 50} ${ly - 4} C ${s * 64 - 52} ${ly - 60} ${s * 64 + 52} ${ly - 60} ${s * 64 + 50} ${ly - 4} Z`} fill={L.boots ?? '#4a3020'} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>
    );
  });
  const armPose = (s: number): [number, number] => {
    const sw = walk ? Math.sin(t + (s > 0 ? Math.PI : 0)) * 30 : Math.sin(f / 50 + s) * 4;
    if (arms === 'up') return [s * 260, -980];
    if (arms === 'hug') return [s * 40, -560];
    if (arms === 'carry') return [s * 120, -480];
    return [s * 180 + sw * 0.3, -330 + Math.abs(sw) * 0.2];
  };
  const coatTop = hepu ? -640 : -660, coatBot = -300;
  if (!hepu) {
    // люди со спины — в новом рисунке (human.tsx, вариант A): плечи, талия, расклёшенная парка с опушкой, штаны, сапоги
    const pants = mix(L.coatSh, '#000000', 0.18), lw = 6;
    const hem = L.long ? -120 : -230, hy = -380;
    const legs2 = [-1, 1].map((s) => {
      const ly = -lift(s > 0 ? 0 : Math.PI), ax = s * 44;
      return (
        <g key={s}>
          <path d={tp([s * 40, hy], [ax, -40 + ly], 70, 46)} fill={s < 0 ? mix(pants, '#000000', 0.12) : pants} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
          <path d={`M ${ax - 36} ${ly + 2} L ${ax - 30} ${ly - 40} L ${ax + 30} ${ly - 40} L ${ax + 36} ${ly + 2} Z`} fill={L.boots ?? '#4a3020'} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
          <path d={`M ${ax - 34} ${ly - 40} L ${ax + 34} ${ly - 40}`} stroke={L.trim} strokeWidth={16} strokeLinecap="round" />
        </g>
      );
    });
    const arm2 = (s: number) => {
      const [hx, hy2] = armPose(s);
      const tx = arms === 'down' ? s * 128 + (hx - s * 180) * 0.6 : hx, ty = arms === 'down' ? hy2 + 10 : hy2;
      return <g key={`a${s}`}>
        <path d={tp([s * 86, -640], [tx, ty], 62, 48)} fill={L.coat} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        <path d={`M ${tx - 26} ${ty - 6} L ${tx + 26} ${ty - 6}`} stroke={L.trim} strokeWidth={16} strokeLinecap="round" />
        <ellipse cx={tx} cy={ty + 18} rx={22} ry={20} fill={L.skin} stroke={INK} strokeWidth={lw} />
      </g>;
    };
    const parka = `M -34 -672 C -70 -670 -98 -666 -104 -650 C -114 -590 -92 -560 -86 -530 C -84 -440 -116 ${hem + 70} -124 ${hem} C -50 ${hem + 12} 50 ${hem + 12} 124 ${hem} C 116 ${hem + 70} 84 -440 86 -530 C 92 -560 114 -590 104 -650 C 98 -666 70 -670 34 -672 Z`;
    const rx = 74 * (kid ? 1.22 : 1), ry = 88 * (kid ? 1.22 : 1), hc = -781;
    return (
      <g transform={`translate(0 ${-bob}) scale(${k})`}>
        {legs2}
        {arm2(-1)}
        <path d={parka} fill={L.coat} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        <path d={`M 30 -650 C 80 -560 70 -400 80 ${hem + 10} L 124 ${hem} C 116 ${hem + 70} 84 -440 86 -530 C 92 -560 114 -590 104 -650 Z`} fill={L.coatSh} opacity={0.7} />
        <path d={`M -90 -556 Q 0 -544 90 -556`} fill="none" stroke={mix(L.coatSh, '#000000', 0.35)} strokeWidth={14} strokeLinecap="round" />
        <path d={`M -122 ${hem + 6} C -50 ${hem + 18} 50 ${hem + 18} 122 ${hem + 6}`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d={`M -122 ${hem + 6} C -50 ${hem + 18} 50 ${hem + 18} 122 ${hem + 6}`} fill="none" stroke={L.trim} strokeWidth={22} strokeLinecap="round" />
        {arm2(1)}
        {/* голова сзади */}
        <g transform={`translate(0 ${hc})`}>
          {L.hairStyle === 'hood' ? (
            <g>
              <path d={`M ${-rx * 1.4} ${ry * 0.9} C ${-rx * 1.6} ${-ry * 0.6} ${-rx * 0.9} ${-ry * 1.5} 0 ${-ry * 1.5} C ${rx * 0.9} ${-ry * 1.5} ${rx * 1.6} ${-ry * 0.6} ${rx * 1.4} ${ry * 0.9} C ${rx * 0.9} ${ry * 1.2} ${-rx * 0.9} ${ry * 1.2} ${-rx * 1.4} ${ry * 0.9} Z`} fill={L.coat} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
              <path d={`M ${-rx * 0.2} ${-ry * 1.4} C ${rx * 0.6} ${-ry * 1.3} ${rx * 1.2} ${-ry * 0.5} ${rx * 1.25} ${ry * 0.6}`} fill="none" stroke={L.coatSh} strokeWidth={14} strokeLinecap="round" opacity={0.6} />
            </g>
          ) : (
            <g>
              {[-1, 1].map((s) => <ellipse key={s} cx={s * rx * 0.98} cy={ry * 0.05} rx={rx * 0.16} ry={ry * 0.22} fill={L.skin} stroke={INK} strokeWidth={lw} />)}
              <rect x={-18} y={ry * 0.7} width={36} height={60} fill={L.skinSh} stroke={INK} strokeWidth={lw} />
              <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={L.hair} stroke={INK} strokeWidth={lw} />
              <path d={`M ${-rx * 0.3} ${-ry * 0.8} C ${rx * 0.3} ${-ry * 0.95} ${rx * 0.9} ${-ry * 0.4} ${rx * 0.85} ${ry * 0.3}`} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={10} strokeLinecap="round" />
              {L.hairStyle === 'braids' && [-1, 1].map((s) => <path key={s} d={`M ${s * rx * 0.5} ${ry * 0.6} C ${s * rx * 0.6} ${ry * 1.3} ${s * rx * 0.5} ${ry * 1.8} ${s * rx * 0.55} ${ry * 2.3}`} stroke={L.hair} strokeWidth={rx * 0.42} strokeLinecap="round" fill="none" />)}
              {L.hairStyle === 'long' && <path d={`M ${-rx * 0.95} 0 C ${-rx * 1.05} ${ry * 1.4} ${-rx * 0.8} ${ry * 2.0} ${-rx * 0.6} ${ry * 2.2} L ${rx * 0.6} ${ry * 2.2} C ${rx * 0.8} ${ry * 2.0} ${rx * 1.05} ${ry * 1.4} ${rx * 0.95} 0 Z`} fill={L.hair} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
              {L.hairStyle === 'tail' && <path d={`M 0 ${-ry * 0.2} C ${rx * 0.25} ${ry * 0.6} ${rx * 0.1} ${ry * 1.2} ${rx * 0.05} ${ry * 1.7}`} stroke={L.hair} strokeWidth={rx * 0.38} strokeLinecap="round" fill="none" />}
              {L.hairStyle === 'bun' && <circle cx={0} cy={-ry * 0.95} r={rx * 0.42} fill={L.hair} stroke={INK} strokeWidth={lw} />}
              {L.hairStyle === 'band' && <path d={`M ${-rx} ${-ry * 0.3} C ${-rx * 0.4} ${-ry * 0.45} ${rx * 0.4} ${-ry * 0.45} ${rx} ${-ry * 0.3}`} stroke="#b8452f" strokeWidth={ry * 0.18} fill="none" strokeLinecap="round" />}
            </g>
          )}
        </g>
        {/* воротник-опушка поверх шеи */}
        <path d="M -60 -668 C -30 -690 30 -690 60 -668" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M -60 -668 C -30 -690 30 -690 60 -668" fill="none" stroke={L.trim} strokeWidth={18} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g transform={`translate(0 ${-bob}) scale(${k})`}>
      {legs}
      {[-1, 1].map((s) => {
        const [hx, hy] = armPose(s);
        return <g key={`a${s}`}>
          <path d={tp([s * 140, coatTop + 50], [hx, hy], 70, 54)} fill={L.coat} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <circle cx={hx} cy={hy + 6} r={34} fill={hepu ? '#8a6238' : L.skin} stroke={INK} strokeWidth={SW} />
        </g>;
      })}
      {/* тулуп */}
      <path d={`M ${-150} ${coatTop} C ${-175} ${coatTop + 120} ${-195} ${coatBot - 60} ${-185} ${coatBot} L ${185} ${coatBot} C ${195} ${coatBot - 60} ${175} ${coatTop + 120} ${150} ${coatTop} C 70 ${coatTop - 30} -70 ${coatTop - 30} -150 ${coatTop} Z`}
        fill={L.coat} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={`M 70 ${coatTop + 10} C 120 ${coatTop + 140} 140 ${coatBot - 80} 150 ${coatBot - 4} L 185 ${coatBot} C 195 ${coatBot - 60} 175 ${coatTop + 120} 150 ${coatTop} Z`} fill={L.coatSh} opacity={0.7} />
      <path d={`M -185 ${coatBot} ${Array.from({length: 10}, (_, i) => `L ${-185 + (i + 0.5) * 37} ${coatBot + 22} L ${-185 + (i + 1) * 37} ${coatBot}`).join(' ')}`} fill={L.trim} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M -170 ${coatBot - 120} C -60 ${coatBot - 108} 60 ${coatBot - 108} 170 ${coatBot - 120}`} fill="none" stroke={INK} strokeWidth={6} opacity={0.5} />
      {/* голова сзади: капюшон или волосы */}
      {hepu ? (
        <g>
          <path d="M -150 -620 C -190 -760 -150 -930 0 -950 C 150 -930 190 -760 150 -620 C 90 -600 -90 -600 -150 -620 Z" fill="#8a6238" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M 40 -930 C 110 -900 150 -800 140 -680" fill="none" stroke="#654324" strokeWidth={16} strokeLinecap="round" opacity={0.6} />
          {[-1, 1].map((s) => [0, 1, 2, 3].map((i) => <circle key={`${s}${i}`} cx={s * (150 - i * 6 + (i === 0 ? 8 : 0))} cy={-690 - i * 60} r={20} fill="#f1e4c8" stroke={INK} strokeWidth={5} />))}
        </g>
      ) : L.hairStyle === 'hood' ? (
        <g>
          <path d="M -120 -650 C -150 -760 -110 -880 0 -890 C 110 -880 150 -760 120 -650 Z" fill={L.coat} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M -120 -650 C -150 -760 -110 -880 0 -890" fill="none" stroke={L.trim} strokeWidth={14} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {[-1, 1].map((s) => <ellipse key={s} cx={s * 92} cy={-760} rx={16} ry={24} fill={L.skin} stroke={INK} strokeWidth={5} />)}
          <path d="M -98 -720 C -110 -830 -60 -870 0 -870 C 60 -870 110 -830 98 -720 C 60 -690 -60 -690 -98 -720 Z" fill={L.hair} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {L.hairStyle === 'braids' && [-1, 1].map((s) => <path key={s} d={`M ${s * 50} -710 C ${s * 60} -640 ${s * 50} -600 ${s * 56} -540`} stroke={L.hair} strokeWidth={30} strokeLinecap="round" fill="none" />)}
          {L.hairStyle === 'long' && <path d="M -90 -730 C -100 -640 -80 -600 -60 -580 L 60 -580 C 80 -600 100 -640 90 -730 Z" fill={L.hair} stroke={INK} strokeWidth={5} />}
          {L.hairStyle === 'tail' && <path d="M 0 -760 C 30 -700 20 -640 10 -600" stroke={L.hair} strokeWidth={34} strokeLinecap="round" fill="none" />}
          {L.hairStyle === 'bun' && <circle cx={0} cy={-860} r={36} fill={L.hair} stroke={INK} strokeWidth={5} />}
          {L.hairStyle === 'band' && <path d="M -98 -770 C -40 -790 40 -790 98 -770" stroke="#b8452f" strokeWidth={16} fill="none" />}
        </g>
      )}
    </g>
  );
};

/* ---------- человек сверху: центр — макушка, руки тянутся к точкам hands (в своих координатах) ---------- */
export const TopPerson: React.FC<{look: Look | 'hepu'; hands?: [number, number][]; sleep?: boolean}> = ({look, hands = [[-120, -170], [120, -170]], sleep = false}) => {
  const L = lookOf(look), hepu = look === 'hepu';
  return (
    <g>
      {!sleep && hands.map(([hx, hy], i) => {
        const sx = i === 0 ? -130 : 130;
        return <g key={i}>
          <path d={tp([sx, -10], [hx, hy], 66, 50)} fill={L.coat} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <circle cx={hx} cy={hy} r={36} fill={hepu ? '#8a6238' : L.skin} stroke={INK} strokeWidth={SW} />
        </g>;
      })}
      <ellipse cx={0} cy={0} rx={170} ry={95} fill={L.coat} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={18} rx={150} ry={60} fill={L.coatSh} opacity={0.55} />
      {hepu || L.hairStyle === 'hood' ? (
        <g>
          <circle cx={0} cy={-6} r={92} fill={hepu ? '#8a6238' : L.coat} stroke={INK} strokeWidth={SW} />
          {Array.from({length: 9}, (_, i) => { const a = Math.PI * (1.1 + (i / 8) * 0.8); return <circle key={i} cx={Math.cos(a) * 88} cy={-6 + Math.sin(a) * 88} r={hepu ? 18 : 12} fill={L.trim} stroke={INK} strokeWidth={4} />; })}
        </g>
      ) : (
        <g>
          <circle cx={0} cy={-6} r={80} fill={L.hair} stroke={INK} strokeWidth={SW} />
          <path d="M -40 -50 C -10 -70 20 -70 44 -40" fill="none" stroke="#000" strokeWidth={6} opacity={0.25} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ---------- рука из-за края кадра: от точки from (за кадром) к to; mitten — варежка ---------- */
export const EdgeArm: React.FC<{from: [number, number]; to: [number, number]; look: Look | 'hepu'; mitten?: boolean; w?: number; children?: React.ReactNode}> = ({from, to, look, mitten = false, w = 110, children}) => {
  const L = lookOf(look);
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const cx = to[0] - Math.cos(a) * w * 0.35, cy = to[1] - Math.sin(a) * w * 0.35;
  return (
    <g>
      <path d={tp(from, [cx, cy], w, w * 0.82)} fill={L.coat} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={`M ${cx - Math.sin(a) * w * 0.45} ${cy + Math.cos(a) * w * 0.45} L ${cx + Math.sin(a) * w * 0.45} ${cy - Math.cos(a) * w * 0.45}`} stroke={L.trim} strokeWidth={w * 0.22} strokeLinecap="round" />
      <g transform={`translate(${to[0]} ${to[1]}) rotate(${(a * 180) / Math.PI})`}>
        {children}
        <ellipse cx={0} cy={0} rx={w * 0.42} ry={w * 0.36} fill={mitten ? L.coatSh : L.skin} stroke={INK} strokeWidth={SW} />
        {!mitten && <ellipse cx={w * 0.1} cy={-w * 0.3} rx={w * 0.14} ry={w * 0.1} fill={L.skin} stroke={INK} strokeWidth={5} />}
        {mitten && <ellipse cx={w * 0.05} cy={-w * 0.32} rx={w * 0.15} ry={w * 0.12} fill={L.coatSh} stroke={INK} strokeWidth={5} />}
      </g>
    </g>
  );
};

/* ---------- фоны ---------- */
export const Sky: React.FC<{id: string; top: string; bot: string; y0?: number; y1?: number}> = ({id, top, bot, y0 = 0, y1 = 1}) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1={y0} x2="0" y2={y1}><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect x={-300} y={-300} width={2600} height={1700} fill={`url(#${id})`} />
  </g>
);

export const Snowfall: React.FC<{f: number; n?: number; wind?: number; seed?: string; big?: boolean}> = ({f, n = 50, wind = 0.3, seed = 'sf', big = false}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const r1 = Math.abs(Math.sin(i * 12.9898 + seed.length * 7.3) * 43758.5453) % 1, r2 = Math.abs(Math.sin(i * 78.233 + seed.length) * 12345.678) % 1;
    const sp = 1 + r2 * 1.5;
    const x = (r1 * 2300 + f * sp * (0.5 + wind * 6)) % 2300 - 180, y = (r2 * 1200 + f * sp * 2) % 1200 - 60;
    return <circle key={i} cx={x} cy={y} r={(big ? 5 : 2.5) + r2 * (big ? 7 : 4)} fill="#ffffff" opacity={0.85} />;
  })}</g>
);
