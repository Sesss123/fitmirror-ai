import Link from 'next/link';
import { Product } from '@/lib/types';
import { ShoppingCart, Eye } from 'lucide-react';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500 animate-fade-in">
      <div className="aspect-[4/5] overflow-hidden relative">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <Link 
            href={`/products/${product.id}`}
            className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
          >
            <Eye className="w-5 h-5" />
            Quick View
          </Link>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest mb-1">{product.category}</p>
            <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">{product.name}</h3>
          </div>
          <p className="text-xl font-bold text-white">${product.price}</p>
        </div>
        
        <div className="flex items-center gap-2 mt-4">
          <div className="flex -space-x-2">
            {['S', 'M', 'L', 'XL'].map((size) => (
              <div key={size} className="w-8 h-8 rounded-full bg-black border border-white/10 flex items-center justify-center text-[10px] font-bold text-gray-400">
                {size}
              </div>
            ))}
          </div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest ml-auto">Available Sizes</span>
        </div>
      </div>
    </div>
  );
}
