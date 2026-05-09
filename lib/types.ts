export type Gender = 'male' | 'female' | 'other';

export interface SizeDimensions {
  chestMin: number;
  chestMax: number;
  waistMin: number;
  waistMax: number;
  hipMin: number;
  hipMax: number;
  shoulderMin: number;
  shoulderMax: number;
  length: number;
}

export interface SizeChart {
  [key: string]: SizeDimensions;
}

export type StretchLevel = 'none' | 'low' | 'medium' | 'high';
export type FitType = 'slim' | 'regular' | 'oversized';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  color: string;
  availableSizes: string[];
  sizeChart: SizeChart;
  fabricType: string;
  stretchLevel: StretchLevel;
  fitType: FitType;
  garmentTemplate: string;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface FitProfile {
  gender: Gender;
  height: number;
  weight: number;
  chest: number;
  waist: number;
  hip: number;
  shoulder: number;
  armLength?: number;
  legLength?: number;
  preferredFit: 'slim' | 'regular' | 'loose';
}

export interface FitResult {
  recommendedSize: string;
  fitConfidence: number;
  warnings: string[];
  tightAreas: string[];
  looseAreas: string[];
  alternativeSize?: string;
}
