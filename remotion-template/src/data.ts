import type { Palette } from './components/EditorialHeader';

export type SceneArchetype =
  | 'subject-circle'
  | 'cinema-camera'
  | 'camera-lens'
  | 'video-close'
  | 'video-4k'
  | 'three-pedestals'
  | 'red-hook'
  | 'clapperboard'
  | 'audio-wave'
  | 'glossy-heart'
  | 'kinetic-climax';

export interface SceneItem {
  id: string;
  palette: Palette;
  archetype: SceneArchetype;
  category?: string;
  series?: string;
  slideNumber?: number;
  leadText?: string;
  heroText: string;
  ghostText?: string;
  heroSize?: number;
  isEnglish?: boolean;
  centerHero?: boolean;
  durationSec: number;
  panDirection: 'left' | 'right' | 'up';
  audioFile?: string;
  sfxAccent?: 'pop' | 'impact' | 'click';
}

export const FPS = 30;

export const SAMPLE_SCENES: SceneItem[] = [
  {
    id: 'scene_01',
    palette: 'cream',
    archetype: 'subject-circle',
    category: 'صناعة المحتوى',
    series: 'عن الفيديو الناجح',
    slideNumber: 1,
    leadText: 'ليش بعض الفيديوهات',
    heroText: 'بتشدّك',
    ghostText: 'الفيديوهات',
    heroSize: 122,
    durationSec: 2.8,
    panDirection: 'left',
    audioFile: 'audio/scene_01.wav',
    sfxAccent: 'pop',
  },
  {
    id: 'scene_02',
    palette: 'noir',
    archetype: 'cinema-camera',
    leadText: 'ممكن تصوّر بأغلى',
    heroText: 'كاميرا',
    ghostText: 'كاميرا',
    heroSize: 118,
    durationSec: 2.3,
    panDirection: 'left',
    audioFile: 'audio/scene_02.wav',
    sfxAccent: 'click',
  },
  {
    id: 'scene_03',
    palette: 'cream',
    archetype: 'camera-lens',
    category: 'صناعة المحتوى',
    series: 'عن الفيديو الناجح',
    slideNumber: 3,
    leadText: 'وتكتب أفضل',
    heroText: 'سكربت',
    ghostText: 'سكربت',
    heroSize: 118,
    durationSec: 2.2,
    panDirection: 'right',
    audioFile: 'audio/scene_03.wav',
    sfxAccent: 'pop',
  },
  {
    id: 'scene_04',
    palette: 'noir',
    archetype: 'video-close',
    leadText: 'ومع هيك المشاهد',
    heroText: 'بسكّر الفيديو',
    ghostText: 'ثانيتين',
    heroSize: 96,
    durationSec: 2.9,
    panDirection: 'up',
    audioFile: 'audio/scene_04.wav',
    sfxAccent: 'click',
  },
  {
    id: 'scene_05',
    palette: 'crimson',
    archetype: 'kinetic-climax',
    heroText: 'ليش؟',
    ghostText: 'ليش؟',
    heroSize: 170,
    centerHero: true,
    durationSec: 1.5,
    panDirection: 'up',
    audioFile: 'audio/scene_05.wav',
    sfxAccent: 'impact',
  },
  {
    id: 'scene_06',
    palette: 'cream',
    archetype: 'video-4k',
    category: 'صناعة المحتوى',
    series: 'عن الفيديو الناجح',
    slideNumber: 6,
    leadText: 'لأن جودة الصورة لحالها',
    heroText: 'مش كافية',
    ghostText: 'جودة',
    heroSize: 108,
    durationSec: 2.6,
    panDirection: 'left',
    audioFile: 'audio/scene_06.wav',
    sfxAccent: 'pop',
  },
  {
    id: 'scene_07',
    palette: 'noir',
    archetype: 'three-pedestals',
    leadText: 'في 3 عناصر أساسية بتخلي',
    heroText: 'الفيديو ينتشر',
    ghostText: 'عناصر',
    heroSize: 100,
    durationSec: 3.1,
    panDirection: 'up',
    audioFile: 'audio/scene_07.wav',
    sfxAccent: 'impact',
  },
  {
    id: 'scene_08',
    palette: 'cream',
    archetype: 'red-hook',
    category: 'صناعة المحتوى',
    series: 'عن الفيديو الناجح',
    slideNumber: 8,
    leadText: 'أولاً',
    heroText: 'Hook',
    ghostText: 'Hook',
    heroSize: 138,
    isEnglish: true,
    durationSec: 1.9,
    panDirection: 'left',
    audioFile: 'audio/scene_08.wav',
    sfxAccent: 'pop',
  },
  {
    id: 'scene_09',
    palette: 'noir',
    archetype: 'clapperboard',
    leadText: 'Visual',
    heroText: 'Storytelling',
    ghostText: 'Story',
    heroSize: 112,
    isEnglish: true,
    durationSec: 2.1,
    panDirection: 'left',
    audioFile: 'audio/scene_09.wav',
    sfxAccent: 'click',
  },
  {
    id: 'scene_10',
    palette: 'crimson',
    archetype: 'audio-wave',
    leadText: 'Sound',
    heroText: 'Design',
    ghostText: 'Sound',
    heroSize: 126,
    isEnglish: true,
    durationSec: 2.1,
    panDirection: 'right',
    audioFile: 'audio/scene_10.wav',
    sfxAccent: 'impact',
  },
  {
    id: 'scene_11',
    palette: 'cream',
    archetype: 'glossy-heart',
    category: 'صناعة المحتوى',
    series: 'عن الفيديو الناجح',
    slideNumber: 11,
    leadText: 'بالنهاية، الناجح هو اللي',
    heroText: 'بتتفاعل معه',
    ghostText: 'تفاعل',
    heroSize: 108,
    durationSec: 2.9,
    panDirection: 'left',
    audioFile: 'audio/scene_11.wav',
    sfxAccent: 'pop',
  },
  {
    id: 'scene_12',
    palette: 'crimson',
    archetype: 'subject-circle',
    leadText: 'واللي دايماً',
    heroText: 'وبتتذكّره',
    ghostText: 'تذكّر',
    heroSize: 126,
    durationSec: 2.5,
    panDirection: 'up',
    audioFile: 'audio/scene_12.wav',
    sfxAccent: 'impact',
  },
];
