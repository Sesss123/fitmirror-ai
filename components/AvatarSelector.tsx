'use client';

import React from 'react';
import { User, Palette, Scissors, Sparkles, Box } from 'lucide-react';
import { AvatarConfig, AvatarStyle, FitProfile } from '@/lib/types';
import { SKIN_TONES, HAIR_COLORS } from '@/lib/avatarAppearance';

interface AvatarSelectorProps {
  config: AvatarConfig;
  onChange: (config: AvatarConfig) => void;
}

const GENDERS: Array<AvatarStyle['genderPresentation']> = ['female', 'male', 'neutral'];
const HAIR_STYLES = ['short', 'medium', 'long', 'curly', 'bun', 'none'];

const BODY_TYPE_PROFILES: Record<string, Partial<FitProfile>> = {
  slim: { weight: 50, chest: 85, waist: 60, hip: 88, shoulder: 36 },
  athletic: { weight: 62, chest: 92, waist: 68, hip: 94, shoulder: 42 },
  average: { weight: 68, chest: 96, waist: 76, hip: 100, shoulder: 40 },
  curvy: { weight: 75, chest: 102, waist: 82, hip: 110, shoulder: 42 },
};

export default function AvatarSelector({ config, onChange }: AvatarSelectorProps) {
  const updateStyle = (updates: Partial<AvatarStyle>) => {
    onChange({
      ...config,
      style: { ...config.style, ...updates }
    });
  };

  const updateProfile = (updates: Partial<FitProfile>) => {
    if (!config.fitProfile) return;
    onChange({
      ...config,
      fitProfile: { ...config.fitProfile, ...updates }
    });
  };

  const currentBodyType = () => {
    if (!config.fitProfile) return 'average';
    const w = config.fitProfile.weight;
    if (w < 55) return 'slim';
    if (w < 65) return 'athletic';
    if (w < 72) return 'average';
    return 'curvy';
  };

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Gender Selection */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Gender</h3>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
          {GENDERS.map((gender) => (
            <button
              key={gender}
              onClick={() => updateStyle({ genderPresentation: gender })}
              className={`flex-grow py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                config.style.genderPresentation === gender
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {gender}
            </button>
          ))}
        </div>
      </div>

      {/* Skin Tone Selection */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Skin Tone</h3>
        <div className="flex items-center gap-4">
          {Object.entries(SKIN_TONES).map(([key, color]) => (
            <button
              key={key}
              onClick={() => updateStyle({ skinTone: key as any })}
              className={`w-10 h-10 rounded-full border-2 transition-all p-0.5 ${
                config.style.skinTone === key
                  ? 'border-indigo-500 scale-110 shadow-lg shadow-indigo-500/20'
                  : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105'
              }`}
            >
              <div 
                className="w-full h-full rounded-full shadow-inner" 
                style={{ backgroundColor: color }} 
              />
            </button>
          ))}
        </div>
      </div>

      {/* Hair Style */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Hair Style</h3>
        <div className="grid grid-cols-3 gap-3">
          {HAIR_STYLES.map((style) => (
            <button
              key={style}
              onClick={() => updateStyle({ hairStyle: style })}
              className={`group relative aspect-square rounded-2xl border transition-all overflow-hidden flex flex-col items-center justify-center gap-2 ${
                config.style.hairStyle === style
                  ? 'bg-indigo-600/10 border-indigo-500 shadow-lg shadow-indigo-500/10'
                  : 'bg-white/5 border-white/5 hover:border-white/20'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                config.style.hairStyle === style ? 'bg-indigo-500 text-white' : 'bg-white/5 text-gray-600 group-hover:text-gray-400'
              }`}>
                <Scissors className="w-4 h-4" />
              </div>
              <span className={`text-[8px] font-black uppercase tracking-widest ${
                config.style.hairStyle === style ? 'text-indigo-400' : 'text-gray-600'
              }`}>
                {style}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Hair Color */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Hair Color</h3>
        <div className="flex flex-wrap gap-4">
          {Object.entries(HAIR_COLORS).map(([key, color]) => (
            <button
              key={key}
              onClick={() => updateStyle({ hairColor: key })}
              className={`w-8 h-8 rounded-full border-2 transition-all p-0.5 ${
                config.style.hairColor === key
                  ? 'border-indigo-500 scale-110 shadow-lg'
                  : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105'
              }`}
            >
              <div 
                className="w-full h-full rounded-full" 
                style={{ backgroundColor: color }} 
              />
            </button>
          ))}
        </div>
      </div>

      {/* Body Type */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Body Type</h3>
        <div className="grid grid-cols-4 gap-2">
          {Object.keys(BODY_TYPE_PROFILES).map((type) => (
            <button
              key={type}
              onClick={() => updateProfile(BODY_TYPE_PROFILES[type])}
              className={`py-3 px-1 rounded-xl border text-[8px] font-black uppercase tracking-tighter transition-all flex flex-col items-center gap-2 ${
                currentBodyType() === type
                  ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow-lg shadow-indigo-500/10'
                  : 'bg-white/5 border-white/5 text-gray-600 hover:border-white/20'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Height Slider */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Height</h3>
          <span className="text-xs font-black text-white">{config.fitProfile?.height} cm</span>
        </div>
        <input 
          type="range" 
          min="140" 
          max="200" 
          value={config.fitProfile?.height || 170}
          onChange={(e) => updateProfile({ height: parseInt(e.target.value) })}
          className="w-full accent-indigo-600 bg-white/5 rounded-full h-1.5 appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
}
