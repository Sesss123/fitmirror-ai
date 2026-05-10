import { ProductCategory, GarmentTemplate } from './types';

const garmentTemplates: Record<ProductCategory, GarmentTemplate> = {
  tshirt: {
    category: 'tshirt',
    modelPath: '/models/garments/tshirt-regular.glb',
    fallbackType: 'upper',
  },
  shirt: {
    category: 'shirt',
    modelPath: '/models/garments/shirt-regular.glb',
    fallbackType: 'upper',
  },
  hoodie: {
    category: 'hoodie',
    modelPath: '/models/garments/hoodie-regular.glb',
    fallbackType: 'upper',
  },
  jacket: {
    category: 'jacket',
    modelPath: '/models/garments/jacket-regular.glb',
    fallbackType: 'upper',
  },
  dress: {
    category: 'dress',
    modelPath: '/models/garments/dress-regular.glb',
    fallbackType: 'fullbody',
  },
  blouse: {
    category: 'blouse',
    modelPath: '/models/garments/blouse-regular.glb',
    fallbackType: 'upper',
  },
  trouser: {
    category: 'trouser',
    modelPath: '/models/garments/trouser-regular.glb',
    fallbackType: 'lower',
  },
  skirt: {
    category: 'skirt',
    modelPath: '/models/garments/skirt-regular.glb',
    fallbackType: 'lower',
  },
};

export function getGarmentTemplate(category: ProductCategory): GarmentTemplate {
  return garmentTemplates[category];
}
