import { Product, FitProfile, FitResult } from './types';

export const calculateFit = (product: Product, profile: FitProfile): FitResult => {
  const { sizeChart, stretchLevel } = product;
  const sizes = Object.keys(sizeChart);
  
  let bestSize = '';
  let maxConfidence = -1;
  let resultWarnings: string[] = [];
  let resultTightAreas: string[] = [];
  let resultLooseAreas: string[] = [];

  // Tolerance based on stretch (in cm)
  const tolerance = stretchLevel === 'high' ? 3 : stretchLevel === 'medium' ? 2 : stretchLevel === 'low' ? 1 : 0;

  for (const size of sizes) {
    const chart = sizeChart[size];
    let confidence = 100;
    let warnings: string[] = [];
    let tightAreas: string[] = [];
    let looseAreas: string[] = [];

    // Check Chest
    if (profile.chest > chart.chestMax + tolerance) {
      const diff = profile.chest - (chart.chestMax + tolerance);
      confidence -= Math.min(30, diff * 5);
      tightAreas.push('chest');
      warnings.push(`Chest area may feel tight in size ${size}`);
    } else if (profile.chest < chart.chestMin - tolerance) {
      const diff = (chart.chestMin - tolerance) - profile.chest;
      confidence -= Math.min(15, diff * 2);
      looseAreas.push('chest');
    }

    // Check Waist
    if (profile.waist > chart.waistMax + tolerance) {
      const diff = profile.waist - (chart.waistMax + tolerance);
      confidence -= Math.min(30, diff * 5);
      tightAreas.push('waist');
      warnings.push(`Waist area may feel tight in size ${size}`);
    } else if (profile.waist < chart.waistMin - tolerance) {
      const diff = (chart.waistMin - tolerance) - profile.waist;
      confidence -= Math.min(15, diff * 2);
      looseAreas.push('waist');
    }

    // Check Hip
    if (profile.hip > chart.hipMax + tolerance) {
      const diff = profile.hip - (chart.hipMax + tolerance);
      confidence -= Math.min(20, diff * 4);
      tightAreas.push('hip');
      warnings.push(`Hip area may feel tight in size ${size}`);
    } else if (profile.hip < chart.hipMin - tolerance) {
      const diff = (chart.hipMin - tolerance) - profile.hip;
      confidence -= Math.min(10, diff * 2);
      looseAreas.push('hip');
    }

    // Check Shoulder
    if (profile.shoulder > chart.shoulderMax + (tolerance / 2)) {
      const diff = profile.shoulder - (chart.shoulderMax + (tolerance / 2));
      confidence -= Math.min(20, diff * 6);
      tightAreas.push('shoulder');
      warnings.push(`Shoulder fit may be narrow in size ${size}`);
    }

    if (confidence > maxConfidence) {
      maxConfidence = confidence;
      bestSize = size;
      resultWarnings = warnings;
      resultTightAreas = tightAreas;
      resultLooseAreas = looseAreas;
    }
  }

  // Final adjustments based on preferred fit
  if (profile.preferredFit === 'loose' && maxConfidence < 90) {
    // If user prefers loose and best fit is tight, suggest next size if available
    const currentIndex = sizes.indexOf(bestSize);
    if (currentIndex < sizes.length - 1) {
      // Logic for alternative size could be more complex, but for now:
      // resultAlternativeSize = sizes[currentIndex + 1];
    }
  }

  return {
    recommendedSize: bestSize,
    fitConfidence: Math.round(Math.max(0, maxConfidence)),
    warnings: resultWarnings,
    tightAreas: resultTightAreas,
    looseAreas: resultLooseAreas,
  };
};
