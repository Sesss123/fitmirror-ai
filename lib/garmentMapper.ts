export const GARMENT_TEMPLATES = {
  TSHIRT: 'tshirt-regular.glb',
  SHIRT: 'shirt-regular.glb',
  DRESS: 'dress-regular.glb',
  TROUSER: 'trouser-regular.glb',
  SKIRT: 'skirt-regular.glb',
  BLOUSE: 'blouse-regular.glb',
  HOODIE: 'hoodie-regular.glb',
  JACKET: 'jacket-regular.glb',
} as const;

export type GarmentCategory = keyof typeof GARMENT_TEMPLATES | string;

export const mapCategoryToTemplate = (category: string): string => {
  const cat = category.toUpperCase();
  if (cat.includes('T-SHIRT') || cat.includes('TSHIRT')) return GARMENT_TEMPLATES.TSHIRT;
  if (cat.includes('SHIRT')) return GARMENT_TEMPLATES.SHIRT;
  if (cat.includes('DRESS')) return GARMENT_TEMPLATES.DRESS;
  if (cat.includes('TROUSER') || cat.includes('PANT')) return GARMENT_TEMPLATES.TROUSER;
  if (cat.includes('SKIRT')) return GARMENT_TEMPLATES.SKIRT;
  if (cat.includes('BLOUSE')) return GARMENT_TEMPLATES.BLOUSE;
  if (cat.includes('HOODIE')) return GARMENT_TEMPLATES.HOODIE;
  if (cat.includes('JACKET')) return GARMENT_TEMPLATES.JACKET;
  
  return GARMENT_TEMPLATES.TSHIRT; // Default template
};
