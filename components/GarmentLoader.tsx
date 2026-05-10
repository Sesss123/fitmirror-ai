'use client';

import React, { useMemo } from 'react';
import { ProductPreview, FitProfile } from '@/lib/types';
import { getGarmentTemplate } from '@/lib/garmentMapper';
import { calculateAvatarScale } from '@/lib/avatarMorph';

interface GarmentLoaderProps {
  product: ProductPreview;
  fitProfile?: FitProfile;
}

const GarmentLoader: React.FC<GarmentLoaderProps> = ({ product, fitProfile }) => {
  const template = getGarmentTemplate(product.category);
  
  const scales = useMemo(() => {
    if (!fitProfile) return null;
    return calculateAvatarScale(fitProfile);
  }, [fitProfile]);

  const s = scales || {
    heightScale: 1,
    bodyWidthScale: 1,
    chestScale: 1,
    waistScale: 1,
    hipScale: 1,
    shoulderScale: 1,
    generalThicknessScale: 1,
  };

  // Garment Fallback Shapes
  // We offset the garment slightly outwards from the body (skin) to avoid clipping
  const OFFSET = 1.01;

  return null;
};

export default GarmentLoader;
