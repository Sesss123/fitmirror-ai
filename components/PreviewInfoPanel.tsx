'use client';

import React from 'react';
import { Info, Ruler, Activity, Shirt, Target, User } from 'lucide-react';
import { FitProfile, ProductPreview, FitResult } from '@/lib/types';

interface PreviewInfoPanelProps {
  fitProfile?: FitProfile;
  product?: ProductPreview;
  fitResult?: FitResult;
  avatarConfig?: AvatarConfig;
}

const PreviewInfoPanel: React.FC<PreviewInfoPanelProps> = ({ fitProfile, product, fitResult, avatarConfig }) => {
  return (
    <div className="flex flex-col gap-6 h-full p-8 glass-card rounded-[2rem] border border-white/10 animate-fade-in overflow-y-auto">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Analysis</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          {fitResult 
            ? `Recommended Size: ${fitResult.recommendedSize} (${fitResult.fitConfidence}% Confidence)`
            : "Reviewing your measurements and product selection..."}
        </p>
      </div>

      <div className="space-y-4">
        {/* Fit Engine Status */}
        <div className={`p-4 rounded-2xl border transition-all ${fitResult ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-white/5 border-white/5 opacity-50'}`}>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
              <Target className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Fit Engine</p>
              <p className="text-white font-medium">{fitResult ? "Active & Calculated" : "Waiting for Data"}</p>
            </div>
          </div>
          
          {fitResult && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 pt-2 border-t border-white/10">
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">Best Fit</span>
                <span className="text-indigo-300 font-bold">{fitResult.recommendedSize}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">Confidence</span>
                <span className="text-indigo-300">{fitResult.fitConfidence}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Avatar Style Status */}
        <div className={`p-4 rounded-2xl border transition-all ${avatarConfig ? 'bg-amber-500/10 border-amber-500/30' : 'bg-white/5 border-white/5 opacity-50'}`}>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <User className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Avatar Style</p>
              <p className="text-white font-medium">{avatarConfig ? `${avatarConfig.style.genderPresentation} • ${avatarConfig.style.skinTone}` : "Default"}</p>
            </div>
          </div>
          {avatarConfig && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 pt-2 border-t border-white/10">
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">Hair</span>
                <span className="text-amber-300 font-bold capitalize">{avatarConfig.style.hairStyle}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500 uppercase font-bold">Color</span>
                <span className="text-amber-300 font-bold capitalize">{avatarConfig.style.hairColor}</span>
              </div>
            </div>
          )}
        </div>

        {/* Clothing Status */}
        <div className={`p-4 rounded-2xl border transition-all ${product ? 'bg-purple-500/10 border-purple-500/30' : 'bg-white/5 border-white/5 opacity-50'}`}>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Shirt className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Clothing Item</p>
              <p className="text-white font-medium">{product ? product.name : "Not selected yet"}</p>
            </div>
          </div>
        </div>

        {/* Body Profile Status */}
        <div className={`p-4 rounded-2xl border transition-all ${fitProfile ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/5 opacity-50'}`}>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Ruler className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Body Profile</p>
              <p className="text-white font-medium">{fitProfile ? "Measurements Ready" : "Generic Avatar"}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 border-dashed">
        <div className="flex gap-3">
          <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <p className="text-xs text-indigo-300/80 leading-relaxed">
            <span className="font-bold text-indigo-300">Phase 6:</span> Realistic human-like avatar engine. Customize your appearance and preview the outfit.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PreviewInfoPanel;
