'use client';

import React, { useState } from 'react';
import { Ruler, Sparkles, RotateCcw } from 'lucide-react';
import { FitProfile } from '@/lib/types';

interface BodyMeasurementFormProps {
  onSubmit: (profile: FitProfile) => void;
  onReset: () => void;
}

export default function BodyMeasurementForm({ onSubmit, onReset }: BodyMeasurementFormProps) {
  const [formData, setFormData] = useState<FitProfile>({
    gender: 'female',
    height: 165,
    weight: 55,
    chest: 88,
    waist: 65,
    hip: 92,
    shoulder: 38,
    preferredFit: 'regular',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const val = e.target.type === 'number' ? Math.max(0, parseFloat(value) || 0) : value;
    const newData = { ...formData, [name]: val };
    setFormData(newData);
    onSubmit(newData); // Live updates
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Height (cm)</label>
          <input
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-4 text-sm font-black text-white focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Weight (kg)</label>
          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/5 rounded-2xl px-4 py-4 text-sm font-black text-white focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 ml-1">Detailed Measurements</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Chest', name: 'chest' },
            { label: 'Waist', name: 'waist' },
            { label: 'Hips', name: 'hip' },
            { label: 'Shoulders', name: 'shoulder' },
          ].map((item) => (
            <div key={item.name} className="space-y-2">
              <label className="text-[9px] font-bold uppercase tracking-widest text-gray-600 ml-1">{item.label}</label>
              <input
                type="number"
                name={item.name}
                value={(formData as any)[item.name]}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-xs font-bold text-gray-300 focus:outline-none focus:border-indigo-500/30 transition-all"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-4">
        <button
          type="button"
          onClick={() => {
            const sample = { gender: 'female', height: 172, weight: 62, chest: 92, waist: 68, hip: 96, shoulder: 40, preferredFit: 'slim' as const };
            setFormData(sample);
            onSubmit(sample);
          }}
          className="py-4 bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-gray-400 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 group-hover:animate-pulse" />
          Smart Sync
        </button>
        <button
          type="button"
          onClick={onReset}
          className="py-4 bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-gray-500 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>
    </div>
  );
}
