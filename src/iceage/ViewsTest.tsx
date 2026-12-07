// Лист ракурсов (12-04): сбоку, 3/4 спереди, анфас, 3/4 со спины, со спины — смилодон и путник.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Smilo, standLegs} from './smilo';
import {SmiloView} from './smilo_views';
import {Human, humanStand, HOLD} from './human';
import {HumanView} from './human_views';
import {View} from './views';
import {WaterholeBG} from './bg_waterhole';

// пробный кадр: путник со спины (3/4) смотрит на водопой, смилодон 3/4 спереди выходит на дальний берег
export const ViewsScene: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 70 < 4;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <WaterholeBG />
        <ellipse cx={1330} cy={500} rx={120} ry={10} fill="#2b2523" opacity={0.3} />
        <g transform="translate(1330 500) scale(0.27)"><SmiloView view="q3f" id="sc" p={{blink}} /></g>
        <ellipse cx={640} cy={1050} rx={130} ry={16} fill="#5a3e1a" opacity={0.3} />
        <g transform="translate(640 1050) scale(0.42)"><HumanView view="q3b" id="hc" p={{}} /></g>
      </svg>
    </AbsoluteFill>
  );
};

const ORDER: View[] = ['side', 'q3f', 'front', 'q3b', 'back'];
const LABEL: Record<View, string> = {side: 'сбоку', q3f: '3/4 спереди', front: 'анфас', q3b: '3/4 со спины', back: 'со спины'};

export const ViewsSheet: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 60 < 4;
  const hs = humanStand();
  return (
    <AbsoluteFill style={{background: '#8fa88a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <rect x={0} y={520} width={1920} height={6} fill="#6f8a6a" />
        <rect x={0} y={1040} width={1920} height={6} fill="#6f8a6a" />
        {ORDER.map((v, i) => {
          const x = 200 + i * 380;
          return (
            <g key={v}>
              <g transform={`translate(${x + (v === 'side' ? -20 : 0)} 520) scale(0.36)`}>
                {v === 'side' ? <Smilo id={`s${i}`} p={{dy: 0, head: 0, jaw: 0, blink, tail: 0, legs: standLegs()}} /> : <SmiloView view={v} id={`s${i}`} p={{blink}} />}
              </g>
              <g transform={`translate(${x} 1040) scale(0.27)`}>
                {v === 'side' ? <Human id={`h${i}`} p={{dy: 0, lean: 0, head: 0, blink, n: hs.n, f: hs.f, armN: {hold: HOLD}, armF: {swing: 12, bend: 8}}} /> : <HumanView view={v} id={`h${i}`} p={{blink}} />}
              </g>
              <text x={x} y={60} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={34} fill="#22301f">{LABEL[v]}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
