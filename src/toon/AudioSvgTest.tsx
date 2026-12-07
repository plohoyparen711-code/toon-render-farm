// Проверка: звучит ли <Audio>, вложенный внутрь <svg> (для автозвуков в элементах kit)
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';

export const AudioSvgTest: React.FC = () => (
  <AbsoluteFill style={{background: '#333'}}>
    <svg width={1920} height={1080}>
      <g>
        <circle cx={960} cy={540} r={100} fill="#fff" />
        <Sequence from={10} durationInFrames={30} layout="none"><Audio src={staticFile('sfx/toon/thud.wav')} volume={0.8} /></Sequence>
      </g>
    </svg>
  </AbsoluteFill>
);
