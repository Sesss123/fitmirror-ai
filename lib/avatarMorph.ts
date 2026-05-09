import { FitProfile } from './types';

export interface BodyScale {
  x: number;
  y: number;
  z: number;
}

export interface AvatarScales {
  overall: BodyScale;
  chest: BodyScale;
  waist: BodyScale;
  hip: BodyScale;
  shoulders: BodyScale;
}

export const calculateAvatarScales = (profile: FitProfile): AvatarScales => {
  // Base measurements for the avatar (assumed average in cm)
  const baseHeight = 175;
  const baseChest = 95;
  const baseWaist = 80;
  const baseHip = 95;
  const baseShoulder = 40;

  // Proportional scaling factors
  const heightScale = profile.height / baseHeight;
  const chestScale = profile.chest / baseChest;
  const waistScale = profile.waist / baseWaist;
  const hipScale = profile.hip / baseHip;
  const shoulderScale = profile.shoulder / baseShoulder;

  // Weight also influences overall thickness
  const baseWeight = 70;
  const weightFactor = profile.weight / baseWeight;

  // Calculate scales with some smoothing/clamping to avoid extreme distortions
  return {
    overall: {
      x: (weightFactor * 0.7 + shoulderScale * 0.3),
      y: heightScale,
      z: weightFactor,
    },
    chest: {
      x: chestScale,
      y: 1,
      z: chestScale,
    },
    waist: {
      x: waistScale,
      y: 1,
      z: waistScale,
    },
    hip: {
      x: hipScale,
      y: 1,
      z: hipScale,
    },
    shoulders: {
      x: shoulderScale,
      y: 1,
      z: 1,
    }
  };
};
