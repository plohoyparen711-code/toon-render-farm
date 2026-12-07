// Проба обоих ригов короткомордого медведя (Arctodus simus) рядом с человеком на фоне Берингии (B1).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Bear, BearRear, Person} from './cast';
import {BG, Fonts} from './scenes';

export const BearTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Fonts />
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <BG id="B1" />
        {/* четвероногий медведь сбоку */}
        <g transform="translate(500 980) scale(1.0)">
          <Bear id="bt1" f={f} walk={1} jaw={0.25} />
        </g>
        {/* четвероногий 3/4 спереди */}
        <g transform="translate(960 980) scale(0.95)">
          <Bear id="bt2" f={f} view="q3f" />
        </g>
        {/* человек для масштаба (1,75 м) */}
        <g transform="translate(1240 980) scale(0.95)">
          <Person id="btp" f={f} />
        </g>
        {/* медведь на дыбах во весь рост (~3,6 м) */}
        <g transform="translate(1540 980) scale(0.95)">
          <BearRear id="btr" f={f} roar={0.75} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
