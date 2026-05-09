'use client';

import { useState } from 'react';
import { Product, SizeChart, StretchLevel, FitType } from '@/lib/types';
import SizeChartEditor from './SizeChartEditor';
import { Save, X, Upload, Info } from 'lucide-react';

interface Props {
  initialData?: Product;
  onSubmit: (data: Partial<Product>) => void;
  onCancel: () => void;
}

export default function AdminProductForm({ initialData, onSubmit, onCancel }: Props) {
  const [formData, setFormData] = useState<Partial<Product>>(initialData || {
    name: '',
    description: '',
    price: 0,
    category: 'T-Shirt',
    images: [],
    color: '#FFFFFF',
    availableSizes: ['S', 'M', 'L', 'XL'],
    fabricType: '',
    stretchLevel: 'medium',
    fitType: 'regular',
    garmentTemplate: 'tshirt-regular.glb',
    stock: 0,
    sizeChart: {
      S: { chestMin: 84, chestMax: 90, waistMin: 68, waistMax: 74, hipMin: 88, hipMax: 94, shoulderMin: 36, shoulderMax: 39, length: 65 },
      M: { chestMin: 90, chestMax: 96, waistMin: 74, waistMax: 80, hipMin: 94, hipMax: 100, shoulderMin: 39, shoulderMax: 42, length: 68 },
      L: { chestMin: 96, chestMax: 102, waistMin: 80, waistMax: 86, hipMin: 100, hipMax: 106, shoulderMin: 42, shoulderMax: 45, length: 71 },
      XL: { chestMin: 102, chestMax: 108, waistMin: 86, waistMax: 92, hipMin: 106, hipMax: 112, shoulderMin: 45, shoulderMax: 48, length: 74 },
    }
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ 
      ...formData, 
      [name]: (name === 'price' || name === 'stock') ? Number(value) : value 
    });
  };

  const handleSizeChartChange = (newChart: SizeChart) => {
    setFormData({ ...formData, sizeChart: newChart });
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden glass-card max-w-5xl mx-auto">
      <div className="px-8 py-6 border-b border-white/10 flex items-center justify-between bg-white/5">
        <h2 className="text-xl font-bold text-white">{initialData ? 'Edit Product' : 'Add New Product'}</h2>
        <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-full transition-all text-gray-400">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-8 space-y-10">
        {/* Basic Info */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Product Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Essential Oversized Tee"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Description</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Price ($)</label>
                <input 
                  type="number" 
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Stock</label>
                <input 
                  type="number" 
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-all appearance-none"
              >
                <option value="T-Shirt">T-Shirt</option>
                <option value="Shirt">Shirt</option>
                <option value="Hoodie">Hoodie</option>
                <option value="Dress">Dress</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Product Images</label>
              <div className="aspect-video rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-3 hover:bg-white/5 transition-all cursor-pointer group">
                <Upload className="w-8 h-8 text-gray-500 group-hover:text-indigo-400 transition-colors" />
                <p className="text-xs text-gray-500 font-medium">Click to upload or drag & drop</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Stretch Level</label>
                <select 
                  name="stretchLevel"
                  value={formData.stretchLevel}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-all appearance-none"
                >
                  <option value="none">None</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Fit Type</label>
                <select 
                  name="fitType"
                  value={formData.fitType}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 transition-all appearance-none"
                >
                  <option value="slim">Slim</option>
                  <option value="regular">Regular</option>
                  <option value="oversized">Oversized</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Size Chart Editor */}
        <section className="space-y-6 pt-10 border-t border-white/10">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold text-white">Size Chart Data</h3>
            <div className="p-1 rounded-full bg-indigo-500/10 text-indigo-400">
              <Info className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xs text-gray-500 max-w-2xl leading-relaxed">
            Specify the measurement ranges (in cm) for each size. Our Fit Engine uses these values to calculate the perfect size for customers.
          </p>
          <SizeChartEditor 
            chart={formData.sizeChart || {}} 
            onChange={handleSizeChartChange} 
          />
        </section>

        <div className="flex items-center justify-end gap-4 pt-10">
          <button 
            onClick={onCancel}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl transition-all"
          >
            Discard Changes
          </button>
          <button 
            onClick={() => onSubmit(formData)}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            Save Product
          </button>
        </div>
      </div>
    </div>
  );
}
