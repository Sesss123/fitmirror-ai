'use client';

import React from 'react';
import { Box, User, Move, RotateCw, Maximize2 } from 'lucide-react';

interface ViewControlsProps {
  onCameraChange: (view: 'front' | 'side' | 'back') => void;
  onReset: () => void;
}

export default function ViewControls({ onCameraChange, onReset }: ViewControlsProps) {
  const [active, setActive] = React.useState<'front' | 'side' | 'back' | 'reset'>('front');

  const handleAction = (action: 'front' | 'side' | 'back' | 'reset') => {
    setActive(action);
    if (action === 'reset') onReset();
    else onCameraChange(action);
  };

  const btnClass = (type: string) => `
    flex flex-col items-center justify-center gap-2 px-6 py-4 rounded-[1.25rem] border transition-all duration-300
    ${active === type 
      ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/30 -translate-y-1' 
      : 'bg-black/40 border-white/5 text-gray-500 hover:text-gray-300 hover:bg-black/60'}
  `;

  return (
    <div className="flex items-center gap-3 p-2 bg-black/20 backdrop-blur-2xl rounded-[2rem] border border-white/5 shadow-2xl animate-fade-in-down">
      <button onClick={() => handleAction('front')} className={btnClass('front')}>
        <User className={`w-5 h-5 ${active === 'front' ? 'text-white' : 'text-gray-500'}`} />
        <span className="text-[10px] font-black uppercase tracking-widest">Front</span>
      </button>
      
      <button onClick={() => handleAction('side')} className={btnClass('side')}>
        <Box className={`w-5 h-5 ${active === 'side' ? 'text-white' : 'text-gray-500'}`} />
        <span className="text-[10px] font-black uppercase tracking-widest">Side</span>
      </button>
      
      <button onClick={() => handleAction('back')} className={btnClass('back')}>
        <RotateCw className={`w-5 h-5 ${active === 'back' ? 'text-white' : 'text-gray-500'}`} />
        <span className="text-[10px] font-black uppercase tracking-widest">Back</span>
      </button>

      <div className="w-px h-10 bg-white/5 mx-2" />
      
      <button onClick={() => handleAction('reset')} className={btnClass('reset')}>
        <Maximize2 className="w-5 h-5 text-gray-500" />
        <span className="text-[10px] font-black uppercase tracking-widest">Reset</span>
      </button>
    </div>
  );
}
