// Лист ракурсов зверей на quad-риге (12-04). IceQuadGrid — боковые виды с сеткой (замеры), IceQuadViews — все ракурсы.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Quad, quadStand, Species} from './quad';
import {LION} from './lion';
import {POPULATOR} from './populator';
import {BISON} from './bison';
import {DIRE_WOLF} from './wolf';
import {CAMEL} from './camel';
import {HORSE} from './horse';

import {QuadView} from './quad_views';
import {View} from './views';

const VIEWS: View[] = ['side', 'q3f', 'front', 'q3b', 'back'];
// лист: строки = звери (по 3 на кадр, page 0/1), столбцы = ракурсы
export const QuadViews: React.FC<{page: number}> = ({page}) => {
  const f = useCurrentFrame();
  const kinds = page === 0 ? ['lion', 'populator', 'bison'] : ['wolf', 'camel', 'horse'];
  return (
    <AbsoluteFill style={{background: '#8fa88a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {kinds.map((k, r) => (
          <g key={k}>
            <rect x={0} y={340 + r * 350} width={1920} height={4} fill="#6f8a6a" />
            {VIEWS.map((v, i) => (
              <g key={v} transform={`translate(${(v === 'side' ? 230 : 200) + i * 380} ${340 + r * 350}) scale(${(v === 'side' ? 0.82 : 1) * (k === 'bison' || k === 'camel' ? 0.42 : 0.44)})`}>
                <QuadView kind={k} view={v} id={`${k}${v}`} p={{blink: f % 60 < 4}} />
              </g>
            ))}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const SPS: Species[] = [LION, POPULATOR, BISON, DIRE_WOLF, CAMEL, HORSE];

export const QuadGrid: React.FC = () => (
  <AbsoluteFill style={{background: '#fff'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {SPS.map((sp, i) => {
        const x = 330 + (i % 3) * 640, y = 500 + Math.floor(i / 3) * 520, s = 0.5;
        return (
          <g key={sp.id}>
            {Array.from({length: 10}, (_, k) => <g key={k}><line x1={x - 310} x2={x + 310} y1={y - k * 100 * s} y2={y - k * 100 * s} stroke="#f88" strokeWidth={1} /><text x={x - 306} y={y - k * 100 * s - 2} fontSize={11} fill="#c44">{-k * 100}</text></g>)}
            {Array.from({length: 13}, (_, k) => <line key={'v' + k} x1={x + (k - 6) * 100 * s} x2={x + (k - 6) * 100 * s} y1={y} y2={y - 480} stroke="#88f" strokeWidth={1} />)}
            <g transform={`translate(${x} ${y}) scale(${s})`}><Quad sp={sp} id={`g${i}`} p={{dy: 0, head: 0, jaw: 0, blink: false, tail: 0, legs: quadStand(sp)}} /></g>
            <text x={x} y={y + 18} textAnchor="middle" fontSize={16}>{sp.id}</text>
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);

import {PampasBG, TallGrassBG, GrassStrip, MuseumBG} from './bgs_code';
import {Camel, Horse, Cat, Person, Bison, Glyptodont} from './cast';
// пробные кадры: звери в разных ракурсах на кодовых фонах
export const ViewsScenes: React.FC<{n: number}> = ({n}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {n === 0 && <g>
          <PampasBG />
          <g transform="translate(300 720) scale(0.36)"><Horse id="v1" f={f} view="q3f" /></g>
          <g transform="translate(460 700) scale(0.3)"><Horse id="v2" f={f + 30} view="back" /></g>
          <g transform="translate(1180 740) scale(0.36)"><Camel id="v3" f={f} view="front" /></g>
          <g transform="translate(700 790) scale(0.5)"><Glyptodont id="v4" f={f} /></g>
          <g transform="translate(1300 1010) scale(1.1)"><Cat id="v5" kind="populator" f={f} view="q3b" /></g>
        </g>}
        {n === 1 && <g>
          <TallGrassBG />
          <g transform="translate(1020 900) scale(1.2)" style={{filter: 'brightness(0.7)'}}><Cat id="v6" f={f} view="front" pose={{crouch: 0.4}} /></g>
          <GrassStrip y={520} />
          <g transform="translate(1500 1180) scale(0.9)" style={{filter: 'brightness(0.45)'}}><Person id="v7" f={f} view="q3b" /></g>
        </g>}
        {n === 2 && <g>
          <MuseumBG />
          <g transform="translate(960 905) scale(1.4)"><Cat id="v8" kind="populator" f={f} view="front" /></g>
        </g>}
      </svg>
    </AbsoluteFill>
  );
};