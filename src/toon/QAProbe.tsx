// QA-зонд: при рендере с --props='{"qa":true}' каждый кадр пишет в лог браузера строки "QA|кадр|вид|...":
//  TEXT_CUT / TEXT_OVERLAP — надписи за краем / налезают;   TEXTN — сколько надписей видно (раз в 10 кадров)
//  CHAR — персонаж: id, действие, центр и ступни в «мировых» координатах сцены (с поправкой на камеру ToonFrame)
//  SFX — звук, который начинается в этом кадре (метка ставится Cue);   SHOT — сцена: имя, длина, кадры событий
// Лог разбирает tools/toon_qa.py (рендер с --log=verbose). Элементы с data-qa-ignore пропускаются.
import React, {useEffect} from 'react';
import {getInputProps, useCurrentFrame} from 'remotion';

const effOpacity = (el: Element | null) => {
  let o = 1;
  while (el && el.tagName.toLowerCase() !== 'body') {
    const a = el.getAttribute('opacity');
    if (a !== null) o *= parseFloat(a);
    const st = (el as HTMLElement).style?.opacity;
    if (st) o *= parseFloat(st);
    if (el.hasAttribute('data-qa-ignore')) return 0;
    el = el.parentElement;
  }
  return o;
};

// камера ToonFrame: экран = sx + cx + z·(мир − cx)  →  мир = cx + (экран − sx − cx) / z
const camOf = (el: Element): number[] => {
  const c = el.closest('[data-qa-cam]');
  if (!c) return [1, 0, 0, 0, 0];
  return (c.getAttribute('data-qa-cam') || '1,0,0,0,0').split(',').map(Number);
};
const toWorld = (x: number, y: number, cam: number[]) => {
  const [z, cx, cy, sx, sy] = cam;
  return [cx + (x - sx - cx) / z, cy + (y - sy - cy) / z];
};
const r1 = (v: number) => Math.round(v * 10) / 10;

export const QAProbe: React.FC = () => {
  const frame = useCurrentFrame();
  const qa = Boolean((getInputProps() as {qa?: boolean}).qa);
  useEffect(() => {
    if (!qa) return;
    const W = window.innerWidth, H = window.innerHeight, m = Math.max(4, W * 0.006);
    const sc = W / 1920;
    // рамка строки у рукописного шрифта выше самих букв — берём «ядро» по вертикали
    const core = (r: DOMRect) => ({left: r.left, right: r.right, width: r.width, top: r.top + r.height * 0.28, bottom: r.bottom - r.height * 0.22, height: r.height * 0.5});
    // координаты считаем относительно своего svg-кадра 1920×1080 (контейнер Remotion может стоять далеко за экраном)
    const rel = (el: Element, r: DOMRect) => {
      const svg = (el as SVGElement).ownerSVGElement || el.closest('svg');
      const b = svg ? svg.getBoundingClientRect() : ({left: 0, top: 0} as DOMRect);
      return new DOMRect(r.left - b.left, r.top - b.top, r.width, r.height);
    };
    const texts = Array.from(document.querySelectorAll('svg text'))
      .map((el) => ({el, r: core(rel(el, el.getBoundingClientRect())), t: (el.textContent || '').trim(), o: effOpacity(el)}))
      .filter((x) => x.t && x.o > 0.5 && x.r.width > 6 && x.r.height > 6);
    for (const x of texts) {
      if (x.r.left < -m || x.r.right > W + m || x.r.top < -m || x.r.bottom > H + m) {
        if (x.r.right < 0 || x.r.left > W || x.r.bottom < 0 || x.r.top > H) continue;
        console.log(`QA|${frame}|TEXT_CUT|${x.t}`);
      }
    }
    for (let i = 0; i < texts.length; i++) {
      for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i].r, b = texts[j].r;
        if (texts[i].t === texts[j].t) continue;
        const ix = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
        const iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
        const inter = ix * iy, small = Math.min(a.width * a.height, b.width * b.height);
        if (small > 0 && inter / small > 0.25) console.log(`QA|${frame}|TEXT_OVERLAP|${texts[i].t} <> ${texts[j].t}`);
      }
    }
    // рамки надписей (для TEXT_ON_FACE и «звук на надпись», 27.11)
    if (frame % 3 === 0) {
      for (const x of texts) {
        if (x.r.right < 0 || x.r.left > W || x.r.bottom < 0 || x.r.top > H) continue;
        console.log(`QA|${frame}|TEXTBOX|${x.t.replace(/\|/g, '/')}|${r1(x.r.left / sc)}|${r1(x.r.top / sc)}|${r1(x.r.right / sc)}|${r1(x.r.bottom / sc)}`);
      }
    }
    if (frame % 10 === 0) {
      const vis = texts.filter((x) => x.r.right > 0 && x.r.left < W && x.r.bottom > 0 && x.r.top < H && x.r.height > 14);
      console.log(`QA|${frame}|TEXTN|${new Set(vis.map((x) => x.t)).size}`);
    }
    // персонажи
    document.querySelectorAll('[data-qa-char]').forEach((el) => {
      if (effOpacity(el) < 0.3) return;
      const id = el.getAttribute('data-qa-char'), act = el.getAttribute('data-qa-act') || '';
      const cam = camOf(el);
      const r = rel(el, el.getBoundingClientRect());
      const [wx, wy] = toWorld((r.left + r.right) / 2 / sc, r.bottom / sc, cam);
      const raw: number[] = [];
      const feet = ['L', 'R'].map((s) => {
        const f = el.querySelector(`[data-qa-foot="${s}"]`);
        if (!f) return [NaN, NaN];
        const fr = rel(f, f.getBoundingClientRect());
        raw.push(r1((fr.left + fr.right) / 2 / sc), r1((fr.top + fr.bottom) / 2 / sc));
        return toWorld((fr.left + fr.right) / 2 / sc, (fr.top + fr.bottom) / 2 / sc, cam);
      });
      if (frame % 200 === 0) console.log(`QA|${frame}|DBG|${id}|cam=${cam.join(',')}|raw=${raw.join(',')}|W=${W}|box=${r1(r.left)},${r1(r.top)},${r1(r.right)},${r1(r.bottom)}`);
      // экранная рамка (для «появился посреди кадра»)
      console.log(`QA|${frame}|CHAR|${id}|${act}|${r1(wx)}|${r1(wy)}|${r1(feet[0][0])}|${r1(feet[0][1])}|${r1(feet[1][0])}|${r1(feet[1][1])}|${r1(r.left / sc)}|${r1(r.top / sc)}|${r1(r.right / sc)}|${r1(r.bottom / sc)}|${r1(cam[0])}|${el.closest('[data-qa-enter]') ? 1 : 0}`);
    });
    // камера кадра (для DRIFT — «всё плывёт»)
    document.querySelectorAll('[data-qa-cam]').forEach((el) => {
      if (effOpacity(el) < 0.3) return;
      console.log(`QA|${frame}|CAM|${el.getAttribute('data-qa-cam')}`);
    });
    // предметы: PROP — летящий (data-qa-prop), HELD — в руке (data-qa-held); экранный центр
    (['prop', 'held'] as const).forEach((k) => {
      document.querySelectorAll(`[data-qa-${k}]`).forEach((el) => {
        if (effOpacity(el) < 0.3) return;
        const r = rel(el, el.getBoundingClientRect());
        if (r.width < 1 && r.height < 1) return;
        console.log(`QA|${frame}|${k.toUpperCase()}|${el.getAttribute(`data-qa-${k}`)}|${r1((r.left + r.right) / 2 / sc)}|${r1((r.top + r.bottom) / 2 / sc)}`);
      });
    });
    // звуки, которые начинаются в этом кадре
    document.querySelectorAll('[data-qa-sfx]').forEach((el) => console.log(`QA|${frame}|SFX|${el.getAttribute('data-qa-sfx')}`));
    // сцены
    document.querySelectorAll('[data-qa-shot]').forEach((el) => {
      if (el.getAttribute('data-qa-first') === '1') console.log(`QA|${frame}|SHOT|${el.getAttribute('data-qa-shot')}|${el.getAttribute('data-qa-len')}|${el.getAttribute('data-qa-ev')}`);
    });
  }, [frame, qa]);
  return null;
};
