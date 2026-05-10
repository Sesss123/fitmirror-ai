'use client';

import React from 'react';
import { ShoppingBag, Tag, Layers } from 'lucide-react';
import { sampleProducts } from '@/lib/sampleProducts';
import { ProductPreview } from '@/lib/types';

interface ProductSelectorProps {
  onSelect: (product: ProductPreview) => void;
  selectedId?: string;
}

const ProductSelector: React.FC<ProductSelectorProps> = ({ onSelect, selectedId }) => {
  return (
    <div className="flex flex-col gap-6 p-8 glass-card rounded-[2rem] border border-white/10 animate-fade-in h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Select Garment</h2>
          <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Product Catalog</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 text-purple-400" />
        </div>
      </div>

      <div className="flex-grow overflow-y-auto pr-2 space-y-4 custom-scrollbar">
        {sampleProducts.map((product) => (
          <button
            key={product.id}
            onClick={() => onSelect(product)}
            className={`w-full text-left p-4 rounded-2xl border transition-all group ${
              selectedId === product.id 
                ? 'bg-indigo-500/10 border-indigo-500/50 ring-1 ring-indigo-500/20' 
                : 'bg-white/5 border-white/5 hover:border-white/20'
            }`}
          >
            <div className="flex items-center gap-4">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${product.color}20`, border: `1px solid ${product.color}40` }}
              >
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: product.color }} />
              </div>
              <div className="flex-grow min-w-0">
                <p className={`font-bold truncate ${selectedId === product.id ? 'text-white' : 'text-gray-300'}`}>
                  {product.name}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[10px] text-gray-500 flex items-center gap-1 uppercase font-bold tracking-tighter">
                    <Tag className="w-3 h-3" />
                    {product.category}
                  </span>
                  <span className="text-[10px] text-gray-500 flex items-center gap-1 uppercase font-bold tracking-tighter">
                    <Layers className="w-3 h-3" />
                    {product.fitType}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      {!selectedId && (
        <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-center">
          <p className="text-xs text-amber-300/80">Select a product to preview on avatar</p>
        </div>
      )}
    </div>
  );
};

export default ProductSelector;
