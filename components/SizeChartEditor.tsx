'use client';

import React from 'react';
import { Ruler, Info } from 'lucide-react';
import { ProductSizeChart, SizeMeasurementRange } from '@/lib/types';

interface SizeChartEditorProps {
  selectedSizes: string[];
  value: ProductSizeChart;
  onChange: (chart: ProductSizeChart) => void;
}

const SizeChartEditor: React.FC<SizeChartEditorProps> = ({ selectedSizes, value, onChange }) => {
  const handleRangeChange = (size: string, area: keyof ProductSizeChart[string], field: keyof SizeMeasurementRange, val: number) => {
    const numericVal = Math.max(0, val);
    const updatedSize = {
      ...value[size],
      [area]: {
        ...(value[size]?.[area] as SizeMeasurementRange),
        [field]: numericVal
      }
    };

    onChange({
      ...value,
      [size]: updatedSize
    });
  };

  if (selectedSizes.length === 0) {
    return (
      <div className="p-12 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-center">
        <Ruler className="w-12 h-12 text-gray-700 mb-4" />
        <p className="text-gray-500 text-sm">Select at least one size to configure the measurement chart.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
        <Info className="w-4 h-4 text-indigo-400" />
        <p className="text-[10px] text-indigo-300/80 uppercase font-black tracking-widest">
          Enter measurement ranges in centimeters (cm) for each size.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {selectedSizes.map((size) => (
          <div key={size} className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-sm font-black text-indigo-300">
                {size}
              </span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Measurement Profile</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {/* Chest */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Chest (Min-Max)</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="number"
                    value={value[size]?.chest?.min || 0}
                    onChange={(e) => handleRangeChange(size, 'chest', 'min', parseInt(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                  />
                  <span className="text-gray-600">-</span>
                  <input 
                    type="number"
                    value={value[size]?.chest?.max || 0}
                    onChange={(e) => handleRangeChange(size, 'chest', 'max', parseInt(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              {/* Waist */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Waist (Min-Max)</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="number"
                    value={value[size]?.waist?.min || 0}
                    onChange={(e) => handleRangeChange(size, 'waist', 'min', parseInt(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                  />
                  <span className="text-gray-600">-</span>
                  <input 
                    type="number"
                    value={value[size]?.waist?.max || 0}
                    onChange={(e) => handleRangeChange(size, 'waist', 'max', parseInt(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              {/* Hip */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Hip (Min-Max)</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="number"
                    value={value[size]?.hip?.min || 0}
                    onChange={(e) => handleRangeChange(size, 'hip', 'min', parseInt(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                  />
                  <span className="text-gray-600">-</span>
                  <input 
                    type="number"
                    value={value[size]?.hip?.max || 0}
                    onChange={(e) => handleRangeChange(size, 'hip', 'max', parseInt(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              {/* Shoulder */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Shoulder (Min-Max)</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="number"
                    value={value[size]?.shoulder?.min || 0}
                    onChange={(e) => handleRangeChange(size, 'shoulder', 'min', parseInt(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                  />
                  <span className="text-gray-600">-</span>
                  <input 
                    type="number"
                    value={value[size]?.shoulder?.max || 0}
                    onChange={(e) => handleRangeChange(size, 'shoulder', 'max', parseInt(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SizeChartEditor;
