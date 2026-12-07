// Проверка дрожания: неподвижный мамонт и камера, меняется только seed фильтра boil (каждые 6 кадров).
// props {"legacy": true} — старый фильтр. Сравнение кадров 0 и 6: заливки не должны меняться.
import React from 'react';
import {AbsoluteFill, getInputProps, useCurrentFrame} from 'remotion';
import {Mammoth} from './BuryTest';
import {INK} from './HepuTest';
import {BoilFilter} from './boil';

export const BoilCheck: React.FC = () => {
  const f = useCurrentFrame();
  const legacy = Boolean((getInputProps() as {legacy?: boolean}).legacy);
  return (
    <AbsoluteFill style={{background: '#9fd3e6'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><BoilFilter seed={Math.floor(f / 6)} legacy={legacy} /></defs>
        <g filter="url(#boil)">
          <rect x={-20} y={760} width={1960} height={340} fill="#e9dfc4" stroke={INK} strokeWidth={10} />
          <rect x={300} y={430} width={260} height={180} rx={14} fill="#c98a4b" stroke={INK} strokeWidth={10} />
          <text x={430} y={540} textAnchor="middle" fontSize={64} fontWeight={800} fill={INK}>SIGN</text>
          <g transform="translate(1150 900) scale(1.1)"><Mammoth id="bc" f={0} sp={0} trunkK={0} grass={false} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
