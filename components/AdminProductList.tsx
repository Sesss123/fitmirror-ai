'use client';

import React from 'react';
import { Edit2, Trash2, Tag, Layers } from 'lucide-react';
import { ProductPreview } from '@/lib/types';

interface AdminProductListProps {
  products: ProductPreview[];
}

const AdminProductList: React.FC<AdminProductListProps> = ({ products }) => {
  return (
    <div className="overflow-x-auto custom-scrollbar">
      <table className="w-full text-left border-separate border-spacing-y-4">
        <thead>
          <tr className="text-gray-500 text-[10px] font-black uppercase tracking-widest px-4">
            <th className="pb-2 pl-6">Product</th>
            <th className="pb-2">Category</th>
            <th className="pb-2">Configuration</th>
            <th className="pb-2">Sizes</th>
            <th className="pb-2 pr-6 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="space-y-4">
          {products.map((product) => (
            <tr key={product.id} className="glass-card group hover:bg-white/[0.03] transition-all">
              <td className="py-5 pl-6 rounded-l-[1.5rem] border-y border-l border-white/5">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${product.color}20`, border: `1px solid ${product.color}40` }}
                  >
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: product.color }} />
                  </div>
                  <div>
                    <p className="font-bold text-white group-hover:text-indigo-400 transition-colors">{product.name}</p>
                    <p className="text-xs text-gray-500 font-medium">ID: {product.id}</p>
                  </div>
                </div>
              </td>
              <td className="py-5 border-y border-white/5">
                <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-gray-400">
                  {product.category}
                </span>
              </td>
              <td className="py-5 border-y border-white/5">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Layers className="w-3 h-3" />
                    <span>{product.fitType} Fit</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Tag className="w-3 h-3" />
                    <span>{product.fabricType}</span>
                  </div>
                </div>
              </td>
              <td className="py-5 border-y border-white/5">
                <div className="flex gap-1">
                  {product.availableSizes.map((size) => (
                    <span key={size} className="w-6 h-6 rounded bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-[10px] font-bold text-indigo-300">
                      {size}
                    </span>
                  ))}
                </div>
              </td>
              <td className="py-5 pr-6 rounded-r-[1.5rem] border-y border-r border-white/5 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button className="p-2 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProductList;
