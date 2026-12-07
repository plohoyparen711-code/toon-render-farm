// Ролик 4 — оформление: переход «лист календаря» с титром главы, заставка «календарь листает века», финальная карточка.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {HAND_FONT, cl} from '../HepuTest';
import {Cue, ease01} from '../kit';
import {F4, Hepu4, Write, Pp, LK4} from './base4';
import {OxStreet} from './sets4a';
import {softRect, blob, ink} from '../soft';

/* лист старой бумаги закрывает кадр сверху вниз, держится с титром главы, уходит вниз */
export const PageWipe: React.FC<{dur?: number; hold?: number; out?: number; chapter?: [string, string]; title?: boolean}> = ({dur = 10, hold = 0, out, chapter, title = false}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const o = out ?? dur;
  const inK = ease01(f, 0, dur), outK = ease01(f, dur + hold, dur + hold + o);
  if (outK >= 1) return null;
  const top = -1200 + inK * 1200 + outK * 1300;
  const txt = Math.max(0, Math.min(1, (inK - 0.8) / 0.2)) * (1 - outK * 3);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" data-qa-ignore="1">
        <g transform={`translate(0 ${top})`}>
          <path d={blob([[-60, -40], [960, -20], [1980, -40], [1990, 1120], [960, 1160], [-70, 1120]], 'pw', 10)} fill="#f2e4c4" />
          {Array.from({length: 26}, (_, i) => <ellipse key={i} cx={random(`pwx${i}`) * 1920} cy={random(`pwy${i}`) * 1080} rx={60 + random(`pwr${i}`) * 140} ry={30 + random(`pwq${i}`) * 60} fill="#d8c090" opacity={0.25} />)}
          <path d={blob([[-60, 1110], [960, 1150], [1980, 1110], [1980, 1140], [960, 1180], [-60, 1140]], 'pwe', 6)} fill="#c8a870" opacity={0.7} />
          {chapter && <g opacity={Math.max(0, txt)}>
            <circle cx={960} cy={420} r={60} fill="#8a2a1a" /><text x={960} y={426} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={66} fill="#f8ecd0">{chapter[0]}</text>
            <text x={960} y={580} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={104} fill="#4a2a14">{chapter[1]}</text>
          </g>}
          {title && <text x={960} y={560} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={90} fill="#8a5a20" opacity={Math.max(0, txt)}>JAWDROP HISTORY</text>}
        </g>
        <Cue f={f} at={1} name="rustle" vol={0.1} />
      </svg>
    </AbsoluteFill>
  );
};

/* заставка: вечерний Оксфорд, Хепу с фонарём, над ним листаются страницы календаря с годами → логотип */
const YEARS = ['1096', '1325', '1636', '1823', '1889', '1977'];
export const Sting4: React.FC<{len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const flipEvery = 9, flipsEnd = YEARS.length * flipEvery;
  const t1 = ease01(f, flipsEnd + 4, flipsEnd + 22), t2 = ease01(f, flipsEnd + 12, flipsEnd + 30);
  return (
    <AbsoluteFill>
      <F4 f={f} grade="night" cam={{z: 1.15, cx: 960, cy: 600}}>
        <OxStreet f={f} id="st4" t="night" />
        <Hepu4 f={f} x={1320} y={1010} s={0.5} act="idle" outfit={{hat: 'bowler'}} />
      </F4>
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* календарь */}
          <g transform="translate(620 300)" opacity={1 - ease01(f, flipsEnd, flipsEnd + 10)}>
            <path d={softRect(-170, -130, 340, 300, 'cal', 3, 16)} fill="#f8eed6" stroke={ink('#f8eed6')} strokeWidth={6} />
            <path d={softRect(-170, -130, 340, 80, 'calt', 2, 14)} fill="#8a2a1a" />
            {YEARS.map((y, i) => { const a = f - i * flipEvery; const vis = a >= 0 && (i === YEARS.length - 1 || a < flipEvery); const flip = i < YEARS.length - 1 ? ease01(a, flipEvery - 4, flipEvery) : 0; return vis ? <g key={y} transform={`translate(0 ${-50}) scale(1 ${1 - flip}) translate(0 50)`}><text x={0} y={70} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={110} fill="#3a2410">{y}</text></g> : null; })}
          </g>
          <g opacity={t1} transform={`translate(640 400) rotate(-3) scale(${0.85 + 0.15 * t1})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={180} fill="#ffd45a" stroke="#3a1a10" strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">JAWDROP</text>
          </g>
          <g opacity={t2} transform={`translate(680 590) rotate(-3) scale(${0.85 + 0.15 * t2})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={160} fill="#f4e4b0" stroke="#3a1a10" strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">HISTORY</text>
          </g>
          <Cue f={f} at={flipsEnd + 30} name="twinkle" vol={0.1} />
          <g opacity={ease01(f, flipsEnd + 34, flipsEnd + 50)}><text x={660} y={750} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={54} fill="#f4e4b0" transform="rotate(-3 660 750)">history that makes your jaw drop</text></g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* финальная карточка: ночной Оксфорд, Хепу машет */
export const End4: React.FC<{ev: Record<string, number>; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <AbsoluteFill>
      <F4 f={f} grade="night">
        <OxStreet f={f} id="end4" t="night" />
        <Hepu4 f={f} x={1380} y={1010} s={0.5} acts={[[0, 'idle'], [Math.max(1, ev.thanks ?? 20), 'wave']]} outfit={{hat: 'bowler'}} />
      </F4>
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(600 300) rotate(-3)">
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={150} fill="#ffd45a" stroke="#3a1a10" strokeWidth={15} paintOrder="stroke">JAWDROP</text>
            <text x={30} y={150} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={130} fill="#f4e4b0" stroke="#3a1a10" strokeWidth={13} paintOrder="stroke">HISTORY</text>
          </g>
          <Write f={f} at={(ev.thanks ?? 20) + 6} x={600} y={680} text="Thanks for watching!" size={76} color="#f4e4b0" halo="#2a1408" />
          <Write f={f} at={(ev.thanks ?? 20) + 36} x={600} y={800} text="See you next time" size={56} color="#ffd45a" halo="#2a1408" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
