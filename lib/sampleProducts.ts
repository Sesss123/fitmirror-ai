import { ProductPreview } from './types';

export const sampleProducts: ProductPreview[] = [
  {
    id: 'p1',
    name: 'Blue Regular Shirt',
    category: 'shirt',
    color: '#3b82f6',
    price: 3990,
    fabricType: 'Cotton',
    fitType: 'regular',
    stretchLevel: 'low',
    availableSizes: ['S', 'M', 'L', 'XL'],
    sizeChart: {
      'S': { chest: { min: 88, max: 94 }, waist: { min: 74, max: 80 }, hip: { min: 90, max: 96 }, shoulder: { min: 40, max: 42 } },
      'M': { chest: { min: 94, max: 100 }, waist: { min: 80, max: 86 }, hip: { min: 96, max: 102 }, shoulder: { min: 42, max: 44 } },
      'L': { chest: { min: 100, max: 106 }, waist: { min: 86, max: 92 }, hip: { min: 102, max: 108 }, shoulder: { min: 44, max: 46 } },
      'XL': { chest: { min: 106, max: 112 }, waist: { min: 92, max: 98 }, hip: { min: 108, max: 114 }, shoulder: { min: 46, max: 48 } },
    }
  },
  {
    id: 'p2',
    name: 'Red Summer Dress',
    category: 'dress',
    color: '#ef4444',
    price: 5490,
    fabricType: 'Silk',
    fitType: 'regular',
    stretchLevel: 'medium',
    availableSizes: ['S', 'M', 'L'],
    sizeChart: {
      'S': { chest: { min: 84, max: 90 }, waist: { min: 66, max: 72 }, hip: { min: 90, max: 96 }, shoulder: { min: 36, max: 38 } },
      'M': { chest: { min: 90, max: 96 }, waist: { min: 72, max: 78 }, hip: { min: 96, max: 102 }, shoulder: { min: 38, max: 40 } },
      'L': { chest: { min: 96, max: 102 }, waist: { min: 78, max: 84 }, hip: { min: 102, max: 108 }, shoulder: { min: 40, max: 42 } },
    }
  },
  {
    id: 'p3',
    name: 'Black Slim Trouser',
    category: 'trouser',
    color: '#171717',
    price: 4290,
    fabricType: 'Denim',
    fitType: 'slim',
    stretchLevel: 'high',
    availableSizes: ['S', 'M', 'L', 'XL'],
    sizeChart: {
      'S': { chest: { min: 0, max: 200 }, waist: { min: 72, max: 78 }, hip: { min: 88, max: 94 }, shoulder: { min: 0, max: 100 } },
      'M': { chest: { min: 0, max: 200 }, waist: { min: 78, max: 84 }, hip: { min: 94, max: 100 }, shoulder: { min: 0, max: 100 } },
      'L': { chest: { min: 0, max: 200 }, waist: { min: 84, max: 90 }, hip: { min: 100, max: 106 }, shoulder: { min: 0, max: 100 } },
      'XL': { chest: { min: 0, max: 200 }, waist: { min: 90, max: 96 }, hip: { min: 106, max: 112 }, shoulder: { min: 0, max: 100 } },
    }
  },
  {
    id: 'p4',
    name: 'Cream Blouse',
    category: 'blouse',
    color: '#fef3c7',
    price: 2990,
    fabricType: 'Chiffon',
    fitType: 'regular',
    stretchLevel: 'none',
    availableSizes: ['S', 'M', 'L'],
    sizeChart: {
      'S': { chest: { min: 86, max: 92 }, waist: { min: 68, max: 74 }, hip: { min: 92, max: 98 }, shoulder: { min: 37, max: 39 } },
      'M': { chest: { min: 92, max: 98 }, waist: { min: 74, max: 80 }, hip: { min: 98, max: 104 }, shoulder: { min: 39, max: 41 } },
      'L': { chest: { min: 98, max: 104 }, waist: { min: 80, max: 86 }, hip: { min: 104, max: 110 }, shoulder: { min: 41, max: 43 } },
    }
  },
  {
    id: 'p5',
    name: 'Green Hoodie',
    category: 'hoodie',
    color: '#10b981',
    price: 6500,
    fabricType: 'Fleece',
    fitType: 'oversized',
    stretchLevel: 'medium',
    availableSizes: ['S', 'M', 'L', 'XL'],
    sizeChart: {
      'S': { chest: { min: 95, max: 105 }, waist: { min: 80, max: 90 }, hip: { min: 95, max: 105 }, shoulder: { min: 44, max: 48 } },
      'M': { chest: { min: 105, max: 115 }, waist: { min: 90, max: 100 }, hip: { min: 105, max: 115 }, shoulder: { min: 48, max: 52 } },
      'L': { chest: { min: 115, max: 125 }, waist: { min: 100, max: 110 }, hip: { min: 115, max: 125 }, shoulder: { min: 52, max: 56 } },
      'XL': { chest: { min: 125, max: 135 }, waist: { min: 110, max: 120 }, hip: { min: 125, max: 135 }, shoulder: { min: 56, max: 60 } },
    }
  },
  {
    id: 'p6',
    name: 'Denim Jacket',
    category: 'jacket',
    color: '#1e40af',
    price: 8900,
    fabricType: 'Denim',
    fitType: 'regular',
    stretchLevel: 'none',
    availableSizes: ['S', 'M', 'L', 'XL'],
    sizeChart: {
      'S': { chest: { min: 90, max: 96 }, waist: { min: 76, max: 82 }, hip: { min: 92, max: 98 }, shoulder: { min: 41, max: 43 } },
      'M': { chest: { min: 96, max: 102 }, waist: { min: 82, max: 88 }, hip: { min: 98, max: 104 }, shoulder: { min: 43, max: 45 } },
      'L': { chest: { min: 102, max: 108 }, waist: { min: 88, max: 94 }, hip: { min: 104, max: 110 }, shoulder: { min: 45, max: 47 } },
      'XL': { chest: { min: 108, max: 114 }, waist: { min: 94, max: 100 }, hip: { min: 110, max: 116 }, shoulder: { min: 47, max: 49 } },
    }
  },
];
