'use client';

import { useState } from 'react';
import { FitProfile, Gender } from '@/lib/types';
import { Ruler, Weight, User as UserIcon, Check } from 'lucide-react';

interface Props {
  onUpdate: (profile: FitProfile) => void;
  initialValues?: Partial<FitProfile>;
}

export default function BodyMeasurementForm({ onUpdate, initialValues }: Props) {
  const [profile, setProfile] = useState<FitProfile>({
    gender: 'male',
    height: 175,
    weight: 70,
    chest: 95,
    waist: 80,
    hip: 95,
    shoulder: 40,
    preferredFit: 'regular',
    ...initialValues
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newProfile = {
      ...profile,
      [name]: name === 'gender' || name === 'preferredFit' ? value : Number(value)
    };
    setProfile(newProfile);
    onUpdate(newProfile);
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center">
          <Ruler className="text-indigo-400 w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Body Details</h3>
          <p className="text-xs text-gray-400">Enter your measurements for a perfect fit</p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Gender</label>
          <div className="grid grid-cols-3 gap-2">
            {(['male', 'female', 'other'] as Gender[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => handleChange({ target: { name: 'gender', value: g } } as any)}
                className={`py-2 px-3 rounded-lg text-sm transition-all ${
                  profile.gender === g 
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20' 
                    : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                }`}
              >
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Height (cm)</label>
            <div className="relative">
              <input
                type="number"
                name="height"
                value={profile.height}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-3 pr-8 text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <span className="absolute right-3 top-2.5 text-gray-500 text-xs">cm</span>
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Weight (kg)</label>
            <div className="relative">
              <input
                type="number"
                name="weight"
                value={profile.weight}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-3 pr-8 text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <span className="absolute right-3 top-2.5 text-gray-500 text-xs">kg</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Chest (cm)</label>
            <input
              type="number"
              name="chest"
              value={profile.chest}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Waist (cm)</label>
            <input
              type="number"
              name="waist"
              value={profile.waist}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Hips (cm)</label>
            <input
              type="number"
              name="hip"
              value={profile.hip}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider">Shoulders (cm)</label>
            <input
              type="number"
              name="shoulder"
              value={profile.shoulder}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Preferred Fit</label>
          <select
            name="preferredFit"
            value={profile.preferredFit}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none"
          >
            <option value="slim" className="bg-gray-900">Slim Fit</option>
            <option value="regular" className="bg-gray-900">Regular Fit</option>
            <option value="loose" className="bg-gray-900">Loose Fit</option>
          </select>
        </div>
      </div>
    </div>
  );
}
