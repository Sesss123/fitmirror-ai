'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Eye, Star } from 'lucide-react';
import { ProductPreview } from '@/lib/types';

interface ProductCardProps {
  product: ProductPreview;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative glass-card rounded-[2rem] border border-white/5 overflow-hidden hover:border-white/20 transition-all duration-500 animate-fade-in">
      {/* Product Image Placeholder */}
      <div className="aspect-[4/5] w-full bg-white/5 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:scale-110 transition-transform duration-700">
          <ShoppingBag className="w-24 h-24 text-white" />
        </div>
        
        {/* Color Indicator */}
        <div 
          className="absolute top-4 right-4 w-6 h-6 rounded-full border border-white/20 shadow-lg"
          style={{ backgroundColor: product.color }}
        />

        {/* Quick Actions Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent flex gap-2">
          <Link 
            href={`/products/${product.id}`}
            className="flex-grow py-3 bg-white text-black font-bold text-xs rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
          >
            <Eye className="w-4 h-4" />
            Quick View
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="p-6 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{product.category}</span>
          <div className="flex items-center gap-1 text-amber-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-[10px] font-bold">4.8</span>
          </div>
        </div>
        
        <h3 className="font-bold text-white group-hover:text-indigo-400 transition-colors truncate">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-black text-white">$129.00</span>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter bg-white/5 px-2 py-1 rounded-lg">
            {product.fitType} fit
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
