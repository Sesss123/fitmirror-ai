import { AvatarStyle } from './types';

export const SKIN_TONES = {
  light: '#fce7f3',
  medium: '#fde68a',
  tan: '#d97706',
  dark: '#451a03',
};

export const HAIR_COLORS = {
  black: '#000000',
  brown: '#451a03',
  blonde: '#fde047',
  red: '#991b1b',
  silver: '#94a3b8',
};

export interface AvatarAppearance {
  skinColor: string;
  hairColor: string;
  hairMeshVisible: boolean;
}

export function getAvatarAppearance(style: AvatarStyle): AvatarAppearance {
  return {
    skinColor: SKIN_TONES[style.skinTone as keyof typeof SKIN_TONES] || SKIN_TONES.medium,
    hairColor: HAIR_COLORS[style.hairColor as keyof typeof HAIR_COLORS] || HAIR_COLORS.black,
    hairMeshVisible: style.hairStyle !== 'none',
  };
}
