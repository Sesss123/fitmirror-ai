export type Gender = 'male' | 'female' | 'other';

export type PreferredFit = 'slim' | 'regular' | 'loose';

export interface FitProfile {
  gender: Gender;
  height: number; // in cm
  weight: number; // in kg
  chest: number; // in cm
  waist: number; // in cm
  hip: number; // in cm
  shoulder: number; // in cm
  preferredFit: PreferredFit;
}

export interface AvatarStyle {
  genderPresentation: 'male' | 'female' | 'neutral';
  skinTone: 'light' | 'medium' | 'tan' | 'dark';
  hairStyle: string;
  hairColor: string;
}

export interface AvatarConfig {
  style: AvatarStyle;
  fitProfile?: FitProfile;
}

export interface AvatarScale {
  heightScale: number;
  bodyWidthScale: number;
  chestScale: number;
  waistScale: number;
  hipScale: number;
  shoulderScale: number;
  generalThicknessScale: number;
}

export type ProductCategory = 
  | "tshirt" 
  | "shirt" 
  | "dress" 
  | "trouser" 
  | "skirt" 
  | "blouse" 
  | "hoodie" 
  | "jacket";

export interface SizeMeasurementRange {
  min: number;
  max: number;
}

export interface ProductSizeChart {
  [size: string]: {
    chest: SizeMeasurementRange;
    waist: SizeMeasurementRange;
    hip: SizeMeasurementRange;
    shoulder: SizeMeasurementRange;
    length?: number;
  };
}

export interface ProductPreview {
  id: string;
  name: string;
  category: ProductCategory;
  color: string;
  fabricType: string;
  fitType: "slim" | "regular" | "oversized";
  stretchLevel: "none" | "low" | "medium" | "high";
  availableSizes: string[];
  sizeChart: ProductSizeChart;
  selectedSize?: string;
  price?: number;
  description?: string;
  garmentTemplate?: string;
  stock?: number;
}

export interface GarmentTemplate {
  category: ProductCategory;
  modelPath: string;
  fallbackType: "upper" | "lower" | "fullbody";
}

export interface FitResult {
  recommendedSize: string;
  fitConfidence: number;
  alternativeSize?: string;
  warnings: string[];
  tightAreas: string[];
  looseAreas: string[];
  areaScores: {
    chest: number;
    waist: number;
    hip: number;
    shoulder: number;
  };
  summary: string;
}
