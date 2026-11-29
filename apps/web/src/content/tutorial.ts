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
  captions?: { fr: string; en: string };
}

export const tutorialVideo: TutorialVideo | null = null;
