'use client';

import { SizeChart, SizeDimensions } from '@/lib/types';

interface Props {
  chart: SizeChart;
  onChange: (chart: SizeChart) => void;
}

export default function SizeChartEditor({ chart, onChange }: Props) {
  const sizes = ['S', 'M', 'L', 'XL'];
  const metrics: (keyof SizeDimensions)[] = [
    'chestMin', 'chestMax', 
    'waistMin', 'waistMax', 
    'hipMin', 'hipMax', 
    'shoulderMin', 'shoulderMax', 
    'length'
  ];

  const handleInputChange = (size: string, metric: keyof SizeDimensions, value: number) => {
    const newChart = {
      ...chart,
      [size]: {
        ...chart[size],
        [metric]: value
      }
    };
    onChange(newChart);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white/5">
            <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] border border-white/10">Size</th>
            {metrics.map((m) => (
              <th key={m} className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] border border-white/10 min-w-[100px]">
                {m.replace(/([A-Z])/g, ' $1')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sizes.map((size) => (
            <tr key={size}>
              <td className="px-4 py-3 font-bold text-white bg-white/5 border border-white/10 text-center">{size}</td>
              {metrics.map((m) => (
                <td key={m} className="px-2 py-2 border border-white/10">
                  <input 
                    type="number"
                    value={chart[size]?.[m] || 0}
                    onChange={(e) => handleInputChange(size, m, Number(e.target.value))}
                    className="w-full bg-transparent text-sm text-gray-300 focus:text-white focus:outline-none text-center"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
