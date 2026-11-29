/**
 * Tutorial video, self-hosted (no YouTube or other third-party player, for privacy).
 * To publish it: put the MP4 (H.264, vertical, under ~20 MB) and a poster image in
 * apps/web/public/video/, then fill in this object. While it is null, the tutorial page shows
 * the illustrated steps only.
 */
export interface TutorialVideo {
  src: string;
  poster: string;
  width: number;
  height: number;
  uploaded: string;
  /** Spoken language of the video */
  lang: 'fr' | 'en';
  durationIso: string;
  captions?: { fr: string; en: string };
}

export const tutorialVideo: TutorialVideo | null = {
  src: '/video/tutoriel-whatmedia.mp4',
  poster: '/video/tutoriel-whatmedia.webp',
  width: 576,
  height: 1024,
  uploaded: '2026-11-12',
  lang: 'fr',
  durationIso: 'PT1M27S',
};
