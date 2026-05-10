'use client';

import React, { useState, useEffect } from 'react';
import { use } from 'react';
import Link from 'next/link';
import { ShoppingBag, ChevronLeft, Sparkles, Monitor, Info, Check, ShieldCheck, Truck } from 'lucide-react';
import ShopNavbar from '@/components/ShopNavbar';
import { productService } from '@/lib/productService';
import { ProductPreview } from '@/lib/types';
import { notFound } from 'next/navigation';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<ProductPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const data = await productService.getProductById(id);
      if (data) {
        setProduct(data);
        setSelectedSize(data.availableSizes[0]);
      } else {
        setProduct(null);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">Loading...</div>;
  }

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <ShopNavbar />
      
      <main className="max-w-7xl mx-auto pt-32 pb-20 px-6">
        <Link 
          href="/products" 
          className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-bold group mb-12"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Media */}
          <div className="space-y-6">
            <div className="aspect-[4/5] bg-white/5 rounded-[3rem] border border-white/5 flex items-center justify-center overflow-hidden group">
              <ShoppingBag className="w-48 h-48 text-white opacity-10 group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="aspect-square bg-white/5 rounded-2xl border border-white/5 opacity-50 hover:opacity-100 transition-opacity cursor-pointer" />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600/10 border border-indigo-500/20 w-fit">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-300">New Arrival</span>
              </div>
              <h1 className="text-5xl font-black tracking-tighter leading-[0.9]">{product.name}</h1>
              <p className="text-3xl font-black text-white">$129.00</p>
            </div>

            <div className="space-y-6 pb-8 border-b border-white/5">
              <p className="text-gray-400 leading-relaxed italic">
                A premium {product.category} crafted from high-quality {product.fabricType}. Designed for a {product.fitType} fit with {product.stretchLevel} stretch for maximum comfort and style.
              </p>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Quality Assured</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Truck className="w-4 h-4 text-indigo-400" />
                  <span>Free Express Shipping</span>
                </div>
              </div>
            </div>

            {/* Selection Controls */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-500">Select Size</span>
                  <button className="text-[10px] font-bold text-indigo-400 hover:underline underline-offset-4 flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    Size Guide
                  </button>
                </div>
                <div className="flex gap-3">
                  {product.availableSizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-12 rounded-xl font-bold transition-all border ${
                        selectedSize === size 
                          ? 'bg-white text-black border-white' 
                          : 'bg-white/5 border-white/10 text-white hover:border-white/20'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-grow py-5 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-200 transition-all active:scale-95">
                  Add to Cart
                  <Check className="w-5 h-5" />
                </button>
                <Link 
                  href={`/avatar-preview/${product.id}`}
                  className="flex-grow py-5 bg-indigo-600 text-white font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-indigo-500 transition-all shadow-[0_20px_40px_rgba(79,70,229,0.2)] active:scale-95 group"
                >
                  <Monitor className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  View on My Avatar
                </Link>
              </div>
              
              <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-4">
                <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-400 leading-relaxed">
                  <span className="text-indigo-300 font-bold">Smart Preview Available:</span> Use our virtual fitting room to see how this {product.category} fits your body measurements and get a real-time size recommendation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
