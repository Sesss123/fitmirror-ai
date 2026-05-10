'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, Share2, Info, Target, Ruler, User, ShoppingCart, MousePointer2, Move } from 'lucide-react';
import AvatarViewer from '@/components/AvatarViewer';
import BodyMeasurementForm from '@/components/BodyMeasurementForm';
import AvatarSelector from '@/components/AvatarSelector';
import FitScoreCard from '@/components/FitScoreCard';
import PreviewInfoPanel from '@/components/PreviewInfoPanel';
import { FitProfile, FitResult, ProductPreview, AvatarConfig } from '@/lib/types';
import { calculateFitResult } from '@/lib/fitEngine';
import { productService } from '@/lib/productService';

export default function AvatarPreviewPage({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = use(params);
  const [product, setProduct] = useState<ProductPreview | null>(null);
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState<FitProfile>({
    gender: 'female',
    height: 165,
    weight: 55,
    chest: 88,
    waist: 65,
    hip: 92,
    shoulder: 38,
    preferredFit: 'regular'
  });

  const [avatarConfig, setAvatarConfig] = useState<AvatarConfig>({
    style: {
      genderPresentation: 'female',
      skinTone: 'medium',
      hairStyle: 'medium',
      hairColor: 'brown',
    },
    fitProfile: profile
  });

  useEffect(() => {
    setAvatarConfig(prev => ({ ...prev, fitProfile: profile }));
  }, [profile]);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const data = await productService.getProductById(productId);
      setProduct(data || null);
      setLoading(false);
    };
    fetchProduct();
  }, [productId]);

  const [fitResult, setFitResult] = useState<FitResult | null>(null);

  useEffect(() => {
    if (product) {
      const result = calculateFitResult(profile, product);
      setFitResult(result || null);
    }
  }, [profile, product]);

  if (loading) {
    return <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white font-black tracking-widest uppercase">Initializing Lab...</div>;
  }

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col font-sans selection:bg-indigo-500/30">
      {/* Top Navigation */}
      <header className="px-8 py-5 flex items-center justify-between z-50">
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <Link href="/products" className="text-gray-500 hover:text-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl font-black uppercase tracking-[0.15em] text-white">
              {product.name}
            </h1>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mt-1 ml-8">
            Virtual Fitting Lab <span className="mx-2 text-white/10">•</span> AI Powered
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all text-gray-400 hover:text-white">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-2xl transition-all font-bold text-sm shadow-lg shadow-indigo-600/20">
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="flex-grow flex relative overflow-hidden px-8 pb-8 gap-8">
        
        {/* Left Sidebar: Avatar Creator */}
        <aside className="w-[320px] flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2 animate-fade-in-left">
          <div className="p-6 glass-card rounded-[2.5rem] border border-white/5 space-y-8 shadow-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                <User className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h2 className="text-sm font-black uppercase tracking-widest text-white">Avatar Creator</h2>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Customize your look</p>
              </div>
            </div>

            <AvatarSelector config={avatarConfig} onChange={setAvatarConfig} />
            
            <div className="pt-4 border-t border-white/5">
              <button 
                onClick={() => setProfile({ ...profile, height: 170, weight: 70 })}
                className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 transition-all flex items-center justify-center gap-3 border border-white/5"
              >
                Reset Avatar
              </button>
            </div>
          </div>
        </aside>

        {/* Center: 3D Viewport */}
        <section className="flex-grow relative glass-card rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl bg-gradient-to-b from-[#0d0d12] to-[#050505]">
          <AvatarViewer avatarConfig={avatarConfig} product={product} />
          
          {/* Viewport Instructions */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-6 z-20">
            <div className="flex items-center gap-2">
              <MousePointer2 className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">Drag to rotate</span>
            </div>
            <div className="w-px h-3 bg-white/10" />
            <div className="flex items-center gap-2">
              <Move className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">Scroll to zoom</span>
            </div>
          </div>
        </section>

        {/* Right Sidebar: Product & Analysis */}
        <aside className="w-[360px] flex flex-col gap-6 overflow-y-auto custom-scrollbar pl-2 animate-fade-in-right">
          
          {/* Product Info Card */}
          <div className="p-6 glass-card rounded-[2.5rem] border border-white/5 space-y-6 shadow-xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Selected Product</h3>
            <div className="flex items-center gap-5">
              <div className="w-24 h-28 bg-white/5 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center relative group">
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{ backgroundColor: product.color }}
                />
                <ShoppingCart className="w-10 h-10 text-white/10 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-bold text-white uppercase tracking-wider">{product.name}</p>
                <p className="text-indigo-400 font-black tracking-widest">Rs. {product.price?.toLocaleString() || '0'}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Size:</span>
                  <select className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-[10px] font-bold focus:outline-none">
                    {product.availableSizes.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Morphing Status */}
          <div className="p-5 glass-card rounded-3xl border border-white/5 bg-indigo-500/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-green-500/20 border border-green-500/30">
                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[8px] font-black text-green-400 uppercase">Live</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Real-time Morphing</p>
                <p className="text-[11px] text-gray-300 leading-relaxed mt-0.5">
                  Avatar adjusted to <span className="text-white font-black">{profile.height}cm</span> and <span className="text-white font-black">{profile.chest}cm</span> chest.
                </p>
              </div>
            </div>
          </div>

          {/* Body Measurements Display */}
          <div className="p-6 glass-card rounded-[2.5rem] border border-white/5 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <Ruler className="w-4 h-4 text-emerald-400" />
                </div>
                <h2 className="text-xs font-black uppercase tracking-widest">Body Details</h2>
              </div>
              <button className="text-[9px] font-black uppercase text-gray-500 hover:text-white transition-colors">Edit All</button>
            </div>
            
            <div className="space-y-4">
              {Object.entries(profile).filter(([k]) => k !== 'gender' && k !== 'preferredFit').map(([key, val]) => (
                <div key={key} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest capitalize">{key}</span>
                  <span className="text-xs font-black text-gray-200">{val}{key === 'weight' ? 'kg' : 'cm'}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fit Prediction */}
          <div className="mt-auto">
            <FitScoreCard fitResult={fitResult!} fitProfile={profile} product={product} />
          </div>

          {/* Action Button */}
          <button className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 rounded-[2rem] text-xs font-black uppercase tracking-[0.3em] text-white transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 active:scale-95 group">
            <ShoppingCart className="w-4 h-4 group-hover:animate-bounce" />
            Add to Cart
          </button>
        </aside>
      </main>
    </div>
  );
}
