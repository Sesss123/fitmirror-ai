'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronLeft, PlusCircle, Filter, Search, ShoppingBag } from 'lucide-react';
import AdminProductList from '@/components/AdminProductList';
import { sampleProducts } from '@/lib/sampleProducts';

export default function AdminProductsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <Link 
              href="/admin" 
              className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-bold group"
            >
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Dashboard
            </Link>
            <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
              <ShoppingBag className="w-8 h-8 text-indigo-400" />
              Product Management
            </h1>
          </div>
          
          <Link 
            href="/admin/products/new"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-[1.5rem] font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] active:scale-95"
          >
            <PlusCircle className="w-5 h-5" />
            Add New Product
          </Link>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 p-4 glass-card rounded-2xl border border-white/10 animate-fade-in">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full bg-white/5 border border-white/5 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-bold">Filters</span>
            </button>
            <button className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all font-bold text-sm">
              Sort
            </button>
          </div>
        </div>

        {/* Product List Container */}
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <AdminProductList products={sampleProducts} />
        </div>

        {/* Pagination Placeholder */}
        <div className="flex items-center justify-between p-6 glass-card rounded-[1.5rem] border border-white/5 animate-fade-in text-gray-500" style={{ animationDelay: '0.2s' }}>
          <span className="text-xs font-bold uppercase tracking-widest">Showing {sampleProducts.length} results</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-xs font-bold disabled:opacity-30" disabled>Previous</button>
            <button className="px-4 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-xs font-bold text-indigo-400">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
