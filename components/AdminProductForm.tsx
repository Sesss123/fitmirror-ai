'use client';

import React, { useState } from 'react';
import { Save, Layers, Tag, Ruler } from 'lucide-react';
import { ProductPreview } from '@/lib/types';
import SizeChartEditor from './SizeChartEditor';

interface AdminProductFormProps {
  onSubmit: (product: Partial<ProductPreview>) => void;
  initialData?: ProductPreview;
}

const AdminProductForm: React.FC<AdminProductFormProps> = ({ onSubmit, initialData }) => {
  const [formData, setFormData] = useState<Partial<ProductPreview>>(initialData || {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: 'tshirt',
    color: '#6366f1',
    fabricType: '',
    fitType: 'regular',
    stretchLevel: 'none',
    availableSizes: ['S', 'M', 'L'],
    sizeChart: {},
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let val: string | number = value;
    if (e.target.type === 'number') val = Math.max(0, parseFloat(value) || 0);
    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  const handleSizeToggle = (size: string) => {
    const currentSizes = formData.availableSizes || [];
    const newSizes = currentSizes.includes(size) 
      ? currentSizes.filter(s => s !== size)
      : [...currentSizes, size];
    
    // Also clean up sizeChart
    const newChart = { ...formData.sizeChart };
    if (currentSizes.includes(size)) {
      delete newChart[size];
    } else {
      newChart[size] = {
        chest: { min: 0, max: 0 },
        waist: { min: 0, max: 0 },
        hip: { min: 0, max: 0 },
        shoulder: { min: 0, max: 0 },
      };
    }

    setFormData((prev) => ({ ...prev, availableSizes: newSizes, sizeChart: newChart }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: initialData?.id || `p-${Math.random().toString(36).substr(2, 9)}`,
    });
  };

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  return (
    <form onSubmit={handleSubmit} className="space-y-12 animate-fade-in pb-20">
      {/* Basic Information Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
            <Tag className="w-4 h-4 text-indigo-400" />
          </div>
          <h2 className="text-xl font-bold">General Information</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Product Name</label>
            <input 
              required
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Premium Cotton Crewneck"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Describe the product, fit, and material details..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Price ($)</label>
            <input 
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Stock Level</label>
            <input 
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
            />
          </div>
        </div>
      </section>

      {/* Attributes Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <Layers className="w-4 h-4 text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold">Attributes & Mapping</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Category</label>
            <select 
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all appearance-none cursor-pointer"
            >
              <option value="tshirt">T-Shirt</option>
              <option value="shirt">Shirt</option>
              <option value="dress">Dress</option>
              <option value="trouser">Trouser</option>
              <option value="skirt">Skirt</option>
              <option value="blouse">Blouse</option>
              <option value="hoodie">Hoodie</option>
              <option value="jacket">Jacket</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Fit Type</label>
            <select 
              name="fitType"
              value={formData.fitType}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all appearance-none cursor-pointer"
            >
              <option value="slim">Slim</option>
              <option value="regular">Regular</option>
              <option value="oversized">Oversized</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Stretch Level</label>
            <select 
              name="stretchLevel"
              value={formData.stretchLevel}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all appearance-none cursor-pointer"
            >
              <option value="none">None</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Color (Hex)</label>
            <div className="flex gap-3">
              <input 
                type="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                className="w-16 h-[58px] bg-white/5 border border-white/10 rounded-2xl p-2 cursor-pointer"
              />
              <input 
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-mono uppercase focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
              />
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Fabric Type</label>
            <input 
              name="fabricType"
              value={formData.fabricType}
              onChange={handleChange}
              placeholder="e.g. 100% Organic Cotton"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
            />
          </div>
        </div>
      </section>

      {/* Sizing Section */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Ruler className="w-4 h-4 text-purple-400" />
            </div>
            <h2 className="text-xl font-bold">Sizes & Measurements</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => handleSizeToggle(size)}
                className={`w-12 h-10 rounded-xl font-bold text-xs transition-all border ${
                  formData.availableSizes?.includes(size)
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]'
                    : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <SizeChartEditor 
          selectedSizes={formData.availableSizes || []} 
          value={formData.sizeChart || {}} 
          onChange={(newChart) => setFormData(prev => ({ ...prev, sizeChart: newChart }))} 
        />
      </section>

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 p-6 glass-dark border-t border-white/10 flex justify-end gap-4 z-50">
        <button 
          type="button"
          className="px-8 py-3 rounded-2xl font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all"
        >
          Discard
        </button>
        <button 
          type="submit"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-12 py-3 rounded-2xl font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] active:scale-95"
        >
          <Save className="w-5 h-5" />
          Create Product
        </button>
      </div>
    </form>
  );
};

export default AdminProductForm;
