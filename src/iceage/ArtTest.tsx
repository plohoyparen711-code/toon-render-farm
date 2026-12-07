import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Cat, Bison, DireWolf, Sloth, Glyptodont, Camel, Person, Skull, Knife, Sky, SmoothHills, Grass, TarPool, Tree} from './art';

export const ArtTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Sky id="s" top="#2a3a6a" mid="#c87a5a" bot="#f0b070" />
        <SmoothHills id="h1" y={560} c="#6a5a6a" amp={80} />
        <SmoothHills id="h2" y={640} c="#7a7a4a" amp={40} />
        <TarPool id="tp" f={f} cx={1450} cy={760} rx={380} ry={70} />
        <Tree id="t1" x={1800} y={660} s={0.8} />
        <g transform="translate(330 700) scale(0.85)"><Cat id="c1" f={f} pose={{gape: 0.6}} /></g>
        <g transform="translate(800 700) scale(0.85)"><Cat id="c2" kind="lion" f={f} pose={{walk: 1}} /></g>
        <g transform="translate(1250 760) scale(0.6)"><Bison id="b" f={f} bellow={1} /></g>
        <g transform="translate(200 1040) scale(0.6)"><DireWolf id="w" f={f} /></g>
        <g transform="translate(560 1040) scale(0.5)"><Sloth id="sl" f={f} /></g>
        <g transform="translate(860 1040) scale(0.5)"><Glyptodont id="g" f={f} /></g>
        <g transform="translate(1100 1040) scale(0.5)"><Camel id="cm" f={f} /></g>
        <g transform="translate(1260 1040) scale(0.5)"><Person id="p" /></g>
        <g transform="translate(1450 900) scale(0.5)"><Skull id="sk" /></g>
        <g transform="translate(1700 1000) scale(0.5)"><Knife id="k" serr /></g>
        <Grass id="gr" f={f} y={1080} h={90} n={30} x0={0} x1={500} />
      </svg>
    </AbsoluteFill>
  );
};
