import { sampleProducts } from './sampleProducts';
import { ProductPreview, ProductCategory } from './types';

// Simulated Firestore Service
export const productService = {
  // Fetch all products
  async getAllProducts(): Promise<ProductPreview[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return sampleProducts;
  },

  // Fetch product by ID
  async getProductById(id: string): Promise<ProductPreview | undefined> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return sampleProducts.find(p => p.id === id);
  },

  // Fetch products by category
  async getProductsByCategory(category: ProductCategory): Promise<ProductPreview[]> {
    await new Promise(resolve => setTimeout(resolve, 400));
    return sampleProducts.filter(p => p.category === category);
  },

  // Filter products
  async filterProducts(filters: { 
    category?: ProductCategory | 'all', 
    fitType?: string | 'all',
    search?: string 
  }): Promise<ProductPreview[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    let filtered = [...sampleProducts];

    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    if (filters.fitType && filters.fitType !== 'all') {
      filtered = filtered.filter(p => p.fitType === filters.fitType);
    }

    if (filters.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }
};
