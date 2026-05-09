'use client';

import { RotateCw, Maximize2, Minimize2, User, Box, ArrowRight } from 'lucide-react';

interface Props {
  onCameraChange: (view: 'front' | 'back' | 'side') => void;
  onReset: () => void;
}

export default function ViewControls({ onCameraChange, onReset }: Props) {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-10">
      <button 
        onClick={() => onCameraChange('front')}
        className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white hover:bg-white/10 transition-all"
      >
        Front
      </button>
      <div className="w-px h-4 bg-white/10" />
      <button 
        onClick={() => onCameraChange('side')}
        className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white hover:bg-white/10 transition-all"
      >
        Side
      </button>
      <div className="w-px h-4 bg-white/10" />
      <button 
        onClick={() => onCameraChange('back')}
        className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white hover:bg-white/10 transition-all"
      >
        Back
      </button>
      <div className="w-px h-4 bg-white/20 mx-2" />
      <button 
        onClick={onReset}
        className="p-2 rounded-xl text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-all"
        title="Reset View"
      >
        <RotateCw className="w-5 h-5" />
      </button>
    </div>
  );
}
