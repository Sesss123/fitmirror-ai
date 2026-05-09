'use client';

import { use, useState, useEffect } from 'react';
import { SAMPLE_PRODUCTS } from '@/lib/sampleData';
import { FitProfile, FitResult } from '@/lib/types';
import { calculateFit } from '@/lib/fitEngine';
import AvatarViewer from '@/components/AvatarViewer';
import BodyMeasurementForm from '@/components/BodyMeasurementForm';
import FitScoreCard from '@/components/FitScoreCard';
import { ArrowLeft, Maximize2, Share2, Info } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function AvatarPreviewPage({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = use(params);
  const product = SAMPLE_PRODUCTS.find((p) => p.id === productId);

  const [profile, setProfile] = useState<FitProfile>({
    gender: 'male',
    height: 175,
    weight: 70,
    chest: 95,
    waist: 80,
    hip: 95,
    shoulder: 42,
    preferredFit: 'regular'
  });

  const [fitResult, setFitResult] = useState<FitResult | null>(null);

  useEffect(() => {
    if (product) {
      const result = calculateFit(product, profile);
      setFitResult(result);
    }
  }, [profile, product]);

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-[#050505] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between glass z-20">
        <div className="flex items-center gap-6">
          <Link href={`/products/${product.id}`} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </Link>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-widest">{product.name}</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">Virtual Fitting Room</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400">
            <Info className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-grow flex flex-col lg:flex-row relative">
        {/* Left: 3D Viewer */}
        <div className="flex-grow relative h-[50vh] lg:h-auto">
          <AvatarViewer 
            profile={profile} 
            garmentTemplate={product.garmentTemplate}
            color={product.color}
          />
          
          <div className="absolute top-6 left-6 p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 max-w-[200px]">
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mb-1">Status</p>
            <p className="text-xs text-gray-300 leading-relaxed">
              3D Avatar adjusted to <span className="text-white font-bold">{profile.height}cm</span> height and <span className="text-white font-bold">{profile.chest}cm</span> chest.
            </p>
          </div>
        </div>

        {/* Right: Controls & Results */}
        <div className="w-full lg:w-[450px] bg-[#0a0a0a] border-l border-white/5 overflow-y-auto z-10 custom-scrollbar">
          <div className="p-8 space-y-8 pb-32">
            <section>
              <h2 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-6">1. Body Profile</h2>
              <BodyMeasurementForm onUpdate={setProfile} initialValues={profile} />
            </section>

            <section>
              <h2 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-6">2. Fit Analysis</h2>
              {fitResult && <FitScoreCard result={fitResult} />}
            </section>

            <div className="p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
              <p className="text-xs text-gray-400 leading-relaxed italic">
                "Our fit engine considers fabric stretch ({product.stretchLevel}) and your preferred {profile.preferredFit} style to give you the most accurate size suggestion."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
