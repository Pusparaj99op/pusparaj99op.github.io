export type SkyMode = 'sunrise' | 'day' | 'sunset' | 'night';

export interface SkyPalette {
  id: SkyMode;
  label: string;
  gradient: string;
  cloudPrimary: string;
  cloudSecondary: string;
  ambientLight: string;
  keyLight: string;
  rimLight: string;
  glassTint: string;
  starOpacity: number;
}

export const SKY_PALETTES: Record<SkyMode, SkyPalette> = {
  sunrise: {
    id: 'sunrise',
    label: 'Sunrise',
    gradient: 'linear-gradient(180deg, #273e6b 0%, #5b6292 36%, #b67a84 70%, #e5b293 100%)',
    cloudPrimary: 'rgba(255, 226, 208, 0.34)',
    cloudSecondary: 'rgba(232, 166, 179, 0.28)',
    ambientLight: '#ffd9c2',
    keyLight: '#fff0e1',
    rimLight: '#e5aad8',
    glassTint: '#ffe8d8',
    starOpacity: 0.18,
  },
  day: {
    id: 'day',
    label: 'Day',
    gradient: 'linear-gradient(180deg, #0b5ec9 0%, #1b83e0 40%, #48a7f0 74%, #82c8fa 100%)',
    cloudPrimary: 'rgba(255, 255, 255, 0.36)',
    cloudSecondary: 'rgba(218, 240, 255, 0.28)',
    ambientLight: '#e3f4ff',
    keyLight: '#ffffff',
    rimLight: '#7cc4fa',
    glassTint: '#dff4ff',
    starOpacity: 0,
  },
  sunset: {
    id: 'sunset',
    label: 'Sunset',
    gradient: 'linear-gradient(180deg, #17214a 0%, #4f356a 38%, #a64f62 72%, #dc8254 100%)',
    cloudPrimary: 'rgba(255, 174, 146, 0.28)',
    cloudSecondary: 'rgba(181, 114, 174, 0.28)',
    ambientLight: '#ffb899',
    keyLight: '#ffd2b8',
    rimLight: '#e5aad8',
    glassTint: '#ffd6e5',
    starOpacity: 0.35,
  },
  night: {
    id: 'night',
    label: 'Night',
    gradient: 'linear-gradient(180deg, #071730 0%, #113260 40%, #18447a 75%, #224a78 100%)',
    cloudPrimary: 'rgba(128, 184, 245, 0.2)',
    cloudSecondary: 'rgba(76, 150, 247, 0.16)',
    ambientLight: '#9bc4f7',
    keyLight: '#e3f0ff',
    rimLight: '#4c96f7',
    glassTint: '#cfe6ff',
    starOpacity: 0.72,
  },
};
