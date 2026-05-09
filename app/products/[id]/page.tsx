'use client';

import { use } from 'react';
import { SAMPLE_PRODUCTS } from '@/lib/sampleData';
import { ArrowLeft, ShoppingCart, Ruler, Star, Check } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = SAMPLE_PRODUCTS.find((p) => p.id === id);

  if (!product) notFound();

  return (
    <div className="min-h-screen pb-20 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          href="/products" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-10 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to collections
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images */}
          <div className="space-y-6">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white/5 border border-white/10">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/10 cursor-pointer hover:border-white/30 transition-all">
                  <img 
                    src={product.images[0]} 
                    alt="" 
                    className="w-full h-full object-cover opacity-50 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest border border-indigo-500/20">
                  {product.category}
                </span>
                <div className="flex items-center gap-1 text-amber-400 ml-2">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold">4.9</span>
                  <span className="text-gray-500 font-medium text-xs">(128 reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight tracking-tight">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-white mb-6">${product.price}</p>
              <p className="text-gray-400 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Select Size</label>
                  <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-widest flex items-center gap-1 transition-colors">
                    <Ruler className="w-3 h-3" />
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.availableSizes.map((size) => (
                    <button 
                      key={size}
                      className="w-14 h-14 rounded-xl border border-white/10 flex items-center justify-center font-bold text-white hover:border-white/40 transition-all active:scale-90"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 block">Color</label>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center p-0.5">
                    <div className="w-full h-full rounded-full" style={{ backgroundColor: product.color }} />
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-transparent hover:border-white/20 transition-all cursor-pointer p-0.5">
                    <div className="w-full h-full rounded-full bg-gray-500" />
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-transparent hover:border-white/20 transition-all cursor-pointer p-0.5">
                    <div className="w-full h-full rounded-full bg-indigo-900" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-6">
              <button className="w-full py-5 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-200 transition-all shadow-xl shadow-white/5">
                <ShoppingCart className="w-6 h-6" />
                Add to Cart
              </button>
              
              <Link 
                href={`/avatar-preview/${product.id}`}
                className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20 group"
              >
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Ruler className="w-5 h-5" />
                </div>
                View on My Avatar
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-10 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-indigo-400">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase">Fabric</p>
                  <p className="text-xs text-gray-500">{product.fabricType}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-indigo-400">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase">Stretch</p>
                  <p className="text-xs text-gray-500">{product.stretchLevel} stretch</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
