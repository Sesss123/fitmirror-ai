'use client';

import React from 'react';
import { Target, CheckCircle2, AlertCircle } from 'lucide-react';
import { FitResult, FitProfile, ProductPreview } from '@/lib/types';

interface FitScoreCardProps {
  fitResult: FitResult;
  fitProfile: FitProfile;
  product: ProductPreview;
}

export default function FitScoreCard({ fitResult, fitProfile, product }: FitScoreCardProps) {
  if (!fitResult) return (
    <div className="p-6 glass-card rounded-[2.5rem] border border-white/5 animate-pulse">
      <div className="h-20 bg-white/5 rounded-2xl" />
    </div>
  );

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 75) return 'text-indigo-400';
    return 'text-amber-400';
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'from-green-500/20 to-green-500/5 border-green-500/20';
    if (score >= 75) return 'from-indigo-500/20 to-indigo-500/5 border-indigo-500/20';
    return 'from-amber-500/20 to-amber-500/5 border-amber-500/20';
  };

  const circumference = 2 * Math.PI * 38;
  const offset = circumference - (fitResult.fitConfidence / 100) * circumference;

  return (
    <div className={`p-6 glass-card rounded-[2.5rem] border bg-gradient-to-br ${getScoreBg(fitResult.fitConfidence)} shadow-2xl transition-all duration-700 animate-fade-in`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Fit Prediction</h3>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/5 border border-white/10">
          <Target className="w-3 h-3 text-white/40" />
          <span className="text-[8px] font-black text-white/40 uppercase">AI Score</span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        {/* Circular Gauge */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            {/* Background Track */}
            <circle
              cx="56"
              cy="56"
              r="38"
              fill="transparent"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="10"
            />
            {/* Progress Track */}
            <circle
              cx="56"
              cy="56"
              r="38"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className={`${getScoreColor(fitResult.fitConfidence)} transition-all duration-1000 ease-out`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-2xl font-black ${getScoreColor(fitResult.fitConfidence)}`}>
              {fitResult.fitConfidence}%
            </span>
          </div>
        </div>

        <div className="flex-grow space-y-3">
          <div className="flex items-center gap-2">
            {fitResult.fitConfidence >= 80 ? (
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-400" />
            )}
            <p className="text-sm font-black text-white uppercase tracking-wider">
              {fitResult.fitConfidence >= 90 ? 'Perfect Fit' : fitResult.fitConfidence >= 75 ? 'Great Fit' : 'Fair Fit'}
            </p>
          </div>
          <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
            Size <span className="text-white font-bold">{fitResult.recommendedSize}</span> is {fitResult.fitConfidence >= 90 ? 'perfectly' : 'ideally'} matched to your {fitProfile.height}cm frame.
          </p>
          
          <button className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-indigo-400 hover:text-indigo-300 transition-colors">
            Size Guide 
            <Target className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
