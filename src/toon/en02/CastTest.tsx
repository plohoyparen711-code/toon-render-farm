// Проверочный лист персонажей ролика 2: все люди + действия Хепу. Композиция CastTest (props {"page":1|2}).
import React from 'react';
import {AbsoluteFill, getInputProps, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {Hepu, HepuAct, HAND_FONT, HEPU_WALK_SPEED} from '../HepuTest';
import {Person, CAST, Act, walkX, personHand, HEPU_FUR, HEPU_EGYPT} from './people';
import {Reindeer, DEER_SPEED} from './places';
import {Human, HStyle} from './human';
import {moFrame} from './mo';

export const CastTest: React.FC = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const page = Number((getInputProps() as {page?: number}).page ?? 1);
  if (page === 9) {
    // Хепу: слева прежний (мех / Египет / шок), справа новый в стиле людей
    const acts: Act[] = ['idle', 'talk', 'walk', 'shock'];
    return (
      <AbsoluteFill style={{background: '#eef2f5'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <path d="M 520 0 L 520 1080" stroke="#24414a" strokeWidth={5} />
          <text x={260} y={56} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#24414a">был</text>
          <text x={1220} y={56} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#24414a">стал</text>
          <g transform={`translate(150 ${520 - 448 * 0.28}) scale(0.28)`}><Hepu f={f} fps={30} shockAt={99999} outfit="fur" act="idle" legs seed={3} /></g>
          <g transform={`translate(370 ${520 - 448 * 0.28}) scale(0.28)`}><Hepu f={f} fps={30} shockAt={0} shockStyle="jaw" shockLen={9999} outfit="fur" act="idle" legs seed={4} /></g>
          <g transform={`translate(150 ${1040 - 448 * 0.28}) scale(0.28)`}><Hepu f={f} fps={30} shockAt={99999} outfit="egypt" act="idle" legs seed={5} /></g>
          <g transform={`translate(370 ${1040 - 448 * 0.28}) scale(0.28)`}><Hepu f={f} fps={30} shockAt={99999} outfit="egypt" act="point" legs seed={6} /></g>
          {acts.map((a, i) => <g key={`f${a}`} transform={`translate(${680 + i * 330} 520) scale(0.5)`}><Person id={`hf${i}`} f={f} look={HEPU_FUR} act={a} t={1} /></g>)}
          {(['idle', 'point', 'walk', 'shock'] as Act[]).map((a, i) => <g key={`e${a}`} transform={`translate(${680 + i * 330} 1040) scale(0.5)`}><Person id={`he${i}`} f={f} look={HEPU_EGYPT} act={a} t={1} /></g>)}
          {['стоит', 'говорит', 'идёт (профиль)', 'шок — челюсть'].map((l, i) => <text key={l} x={680 + i * 330} y={56} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={30} fill="#5a6a72">{l}</text>)}
        </svg>
      </AbsoluteFill>
    );
  }
  if (page === 8) {
    // просторно: говорит (анфас), идёт и несёт (профиль), бросок крупно (профиль) с камнем, который вылетает из руки
    const T = 60, tt = (f % T) / T;
    const rel = tt >= 0.6, k = rel ? Math.min(1, (tt - 0.6) / 0.4) : 0;
    const hand = personHand('bt', CAST.mother, 'throw', f, 0.6, 1);
    const sx = 1440 + hand[0] * 0.62, sy = 1020 + hand[1] * 0.62;
    return (
      <AbsoluteFill style={{background: '#eef2f5'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <path d="M 0 1020 L 1920 1020" stroke="#c4ccd4" strokeWidth={3} />
          <g transform="translate(190 1020) scale(0.62)"><Person id="bt1" f={f} look={CAST.hunter} act="talk" /></g>
          <g transform={`translate(${430 + ((f * 3.2) % 500)} 1020) scale(0.62)`}><Person id="bt2" f={f} look={CAST.youth} act="walk" /></g>
          <g transform="translate(1050 1020) scale(0.62)"><Person id="bt3" f={f} look={CAST.red} act="carry" hold={<rect x={-60} y={-40} width={120} height={70} rx={10} fill="#efe2c2" stroke="#1d100b" strokeWidth={6} />} holdName="box" /></g>
          <g transform="translate(1440 1020) scale(0.62)"><Person id="bt" f={f} look={CAST.mother} act="throw" t={tt} hold={!rel ? <circle r={22} fill="#8e9aa3" stroke="#1d100b" strokeWidth={6} /> : undefined} holdName="stone" /></g>
          {rel && <circle cx={sx + k * 420} cy={sy - Math.sin(k * Math.PI) * 160 + k * 380} r={22 * 0.62} fill="#8e9aa3" stroke="#1d100b" strokeWidth={4} />}
          {['talk', 'walk', 'carry', 'throw'].map((a, i) => <text key={a} x={[190, 680, 1050, 1440][i]} y={70} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#24414a">{a}</text>)}
        </svg>
      </AbsoluteFill>
    );
  }
  if (page === 7) {
    // руки, кисти, ботинки крупно: стоит, идёт, говорит, показывает, несёт, бросает
    const acts: Act[] = ['idle', 'walk', 'talk', 'point', 'carry', 'throw'];
    return (
      <AbsoluteFill style={{background: '#eef2f5'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {acts.map((a, i) => <g key={a} transform={`translate(${170 + i * 316} 1040) scale(0.95)`}><Person id={`ar${i}`} f={f + i * 5} look={i % 2 ? CAST.mother : CAST.hunter} act={a} t={(f % 40) / 40} /></g>)}
          {acts.map((a, i) => <text key={`t${a}`} x={170 + i * 316} y={60} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={40} fill="#24414a">{a}</text>)}
        </svg>
      </AbsoluteFill>
    );
  }
  if (page === 6) {
    // лица крупно (вариант A, новые глаза) + те же люди в рост
    const who = [CAST.hunter, CAST.mother, CAST.girl, CAST.elder, CAST.hooded, CAST.youth];
    return (
      <AbsoluteFill style={{background: '#eef2f5'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs><clipPath id="faceClip"><rect x={0} y={0} width={1920} height={640} /></clipPath></defs>
          <g clipPath="url(#faceClip)">
            {who.map((lk, i) => <g key={i} transform={`translate(${170 + i * 316} ${1300}) scale(${lk.age === 'kid' ? 1.65 : 1.25})`}><Human look={lk} style="A" f={f} id={`fc${i}`} mood={i === 2 || i === 4 ? 'happy' : 'neutral'} /></g>)}
          </g>
          <path d="M 0 640 L 1920 640" stroke="#24414a" strokeWidth={5} />
          {who.map((lk, i) => <g key={i} transform={`translate(${170 + i * 316} ${1060}) scale(0.4)`}><Human look={lk} style="A" f={f} id={`fb${i}`} mood={i === 2 || i === 4 ? 'happy' : 'neutral'} /></g>)}
        </svg>
      </AbsoluteFill>
    );
  }
  if (page === 5) {
    // новый рисунок людей: три варианта пропорций (A, B, C) — одни и те же люди, стоят / идут / бросают
    const who = [CAST.hunter, CAST.mother, CAST.girl, CAST.elder, CAST.hooded, CAST.youth];
    const row = (st: HStyle, y: number, label: string) => (
      <g key={st}>
        <text x={1415} y={y - 170} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={110} fill="#24414a">{st}</text>{label.split(' — ')[1].split(', ').map((l, j) => <text key={j} x={1415} y={y - 110 + j * 36} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={30} fill="#24414a">{l}</text>)}
        {who.map((lk, i) => <g key={i} transform={`translate(${130 + i * 225} ${y}) scale(0.36)`}><Human look={lk} style={st} f={f} id={`${st}${i}`} mood={i === 2 ? 'happy' : 'neutral'} /></g>)}
        <g transform={`translate(${1600} ${y}) scale(0.36)`}><Human look={CAST.healer} style={st} pose={moFrame('walk2', f * 0.77 + 9)} f={f} /></g>
        <g transform={`translate(${1800} ${y}) scale(0.36)`}><Human look={CAST.red} style={st} pose={moFrame('throw', 25)} f={f} /></g>
      </g>
    );
    return (
      <AbsoluteFill style={{background: '#eef2f5'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {[350, 710, 1060].map((y) => <path key={y} d={`M 0 ${y} L 1920 ${y}`} stroke="#c4ccd4" strokeWidth={3} />)}
          {row('A', 350, 'A — аккуратный мульт')}
          {row('B', 710, 'B — ближе к человеку')}
          {row('C', 1060, 'C — простой, крупная голова')}
        </svg>
      </AbsoluteFill>
    );
  }
  if (page === 4) {
    // «было / стало»: слева прежняя анимация, справа мокап CMU на тех же человечках
    const col = (mocap: boolean, x0: number) => (
      <g key={String(mocap)}>
        <text x={x0 + 470} y={70} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={58} fill="#24414a">{mocap ? 'стало (мокап)' : 'было'}</text>
        {[0, 1].map((i) => <g key={i} transform={`translate(${x0 + 40 + walkX(0, f, 0.36) + i * 300} 420) scale(0.36)`}><Person id={`w${i}`} f={f} look={i ? CAST.mother : CAST.hunter} act="walk" mocap={mocap} /></g>)}
        <g transform={`translate(${x0 + 150} 760) scale(0.36)`}><Person id="t1" f={f} look={CAST.youth} act="throw" t={(f % 45) / 45} mocap={mocap} /></g>
        <g transform={`translate(${x0 + 420} 760) scale(0.36)`}><Person id="v1" f={f} look={CAST.healer} act="wave" mocap={mocap} /></g>
        <g transform={`translate(${x0 + 640} 760) scale(0.36)`}><Person id="d1" f={f} look={CAST.girl} act="dance" mocap={mocap} /></g>
        <g transform={`translate(${x0 + 840} 760) scale(0.36)`}><Person id="d2" f={f + 13} look={CAST.boy} act="dance" mocap={mocap} /></g>
        <g transform={`translate(${x0 + 40 + walkX(0, f, 0.3)} 1040) scale(0.3)`}><Person id="w3" f={f} look={CAST.elder} act="walk" mocap={mocap} /></g>
        <g transform={`translate(${x0 + 340 + walkX(0, f, 0.26)} 1040) scale(0.26)`}><Person id="w4" f={f} look={CAST.girl} act="walk" mocap={mocap} /></g>
      </g>
    );
    return (
      <AbsoluteFill style={{background: '#eef2f5'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <path d="M 0 420 L 1920 420 M 0 760 L 1920 760 M 0 1040 L 1920 1040" stroke="#b8c4cc" strokeWidth={3} />
          <path d="M 960 0 L 960 1080" stroke="#24414a" strokeWidth={6} />
          <defs><clipPath id="ctL"><rect x={0} y={0} width={958} height={1080} /></clipPath><clipPath id="ctR"><rect x={962} y={0} width={958} height={1080} /></clipPath></defs>
          <g clipPath="url(#ctL)">{col(false, 0)}</g>
          <g clipPath="url(#ctR)">{col(true, 960)}</g>
        </svg>
      </AbsoluteFill>
    );
  }
  if (page === 3) {
    // «луковая калька» ходьбы: 7 кадров цикла поверх друг друга, персонаж едет с правильной скоростью
    const ks = [0, 4, 8, 12, 16, 20, 24];
    return (
      <AbsoluteFill style={{background: '#eef2f5'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <path d="M 0 330 L 1920 330 M 0 690 L 1920 690 M 0 1030 L 1920 1030" stroke="#9aa" strokeWidth={3} />
          {ks.map((k) => <g key={`p${k}`} opacity={0.35} transform={`translate(${walkX(200, f + k, 0.32)} 330) scale(0.32)`}><Person id="ctw" f={f + k} look={CAST.hunter} act="walk" /></g>)}
          {ks.map((k) => <g key={`h${k}`} opacity={0.35} transform={`translate(${200 + HEPU_WALK_SPEED * 0.22 * (f + k)} ${690 - 448 * 0.22}) scale(0.22)`}><Hepu f={f + k} fps={30} shockAt={99999} outfit="fur" act="idle" legs walk={1} seed={3} /></g>)}
          {ks.map((k) => <g key={`d${k}`} opacity={0.35} transform={`translate(${200 + DEER_SPEED * 0.9 * (f + k)} 1030) scale(0.9)`}><Reindeer f={f + k} id="ctd" walk /></g>)}
          <g transform="translate(1300 330) scale(0.32)"><Person id="cts" f={f} look={CAST.granny} act="sit" /></g>
          <g transform="translate(1560 330) scale(0.32)"><Person id="ctd2" f={f} look={CAST.girl} act="dance" /></g>
          <g transform="translate(1780 330) scale(0.32)"><Person id="ctt" f={f} look={CAST.mother} act="throw" t={(f % 30) / 30} /></g>
          <g transform="translate(1400 690) scale(0.32)"><Person id="ctf" f={f} look={CAST.healer} act="flute" /></g>
          <g transform="translate(1700 690) scale(0.32)"><Person id="ctw2" f={f} look={CAST.elder} act="work" /></g>
        </svg>
      </AbsoluteFill>
    );
  }
  if (page === 2) {
    const acts: HepuAct[] = ['idle', 'shiver', 'warmHands', 'wave', 'point', 'laugh', 'think', 'talk', 'eat', 'cheer'];
    return (
      <AbsoluteFill style={{background: '#dfe8ef'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {acts.map((a, i) => (
            <g key={a} transform={`translate(${110 + (i % 5) * 380} ${i < 5 ? 470 : 1010}) scale(0.3)`}>
              <Hepu f={f} fps={30} shockAt={99999} outfit="fur" act={a} legs walk={0} seed={i + 1} puff={a === 'shiver'} />
              <text x={0} y={560} textAnchor="middle" fontFamily={HAND_FONT} fontSize={120} fontWeight={700}>{a}</text>
            </g>
          ))}
        </svg>
      </AbsoluteFill>
    );
  }
  const ids = Object.keys(CAST);
  const acts: Act[] = ['idle', 'walk', 'talk', 'point', 'wave', 'dance', 'work', 'carry', 'sit', 'scared'];
  return (
    <AbsoluteFill style={{background: '#e9eef2'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {ids.map((k, i) => (
          <g key={k} transform={`translate(${110 + (i % 5) * 380} ${i < 5 ? 500 : 1040}) scale(0.48)`}>
            <Person id={`ct${k}`} f={f} look={CAST[k]} act={acts[i % acts.length]} />
            <text x={0} y={70} textAnchor="middle" fontFamily={HAND_FONT} fontSize={60} fontWeight={700}>{k} · {acts[i % acts.length]}</text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
