import { FitProfile, ProductPreview, FitResult } from './types';

export function calculateFitResult(profile: FitProfile, product: ProductPreview): FitResult {
  const sizes = product.availableSizes;
  const stretchTolerance = {
    none: 0,
    low: 1,
    medium: 2,
    high: 3,
  }[product.stretchLevel];

  const sizeScores = sizes.map((size) => {
    const chart = product.sizeChart[size];
    let score = 0;
    const tightAreas: string[] = [];
    const looseAreas: string[] = [];
    const warnings: string[] = [];
    
    const areas: ('chest' | 'waist' | 'hip' | 'shoulder')[] = ['chest', 'waist', 'hip', 'shoulder'];
    const areaScores = { chest: 0, waist: 0, hip: 0, shoulder: 0 };

    areas.forEach((area) => {
      const range = chart[area];
      const measurement = profile[area];

      // Ignore dummy/zero ranges (e.g. chest for trousers)
      if (range.max === 200 && range.min === 0) {
        areaScores[area] = 100;
        score += 100;
        return;
      }

      if (measurement >= range.min && measurement <= range.max) {
        areaScores[area] = 100;
        score += 100;
      } else if (measurement > range.max && measurement <= range.max + stretchTolerance) {
        areaScores[area] = 70;
        score += 70;
        warnings.push(`${area.charAt(0).toUpperCase() + area.slice(1)} may feel snug.`);
        tightAreas.push(area);
      } else if (measurement > range.max + stretchTolerance) {
        const diff = measurement - (range.max + stretchTolerance);
        areaScores[area] = Math.max(0, 50 - diff * 5);
        score += areaScores[area];
        tightAreas.push(area);
      } else if (measurement < range.min) {
        const diff = range.min - measurement;
        areaScores[area] = Math.max(0, 80 - diff * 2);
        score += areaScores[area];
        looseAreas.push(area);
      }
    });

    return {
      size,
      totalScore: score / 4,
      tightAreas,
      looseAreas,
      warnings,
      areaScores
    };
  });

  // Pick best size
  const bestSizeData = sizeScores.reduce((prev, current) => 
    current.totalScore > prev.totalScore ? current : prev
  );

  // Determine alternative size
  let alternativeSize: string | undefined = undefined;
  const currentIndex = sizes.indexOf(bestSizeData.size);
  
  if (bestSizeData.tightAreas.length > 0 && currentIndex < sizes.length - 1) {
    alternativeSize = sizes[currentIndex + 1];
  } else if (bestSizeData.looseAreas.length > 0 && currentIndex > 0) {
    alternativeSize = sizes[currentIndex - 1];
  }

  // Summary logic
  let summary = `${bestSizeData.size} looks like the best fit.`;
  if (bestSizeData.tightAreas.length > 0) {
    summary += ` The ${bestSizeData.tightAreas.join(' and ')} area might feel tight.`;
    if (alternativeSize) summary += ` Consider ${alternativeSize} for a more relaxed fit.`;
  } else if (bestSizeData.looseAreas.length > 0) {
    summary += ` The ${bestSizeData.looseAreas.join(' and ')} area might be loose.`;
  }

  return {
    recommendedSize: bestSizeData.size,
    fitConfidence: Math.round(bestSizeData.totalScore),
    alternativeSize,
    warnings: bestSizeData.warnings,
    tightAreas: bestSizeData.tightAreas,
    looseAreas: bestSizeData.looseAreas,
    areaScores: bestSizeData.areaScores,
    summary
  };
}
