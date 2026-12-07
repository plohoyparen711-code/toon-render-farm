// Jawdrop History — ролик 2 «Surviving the Ice Age» (сборка 24.11.2026, голос Marcus).
// Голос: public/voice/en02/p1..p9.mp3 (+ .words.json). Сцены и события стоят на словах озвучки:
// A[i]('фраза') — секунда начала фразы в части i (src/toon/words.ts), поэтому при переозвучке ничего не надо пересчитывать.
// Черновик: powershell -File tools/toon_render.ps1 -Comp En02 -Name en02; финал 1440p — -Scale 1.3333333333333333 после одобрения.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BoilCtx} from '../boil';
import {IceSting, IceEnd, IceChapter, FrostWipe} from './ui';
import {CamCtx, CamMove} from '../camMove';
import {HoleCtx} from '../kit';
import {LightCtx, SceneLight} from './light';
import * as IA from './insertsA';
import * as IB from './insertsB';
import {Mood, track} from '../music';
import {QAProbe} from '../QAProbe';
import {wordsAt} from '../words';
import * as A from './scenesA';
import * as B from './scenesB';
import w1 from '../../../public/voice/en02/p1.words.json';
import w2 from '../../../public/voice/en02/p2.words.json';
import w3 from '../../../public/voice/en02/p3.words.json';
import w4 from '../../../public/voice/en02/p4.words.json';
import w5 from '../../../public/voice/en02/p5.words.json';
import w6 from '../../../public/voice/en02/p6.words.json';
import w7 from '../../../public/voice/en02/p7.words.json';
import w8 from '../../../public/voice/en02/p8.words.json';
import w9 from '../../../public/voice/en02/p9.words.json';

const FPS = 30;
const WJ = [w1, w2, w3, w4, w5, w6, w7, w8, w9];
const VOICE = WJ.map((w) => Math.round(w.duration * 100) / 100);
const [a1, a2, a3, a4, a5, a6, a7, a8, a9] = WJ.map((w, i) => wordsAt(w, `p${i + 1}`));
// TAIL — сколько держится финальная карточка после голоса (отзыв 25.11: 15 с — слишком долго; ~10 с всего с фразой)
const LEAD = 0.4, GAP = 1.2, LOGO = 6.5, TAIL = 6;

const starts: number[] = [];
{
  let t = LEAD;
  VOICE.forEach((d, i) => {
    starts.push(t);
    t += d + (i === 0 ? LEAD + LOGO : GAP);
  });
}
const LAST = VOICE.length - 1;
export const LOGO_AT = starts[0] + VOICE[0] + 0.2;
export const EN02_SEC = starts[LAST] + VOICE[LAST] + TAIL;

type R = (sec: number) => number;
type Shot = {s: number; el: (r: R, len: number) => React.ReactNode; name: string};

// событие на слове (чуть раньше начала слова, чтобы картинка успела появиться к звуку)
// кадры событий каждой сцены собираются для QA-зонда (событие вне сцены = его никто не увидит)
let evSink: number[] | null = null;
const E = (at: (p: string, n?: number) => number, r: R) => (p: string, n = 1, off = -0.15) => { const v = r(at(p, n) + off); if (evSink) evSink.push(v); return v; };
const ShotTag: React.FC<{name: string; len: number; evs: number[]; from?: number; holes?: [number, number][]; children: React.ReactNode}> = ({name, len, evs, from = 0, holes = [], children}) => {
  const f = useCurrentFrame();
  // под врезкой сцена скрыта; после врезки — снова «первый кадр» для QA (там склейка)
  const hidden = holes.some(([a, b]) => from + f >= a && from + f < b);
  const back = holes.some(([, b]) => from + f === b);
  return (
    <AbsoluteFill data-qa-shot={hidden ? undefined : name} data-qa-len={len} data-qa-ev={evs.join(',')} data-qa-first={f === 0 || back ? '1' : '0'} style={{opacity: hidden ? 0 : 1}}>
      <HoleCtx.Provider value={{from, holes}}>{children}</HoleCtx.Provider>
    </AbsoluteFill>
  );
};


const P1: Shot[] = [
  {s: 0, name: 'ночь', el: (r, len) => { const e = E(a1, r); return <A.Hook1 len={len} ev={{ago: e('twenty'), ice: e('ice age'), minus: e('thirty degrees'), houses: e('no houses'), shops: e('no shops'), heating: e('no heating'), wind: e('wind never')}} />; }},
  {s: a1('and yet') - 0.2, name: 'люди жили', el: (r, len) => { const e = E(a1, r); return <A.Hook2 len={len} ev={{lived: e('and yet'), hunted: e('hunted'), built: e('built homes'), parties: e('threw parties'), music: e('played music')}} />; }},
  {s: a1('so how did') - 0.2, name: 'обезьяна', el: (r, len) => { const e = E(a1, r); return <A.Hook3 len={len} ev={{ape: e('hairless'), coldest: e('coldest'), find: e("let's find")}} />; }},
];

const P2: Shot[] = [
  {s: 0, name: 'термометр', el: (r, len) => { const e = E(a2, r); return <A.Cold1 len={len} ev={{six: e('six degrees'), avg: e('on average'), much: e('sound like much')}} />; }},
  {s: a2('but it was enough') - 0.2, name: 'карта льдов', el: (r) => { const e = E(a2, r); return <A.Cold2Map ev={{bury: e('bury'), canada: e('canada'), scand: e('scandinavia')}} />; }},
  {s: a2('kilometers') - 0.4, name: 'стена льда', el: (r, len) => { const e = E(a2, r); return <A.IceWall len={len} ev={{km: e('kilometers')}} />; }},
  {s: a2('and to pull') - 0.2, name: 'море уходит', el: (r, len) => { const e = E(a2, r); return <A.SeaDrop len={len} ev={{sea: e('sea level'), meters: e('meters')}} />; }},
  {s: a2('so much water') - 0.2, name: 'Берингия', el: (r) => { const e = E(a2, r); return <A.BeringWalk ev={{land: e('locked'), walk: e('walk from'), dry: e('dry land')}} />; }},
  {s: a2('in the north') - 0.2, name: 'зима и лето', el: (r, len) => { const e = E(a2, r); return <A.Seasons len={len} ev={{winters: e('winters'), summers: e('summers'), trees: e('trees were'), wind: e('the wind blew')}} />; }},
  {s: a2('by then') - 0.2, name: 'виды людей', el: (r, len) => { const e = E(a2, r); return <A.Species len={len} ev={{neand: e('neanderthals'), gone: e('already gone'), us: e('us', 1)}} />; }},
  {s: a2('and we are') - 0.2, name: 'без меха', el: (r, len) => { const e = E(a2, r); return <A.NoFur len={len} ev={{fur: e('no fur'), blubber: e('no blubber'), africa: e('africa'), invent: e('invented')}} />; }},
];

const P3: Shot[] = [
  {s: 0, name: 'шитьё', el: (r, len) => { const e = E(a3, r); return <A.Sewing len={len} ev={{clothing: e('clothing'), notjust: e('not just')}} />; }},
  {s: a3('ice age people made') - 0.2, name: 'игла', el: (r, len) => { const e = E(a3, r); return <A.NeedleMacro len={len} ev={{needles: e('bone needles'), eye: e('real eye'), sinew: e('sinew')}} />; }},
  {s: a3('with them') - 0.2, name: 'одевание', el: (r, len) => { const e = E(a3, r); return <A.DressUp len={len} ev={{sewed: e('sewed'), parkas: e('parkas'), trousers: e('trousers'), mittens: e('mittens', 1), boots: e('boots'), layers: e('layers')}} />; }},
  {s: a3('they chose') - 0.2, name: 'олений волос', el: (r, len) => { const e = E(a3, r); return <A.HairZoom len={len} ev={{reindeer: e('reindeer'), hollow: e('hollow'), air: e('trapped air'), warmest: e('warmest')}} />; }},
  {s: a3("here's the first") - 0.2, name: 'вши', el: (r, len) => { const e = E(a3, r); return <A.Lice len={len} ev={{jaw: e('jaw'), lice: e('lice', 1), only: e('only in'), dna: e('dna'), eighty: e('years ago'), older: e('older')}} />; }},
  {s: a3('good clothing') - 0.2, name: 'варежка', el: (r, len) => { const e = E(a3, r); return <A.MittenTear len={len} ev={{life: e('life and death'), torn: e('torn'), fingers: e('fingers')}} />; }},
];

const P4: Shot[] = [
  {s: 0, name: 'нет дерева', el: (r, len) => { const e = E(a4, r); return <A.NoWood len={len} ev={{shelter: e('shelter'), wood: e('no wood'), mammoths: e('mammoths', 1)}} />; }},
  {s: a4('at a site') - 0.2, name: 'Костёнки', el: (r, len) => { const e = E(a4, r); return <A.Kostenki len={len} ev={{kost: e('kostenki'), circle: e('huge circle'), years: e('years ago'), bones: e('bones of'), sixty: e('mammoths', 2), jaw: e('dropper number two'), one: e('one building')}} />; }},
  {s: a4('in ukraine') - 0.2, name: 'Украина', el: (r, len) => { const e = E(a4, r); return <A.Ukraine len={len} ev={{ukraine: e('ukraine'), round: e('round huts'), hides: e('hides'), pits: e('dug pits'), meat: e('store meat'), freezer: e('natural freezer')}} />; }},
  {s: a4('then came fire') - 0.2, name: 'огонь', el: (r, len) => { const e = E(a4, r); return <A.FireStart len={len} ev={{strike: e('strike'), flint: e('flint'), pyrite: e('pyrite'), sparks: e('sparks'), grass: e('dry grass')}} />; }},
  {s: a4('but with so few') - 0.2, name: 'кости в костре', el: (r, len) => { const e = E(a4, r); return <A.BoneFire len={len} ev={{what: e('what did'), bones: e('bones', 3), fat: e('fat burns'), jaw3: e('number three'), skeletons: e('skeletons')}} />; }},
  {s: a4('inside small') - 0.2, name: 'светильник', el: (r, len) => { const e = E(a4, r); return <A.LampNight len={len} ev={{lamps: e('stone lamps'), fat: e('animal fat'), nights: e('winter nights')}} />; }},
];

const P5: Shot[] = [
  {s: 0, name: 'еда', el: (r, len) => { const e = E(a5, r); return <B.Food len={len} ev={{energy: e('burns energy'), meat: e('fat and meat'), reindeer: e('reindeer', 1), horses: e('horses'), bison: e('bison'), mammoths: e('sometimes mammoths')}} />; }},
  {s: a5('hunting a mammoth') - 0.2, name: 'следы', el: (r, len) => { const e = E(a5, r); return <B.Tracks len={len} ev={{rare: e('rare'), dangerous: e('dangerous')}} />; }},
  {s: a5('most days') - 0.2, name: 'обычные дни', el: (r, len) => { const e = E(a5, r); return <B.Menu len={len} ev={{reindeer: e('reindeer', 2), fish: e('fish'), birds: e('birds'), plants: e('plants')}} />; }},
  {s: a5('to hunt big') - 0.2, name: 'копьеметалка', el: (r, len) => { const e = E(a5, r); return <B.Thrower len={len} ev={{invented: e('spear thrower'), stick: e('simple stick'), throw: e('throw a spear'), faster: e('faster'), farther: e('farther'), arm: e('arm alone')}} />; }},
  {s: a5('meat was dried') - 0.2, name: 'сушка', el: (r, len) => { const e = E(a5, r); return <B.Dry len={len} ev={{dried: e('dried'), frozen: e('frozen'), waste: e('waste')}} />; }},
  {s: a5('and they found') - 0.2, name: 'волк', el: (r, len) => { const e = E(a5, r); return <B.WolfDog len={len} ev={{wolves: e('wolves'), leftovers: e('leftovers'), generations: e('generations'), dogs: e('dogs'), helpers: e('helpers'), guards: e('guards'), warm: e('warm companions')}} />; }},
];

const P6: Shot[] = [
  {s: 0, name: 'путь в Америку', el: (r) => { const e = E(a6, r); return <B.TrekMap ev={{land: e('remember'), beringia: e('beringia'), notbridge: e('narrow bridge'), mammoths: e('mammoths'), walk: e('followed'), americas: e('the americas')}} />; }},
  {s: a6('how early') - 0.2, name: 'следы у озера', el: (r, len) => { const e = E(a6, r); return <B.LakeShore len={len} ev={{newmexico: e('new mexico'), lake: e('ancient lake'), footprints: e('footprints'), children: e('children'), over: e('over'), jaw: e('number four')}} />; }},
  {s: a6('kids were') - 0.2, name: 'дети у озера', el: (r, len) => { const e = E(a6, r); return <B.Splash len={len} ev={{ice: e('ice sheets')}} />; }},
];

const P7: Shot[] = [
  {s: 0, name: 'утро', el: (r, len) => { const e = E(a7, r); return <B.Morning len={len} ev={{wake: e('you wake'), furs: e('pile of furs'), fire: e('kept alive'), breakfast: e('breakfast')}} />; }},
  {s: a7('then there') - 0.2, name: 'работа', el: (r, len) => { const e = E(a7, r); return <B.CampPan len={len} ev={{work: e('work'), scraping: e('scraping'), sewing: e('sewing'), fixing: e('fixing'), collecting: e('collecting')}} />; }},
  {s: a7('kids learn') - 0.2, name: 'дети учатся', el: (r, len) => { const e = E(a7, r); return <B.Knap len={len} ev={{watching: e('watching'), chip: e('chip'), blade: e('sharp blade'), fingers: e('fingers')}} />; }},
  {s: a7('some people') - 0.2, name: 'дела', el: (r, len) => { const e = E(a7, r); return <B.Chores len={len} ev={{hunting: e('hunting'), traps: e('traps'), water: e('carry water')}} />; }},
  {s: a7('and when the short') - 0.2, name: 'вечер', el: (r, len) => { const e = E(a7, r); return <B.Story len={len} ev={{shared: e('food is shared'), dogs: e('dogs sleep'), story: e('tells a story')}} />; }},
];

const P8: Shot[] = [
  {s: 0, name: 'флейта', el: (r, len) => { const e = E(a8, r); return <B.FluteCave len={len} ev={{culture: e('had culture'), germany: e('germany'), flutes: e('carved flutes'), ivory: e('ivory'), holes: e('finger holes'), jaw5: e('number five'), oldest: e('oldest known')}} />; }},
  {s: a8('they painted') - 0.2, name: 'роспись', el: (r, len) => { const e = E(a8, r); return <B.Painting len={len} ev={{painted: e('painted'), move: e('them move')}} />; }},
  {s: a8('they carved') - 0.2, name: 'фигурки', el: (r, len) => { const e = E(a8, r); return <B.Carving len={len} ev={{figures: e('little figures'), jewelry: e('jewelry')}} />; }},
  {s: a8('and traded') - 0.2, name: 'обмен', el: (r) => { const e = E(a8, r); return <B.TradeMap ev={{traded: e('traded'), hundreds: e('hundreds')}} />; }},
  {s: a8('these people') - 0.2, name: 'тот же мозг', el: (r, len) => { const e = E(a8, r); return <B.Brains len={len} ev={{brains: e('same brains'), you: e('you and me'), snow: e('more snow')}} />; }},
  {s: a8('and that might') - 0.2, name: 'вместе', el: (r, len) => { const e = E(a8, r); return <B.Together len={len} ev={{alone: e('survived alone'), family: e('family'), friends: e('friends'), sharing: e('sharing food'), knowledge: e('knowledge'), songs: e('songs')}} />; }},
];

const P9: Shot[] = [
  {s: 0, name: 'таяние', el: (r, len) => { const e = E(a9, r); return <B.Thaw len={len} ev={{years: e('years ago'), melt: e('began to melt')}} />; }},
  {s: a9("so here's the final") - 0.2, name: 'наследие', el: (r, len) => { const e = E(a9, r); return <B.Legacy len={len} ev={{jaw: e('final jaw'), every: e('every person'), needle: e('the needle'), coat: e('warm coat'), home: e('the home'), fire: e('the fire'), music: e('the music'), still: e('still with us')}} />; }},
  {s: a9('next time', 1) - 0.2, name: 'анонс', el: (r, len) => { const e = E(a9, r); return <B.Teaser len={len} ev={{next: e('next time'), cleo: e('cleopatra'), iphone: e('iphone'), pyramid: e('great pyramid'), closer: e('closer in time')}} />; }},
  {s: a9('this is jaw') - 0.2, name: 'финал', el: (r, len) => { const e = E(a9, r); return <IceEnd len={len} ev={{closed: e('jaw closed')}} />; }},
];

const PARTS = [P1, P2, P3, P4, P5, P6, P7, P8, P9];

// камера (отзыв 5): никаких добавленных приближений — ни наездов, ни склеек на крупный план того же кадра.
// Разнообразие — за счёт разных сцен и композиций, а не зума. angles оставлены пустыми намеренно.
type CamSpec = {angles?: [number, number, number, number, number][]};
const CAMS: Record<string, CamSpec> = {};
const camFor = (name: string, len: number, evs: number[]): CamMove => {
  const c = CAMS[name] ?? {};
  const angles = (c.angles ?? []).flatMap(([a, b, z, x, y]) => {
    const fa = evs[a];
    if (fa === undefined) return [];
    const fb = b < 0 ? fa - b : evs[b] ?? fa + 80;
    return [[Math.max(0, fa - 2), Math.min(len, fb - 2), z, x, y] as [number, number, number, number, number]];
  });
  return {kind: 'still', len, evs, punch: false, angles};
};
// СВЕТ сцен (отзыв 5): ночь и интерьеры — темнота с тёплыми пятнами от огня/ламп; надписи не затемняются
const FIRE = '#ff9a40';
const LIGHTS: Record<string, SceneLight> = {
  'кости в костре': {dark: 0.45, tint: '#02040c', pools: [{x: 960, y: 830, r: 950, c: FIRE, k: 0.7, flick: 0.06}]},
  'волк': {dark: 0.5, tint: '#02040c', pools: [{x: 700, y: 890, r: 850, c: FIRE, k: 0.7, flick: 0.06}]},
  'вечер': {dark: 0.45, tint: '#02040c', pools: [{x: 960, y: 880, r: 950, c: FIRE, k: 0.7, flick: 0.06}]},
  'фигурки': {dark: 0.4, tint: '#02040c', pools: [{x: 900, y: 920, r: 850, c: FIRE, k: 0.6, flick: 0.06}]},
  'вместе': {dark: 0.4, tint: '#02040c', pools: [{x: 960, y: 880, r: 950, c: FIRE, k: 0.7, flick: 0.06}]},
  'светильник': {dark: 0.45, tint: '#050202', pools: [{x: 1000, y: 1000, r: 800, c: FIRE, k: 0.6, flick: 0.06}, {x: 1430, y: 690, r: 520, c: '#ffc070', k: 0.6, flick: 0.04}]},
  'утро': {dark: 0.3, tint: '#050202', pools: [{x: 1100, y: 1000, r: 700, c: FIRE, k: 0.5, flick: 0.05}, {x: 1740, y: 900, r: 620, c: '#dfeeff', k: 0.5}, {x: 960, y: 320, r: 520, c: '#fff6d6', k: 0.4}]},
  'флейта': {dark: 0.35, tint: '#030100', pools: [{x: 1600, y: 480, r: 1000, c: '#ffa040', k: 0.6, flick: 0.07}]},
  'роспись': {dark: 0.35, tint: '#030100', pools: [{x: 360, y: 480, r: 1000, c: '#ffa040', k: 0.6, flick: 0.07}]},
  'виды людей': {dark: 0.35, tint: '#030100', pools: [{x: 1680, y: 480, r: 1000, c: '#ffa040', k: 0.6, flick: 0.07}]},
};

// ВРЕЗКИ (отзыв 5, референс Paper Billions): короткие кадры 2–3 с с другой композицией поверх основной сцены,
// по словам диктора. Сцена под врезкой скрыта (и её звуки молчат), потом продолжается.
// [часть 0..8, фраза, вхождение, длительность с, компонент]
type Ins = [number, string, number, number, React.FC<{len: number}>];
const INSERTS: Ins[] = [
  [0, 'imagine', 1, 3.4, IA.WakeTop],
  [0, 'outside', 1, 3.3, IA.DoorOut],
  [0, 'and the wind never', 1, 2.5, IA.BackBlizzard],
  [0, "let's find", 1, 2.4, IA.GlacierLow],
  [1, 'winters', 1, 2.5, IA.DarkTent],
  [1, 'the wind blew', 1, 2.3, IA.SteppeBack],
  [1, 'so everything', 1, 3.0, IA.ToolsTop],
  [2, 'not just', 1, 2.6, IA.FurSlip],
  [2, 'sewed', 1, 1.9, IA.SewTop],
  [2, 'they chose', 1, 2.6, IA.HunterReindeer],
  [2, 'scientists figured', 1, 2.8, IA.LabNight],
  [2, 'good clothing', 1, 1.8, IA.PairBlizzard],
  [3, 'archaeologists', 1, 2.4, IA.DigTop],
  [3, 'skulls', 1, 2.6, IA.BoneWallLow],
  [3, 'built round', 1, 4.6, IA.HutBuild],
  [3, 'dug pits', 1, 2.6, IA.PitTop],
  [3, 'bones are full', 1, 2.8, IA.MarrowMacro],
  [3, 'heated their', 1, 2.6, IA.HutNight],
  [3, 'flickering', 1, 2.6, IA.ShadowPlay],
  [4, 'ate fat', 1, 2.6, IB.MealTop],
  [4, 'to hunt big', 1, 2.2, IB.HuntersBison],
  [4, 'unexpected', 1, 2.6, IB.EyesDark],
  [4, 'guards', 1, 2.0, IB.DogGuard],
  [4, 'warm companions', 1, 2.4, IB.SleepDogTop],
  [5, 'remember', 1, 3.0, IB.SeabedTop],
  [5, 'narrow', 1, 2.6, IB.HerdVista],
  [5, 'and people followed', 1, 2.4, IB.FollowLine],
  [5, 'step by step', 1, 2.2, IB.FeetMacro],
  [5, 'no human', 1, 2.2, IB.NewLand],
  [5, 'researchers found', 1, 2.6, IB.MeasureTop],
  [6, 'breakfast', 1, 2.4, IB.BreakfastTop],
  [6, 'scraping', 1, 2.0, IB.ScrapeTop],
  [6, 'when the short', 1, 2.4, IB.SunsetCamp],
  [6, 'the dogs sleep', 1, 2.2, IB.DogFire],
  [7, "but here's", 1, 3.6, IB.CaveTunnel],
  [7, 'about forty', 1, 3.0, IB.Museum],
  [7, 'jewelry', 1, 2.4, IB.BeadsTop],
  [7, 'no one', 1, 2.2, IB.LoneBlizzard],
  [7, 'passing on', 1, 2.2, IB.TeachHands],
  [7, 'stories and songs', 1, 2.6, IB.FireCircleSky],
  [8, 'slowly changed', 1, 2.6, IB.MeltDrip],
  [8, 'descends', 1, 2.6, IB.SplitMothers],
  [8, 'came through', 1, 2.4, IB.SunriseWalk],
];
const AT = [a1, a2, a3, a4, a5, a6, a7, a8, a9];
const insertSpans = (): {from: number; len: number; El: React.FC<{len: number}>; name: string}[] => {
  const raw = INSERTS.map(([pi, ph, n, dur, El]) => {
    const a = starts[pi] + AT[pi](ph, n) - 0.15;
    let b = a + dur;
    if (pi === 0) b = Math.min(b, LOGO_AT);
    return {a: Math.max(0, a), b, El, name: `${pi + 1}·врезка·${ph}`};
  }).sort((x, y) => x.a - y.a);
  const spans = raw.map((r, i) => {
    const b = i + 1 < raw.length ? Math.min(r.b, raw[i + 1].a) : r.b;
    return {s: Math.round(r.a * FPS), e: Math.round(b * FPS), El: r.El, name: r.name};
  }).filter((r) => r.e - r.s >= 20);
  // без «вспышек»: если между врезкой и склейкой/другой врезкой остаётся кусочек чужого кадра короче MIN — врезка его съедает
  const MIN = 14, cuts = baseCuts();
  spans.forEach((x, i) => {
    const prevEnd = i > 0 ? spans[i - 1].e : 0;
    const p = Math.max(prevEnd, ...cuts.filter((c) => c <= x.s));
    if (x.s - p > 0 && x.s - p < MIN) x.s = p;
    const nextStart = i + 1 < spans.length ? spans[i + 1].s : Infinity;
    const q = Math.min(nextStart, ...cuts.filter((c) => c >= x.e));
    if (q - x.e > 0 && q - x.e < MIN) x.e = q;
  });
  return spans.map((x) => ({from: x.s, len: x.e - x.s, El: x.El, name: x.name}));
};
// кадры склеек основного монтажа (начала сцен, заставка, конец)
const baseCuts = (): number[] => {
  const out: number[] = [0, Math.round(LOGO_AT * FPS), Math.round((starts[1] - 0.6) * FPS), Math.round(EN02_SEC * FPS)];
  PARTS.forEach((P, pi) => P.forEach((sh) => out.push(Math.max(0, Math.round((sh.s === 0 ? starts[pi] - (pi === 0 ? LEAD : 0.6) : starts[pi] + sh.s) * FPS)))));
  return [...new Set(out)].sort((a, b) => a - b);
};

const CHAPTERS: [number, string, string][] = [[1, '1', 'How cold was it?'], [2, '2', 'The first clothes'], [3, '3', 'Bone houses & fire'], [4, '4', 'Food & friends'], [5, '5', 'The road to America'], [6, '6', 'One Ice Age day'], [7, '7', 'Culture'], [8, '8', 'The thaw']];

// музыка по смыслу глав (библиотека src/toon/music.ts), под голосом тихо, в заставке и на финальной карточке громче
const MOODS: [number, Mood][] = [
  [0, 'ice'],
  [starts[1] - 0.6, 'curious'],
  [starts[3] - 0.6, 'adventure'],
  [starts[5] - 0.6, 'wonder'],
  [starts[6] - 0.6, 'tender'],
  [starts[8] - 0.6, 'tender'],
  [starts[8] + a9('this is jaw') - 0.2, 'outro'],
];
const XF = 45;
const MusicBed: React.FC = () => {
  const total = Math.round(EN02_SEC * FPS);
  const logoA = Math.round(LOGO_AT * FPS), logoB = Math.round((starts[1] - 0.6) * FPS);
  const endA = Math.round((starts[LAST] + VOICE[LAST]) * FPS);
  const level = (absF: number) => {
    const loud = (absF >= logoA && absF < logoB) || absF >= endA;
    return (loud ? 0.15 : 0.065) * interpolate(absF, [total - 60, total], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  };
  const moods = MOODS.filter((m, i) => i === 0 || m[1] !== MOODS[i - 1][1]);
  const out: React.ReactNode[] = [];
  moods.forEach(([sec, mood], i) => {
    const a = Math.round(sec * FPS), b = i + 1 < moods.length ? Math.round(moods[i + 1][0] * FPS) : total;
    const tr = track(mood);
    const loop = Math.round((tr.dur - 1.5) * FPS);
    for (let s = a, k = 0; s < b; s += loop, k++) {
      const segEnd = Math.min(b + XF, s + loop + XF);
      const from = Math.max(0, s - (k === 0 && i > 0 ? XF : 0));
      out.push(
        <Sequence key={`${i}-${k}`} from={from} durationInFrames={segEnd - from} layout="none">
          <Audio src={staticFile(tr.file)} volume={(lf) => {
            const absF = from + lf;
            const fadeIn = interpolate(lf, [0, XF], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const fadeOut = interpolate(absF, [segEnd - XF, segEnd], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            return level(absF) * fadeIn * fadeOut;
          }} />
        </Sequence>,
      );
    }
  });
  return <>{out}</>;
};

export const En02: React.FC = () => {
  const seqs: React.ReactNode[] = [];
  const ins = insertSpans();
  const holes: [number, number][] = ins.map((x) => [x.from, x.from + x.len]);
  const all: {abs: number; shot: Shot; part: number}[] = [];
  PARTS.forEach((P, pi) => P.forEach((sh) => all.push({abs: sh.s === 0 ? starts[pi] - (pi === 0 ? LEAD : 0.6) : starts[pi] + sh.s, shot: sh, part: pi})));
  all.forEach((a, i) => {
    let end = i + 1 < all.length ? all[i + 1].abs : EN02_SEC;
    if (a.part === 0 && (i + 1 >= all.length || all[i + 1].part === 1)) end = LOGO_AT;
    const from = Math.max(0, Math.round(a.abs * FPS));
    const len = Math.round(end * FPS) - from;
    const r = (sec: number) => Math.round((starts[a.part] + sec) * FPS) - from;
    evSink = [];
    const el = a.shot.el(r, len);
    const evs = evSink; evSink = null;
    const cam = camFor(a.shot.name, len, evs);
    seqs.push(<Sequence key={`${a.part}-${a.shot.name}`} name={`${a.part + 1}·${a.shot.name}`} from={from} durationInFrames={len}><ShotTag name={`${a.part + 1}·${a.shot.name}`} len={len} evs={evs} from={from} holes={holes.filter(([h0, h1]) => h1 > from && h0 < from + len)}><CamCtx.Provider value={cam}><LightCtx.Provider value={LIGHTS[a.shot.name] ?? null}>{el}</LightCtx.Provider></CamCtx.Provider></ShotTag></Sequence>);
  });
  const logoFrom = Math.round(LOGO_AT * FPS), logoLen = Math.round((starts[1] - 0.6) * FPS) - logoFrom;
  return (
    <BoilCtx.Provider value={false}><AbsoluteFill style={{background: '#000'}}>
      {seqs}
      {ins.map((x) => (
        <Sequence key={x.name} name={x.name} from={x.from} durationInFrames={x.len}><ShotTag name={x.name} len={x.len} evs={[]}><x.El len={x.len} /></ShotTag></Sequence>
      ))}
      <Sequence name="заставка" from={logoFrom} durationInFrames={logoLen}><IceSting len={logoLen} /></Sequence>
      {[logoFrom, ...CHAPTERS.slice(1).map(([pi]) => Math.round((starts[pi] - 0.6) * FPS))].map((cut, i) => (
        <Sequence key={`w${i}`} name="переход" from={cut - 10} durationInFrames={20}><FrostWipe dur={10} /></Sequence>
      ))}
      <Sequence name="мягкий вход" from={logoFrom + logoLen - 24} durationInFrames={60}><FrostWipe dur={24} out={36} title={false} /></Sequence>
      {CHAPTERS.map(([pi, num, title]) => (
        <Sequence key={title} name={`глава ${num}`} from={Math.round((starts[pi] - 0.6) * FPS)} durationInFrames={150}><IceChapter num={num} title={title} /></Sequence>
      ))}
      {VOICE.map((_, i) => (
        <Sequence key={`v${i}`} from={Math.round(starts[i] * FPS)} layout="none"><Audio src={staticFile(`voice/en02/p${i + 1}.mp3`)} /></Sequence>
      ))}
      <MusicBed />
      <QAProbe />
    </AbsoluteFill></BoilCtx.Provider>
  );
};
