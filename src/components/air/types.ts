export type SkyMode = 'sunrise' | 'day' | 'sunset' | 'night';

export interface SkyPalette {
  id: SkyMode;
  label: string;
  gradient: string;
  cloudPrimary: string;
  cloudSecondary: string;
  cloudFar: string;
  cloudMid: string;
  cloudNear: string;
  horizonGlow: string;
  hillFar: string;
  hillMid: string;
  hillNear: string;
  grassAccent: string;
  kidSilhouette: string;
  kidShirtA: string;
  kidShirtB: string;
  kidShirtC: string;
  kitePrimary: string;
  kiteAccent: string;
  paperPlane: string;
  fireflyColor: string;
  fireflyOpacity: number;
  starOpacity: number;
}

export const SKY_PALETTES: Record<SkyMode, SkyPalette> = {
  sunrise: {
    id: 'sunrise',
    label: 'Sunrise',
    gradient: 'linear-gradient(180deg, #21345c 0%, #52598a 34%, #b67a84 68%, #e8b594 100%)',
    cloudPrimary: 'rgba(255, 226, 208, 0.3)',
    cloudSecondary: 'rgba(232, 166, 179, 0.24)',
    cloudFar: 'rgba(255, 219, 198, 0.24)',
    cloudMid: 'rgba(255, 232, 218, 0.34)',
    cloudNear: 'rgba(255, 244, 236, 0.44)',
    horizonGlow: 'rgba(255, 206, 158, 0.55)',
    hillFar: '#4c6d5c',
    hillMid: '#375c47',
    hillNear: '#234634',
    grassAccent: '#6fa278',
    kidSilhouette: '#1f2b30',
    kidShirtA: '#f59e0b',
    kidShirtB: '#f472b6',
    kidShirtC: '#60a5fa',
    kitePrimary: '#fbbf24',
    kiteAccent: '#fb7185',
    paperPlane: '#fff7ed',
    fireflyColor: '#fde68a',
    fireflyOpacity: 0.45,
    starOpacity: 0.28,
  },
  day: {
    id: 'day',
    label: 'Day',
    gradient: 'linear-gradient(180deg, #0b5ec9 0%, #1b83e0 38%, #48a7f0 72%, #8cd0fc 100%)',
    cloudPrimary: 'rgba(255, 255, 255, 0.34)',
    cloudSecondary: 'rgba(218, 240, 255, 0.24)',
    cloudFar: 'rgba(255, 255, 255, 0.32)',
    cloudMid: 'rgba(255, 255, 255, 0.5)',
    cloudNear: 'rgba(255, 255, 255, 0.7)',
    horizonGlow: 'rgba(214, 241, 255, 0.6)',
    hillFar: '#5aa66c',
    hillMid: '#3d8f56',
    hillNear: '#267342',
    grassAccent: '#82cf86',
    kidSilhouette: '#1e293b',
    kidShirtA: '#ef4444',
    kidShirtB: '#f59e0b',
    kidShirtC: '#2563eb',
    kitePrimary: '#f97316',
    kiteAccent: '#facc15',
    paperPlane: '#ffffff',
    fireflyColor: '#fef08a',
    fireflyOpacity: 0,
    starOpacity: 0,
  },
  sunset: {
    id: 'sunset',
    label: 'Sunset',
    gradient: 'linear-gradient(180deg, #141c42 0%, #482e63 36%, #a64f62 70%, #e08354 100%)',
    cloudPrimary: 'rgba(255, 174, 146, 0.26)',
    cloudSecondary: 'rgba(181, 114, 174, 0.24)',
    cloudFar: 'rgba(230, 142, 162, 0.22)',
    cloudMid: 'rgba(248, 168, 146, 0.32)',
    cloudNear: 'rgba(255, 196, 164, 0.4)',
    horizonGlow: 'rgba(255, 158, 108, 0.55)',
    hillFar: '#3d4c54',
    hillMid: '#2a3d42',
    hillNear: '#192b2e',
    grassAccent: '#5f8575',
    kidSilhouette: '#141a24',
    kidShirtA: '#fb923c',
    kidShirtB: '#f472b6',
    kidShirtC: '#93c5fd',
    kitePrimary: '#fb7185',
    kiteAccent: '#fde047',
    paperPlane: '#ffedd5',
    fireflyColor: '#fcd34d',
    fireflyOpacity: 0.78,
    starOpacity: 0.48,
  },
  night: {
    id: 'night',
    label: 'Night',
    gradient:
      'linear-gradient(180deg, #02050c 0%, #050c1d 18%, #0b1e3f 42%, #143a6d 74%, #1f497a 100%)',
    cloudPrimary: 'rgba(128, 184, 245, 0.16)',
    cloudSecondary: 'rgba(76, 150, 247, 0.12)',
    cloudFar: 'rgba(126, 178, 240, 0.12)',
    cloudMid: 'rgba(154, 200, 250, 0.18)',
    cloudNear: 'rgba(186, 220, 255, 0.24)',
    horizonGlow: 'rgba(76, 150, 247, 0.38)',
    hillFar: '#1b4958',
    hillMid: '#153d47',
    hillNear: '#0e2d34',
    grassAccent: '#2f6d6a',
    kidSilhouette: '#081822',
    kidShirtA: '#38bdf8',
    kidShirtB: '#a78bfa',
    kidShirtC: '#f472b6',
    kitePrimary: '#60a5fa',
    kiteAccent: '#fde047',
    paperPlane: '#e0f2fe',
    fireflyColor: '#fde68a',
    fireflyOpacity: 0.95,
    starOpacity: 1,
  },
};
