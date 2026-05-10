'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ShopNavbar from '@/components/ShopNavbar';
import ProductCard from '@/components/ProductCard';
import { productService } from '@/lib/productService';
import { ProductPreview, ProductCategory } from '@/lib/types';
import { Search, X, SlidersHorizontal } from 'lucide-react';

function CatalogContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') as ProductCategory | 'all' | null;

  const [products, setProducts] = useState<ProductPreview[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>(categoryParam || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await productService.filterProducts({ 
        category: activeCategory,
        search: searchQuery
      });
      setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, [activeCategory, searchQuery]);

  const categories: (ProductCategory | 'all')[] = [
    'all', 'tshirt', 'shirt', 'dress', 'trouser', 'skirt', 'blouse', 'hoodie', 'jacket'
  ];

  return (
    <main className="max-w-7xl mx-auto pt-32 pb-20 px-6">
      {/* Catalog Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h1 className="text-5xl font-black tracking-tighter mb-2 uppercase italic">Catalog</h1>
          <p className="text-gray-500 font-medium uppercase tracking-widest text-xs">Browse our full collection of premium garments.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 bg-white/5 border border-white/5 rounded-2xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl glass border border-white/5 text-sm font-bold hover:bg-white/10 transition-all">
            <SlidersHorizontal className="w-4 h-4" />
            Sort
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1 space-y-10">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-6">Categories</h3>
            <div className="flex flex-col gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-left px-4 py-3 rounded-xl transition-all font-bold text-sm capitalize ${
                    activeCategory === cat 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-gray-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-6">Fit Type</h3>
            <div className="flex flex-wrap gap-2">
              {['Slim', 'Regular', 'Oversized'].map((fit) => (
                <button key={fit} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-gray-400 hover:text-white transition-all">
                  {fit}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-[4/6] bg-white/5 rounded-[2rem] animate-pulse" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <X className="w-10 h-10 text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your filters or search query.</p>
              <button 
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="mt-6 text-indigo-400 font-bold hover:underline underline-offset-4"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function ProductsCatalog() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <ShopNavbar />
      <Suspense fallback={<div className="pt-32 text-center text-gray-500">Loading catalog...</div>}>
        <CatalogContent />
      </Suspense>
    </div>
  );
}
