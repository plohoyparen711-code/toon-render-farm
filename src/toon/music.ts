// Библиотека фоновой музыки для мультяшных роликов (ElevenLabs Music, промпты — econ_channel/music_prompts.md).
// Файлы — public/music/toon/<настроение>.mp3, громкость каждого выровнена до −16 LUFS (ffmpeg loudnorm), dur — длительность (с).
// Если настроения нет, играет запасной трек.
export type Mood = 'curious' | 'ice' | 'egypt' | 'adventure' | 'wonder' | 'tender' | 'outro'
  // 26.11: новые треки (с ролика 4)
  | 'theme2' | 'medieval' | 'aztec' | 'inventor' | 'frontier' | 'japan' | 'twist' | 'retro70s' | 'archives' | 'snowy' | 'explorers';

export const FALLBACK = {file: 'music/toon/playful_antique_trail.mp3', dur: 60.0};

const m = (name: Mood) => ({file: `music/toon/${name}.mp3`, dur: 60.03});

// 23.11.2026: первые 7 треков; 26.11.2026: ещё 11 (все сгенерированы пользователем)
export const MUSIC: Partial<Record<Mood, {file: string; dur: number}>> = {
  curious: m('curious'), ice: m('ice'), egypt: m('egypt'), adventure: m('adventure'), wonder: m('wonder'), tender: m('tender'), outro: m('outro'),
  theme2: m('theme2'), medieval: m('medieval'), aztec: m('aztec'), inventor: m('inventor'), frontier: m('frontier'), japan: m('japan'),
  twist: m('twist'), retro70s: m('retro70s'), archives: m('archives'), snowy: m('snowy'), explorers: m('explorers'),
};

export const track = (mood: Mood) => MUSIC[mood] ?? FALLBACK;
