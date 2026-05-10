import { FitProfile, AvatarScale } from './types';

// Baseline values for normalization
const BASELINE = {
  height: 170,
  weight: 70,
  chest: 95,
  waist: 80,
  hip: 95,
  shoulder: 42,
};

// Clamp helper function
const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

export function calculateAvatarScale(profile: FitProfile): AvatarScale {
  // Height scale: simple ratio - expanded range
  const heightScale = clamp(profile.height / BASELINE.height, 0.75, 1.35);
  
  // General thickness/width: influenced by weight relative to height
  const weightRatio = profile.weight / BASELINE.weight;
  
  // Increase sensitivity to weight changes for more visible morphing
  const weightSensitivity = 1.25;
  const generalThicknessScale = clamp(Math.pow(weightRatio / heightScale, weightSensitivity), 0.70, 1.50);

  // Specific body part scales - expanded ranges
  const chestScale = clamp(profile.chest / BASELINE.chest, 0.75, 1.40);
  const waistScale = clamp(profile.waist / BASELINE.waist, 0.75, 1.40);
  const hipScale = clamp(profile.hip / BASELINE.hip, 0.75, 1.40);
  const shoulderScale = clamp(profile.shoulder / BASELINE.shoulder, 0.75, 1.40);

  // Body width scale (overall horizontal scale)
  // More heavily influenced by chest and shoulders for a clearer visual change
  const bodyWidthScale = clamp((shoulderScale * 0.4 + chestScale * 0.6), 0.75, 1.50);

  return {
    heightScale,
    bodyWidthScale,
    chestScale,
    waistScale,
    hipScale,
    shoulderScale,
    generalThicknessScale,
  };
}
