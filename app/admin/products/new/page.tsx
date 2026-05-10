'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, PlusCircle, Database, CheckCircle2 } from 'lucide-react';
import AdminProductForm from '@/components/AdminProductForm';
import { ProductPreview } from '@/lib/types';

export default function NewProductPage() {
  const [submittedData, setSubmittedData] = useState<Partial<ProductPreview> | null>(null);

  const handleFormSubmit = (data: Partial<ProductPreview>) => {
    console.log('Product Data Prepared:', data);
    setSubmittedData(data);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 pb-32">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <Link 
            href="/admin/products" 
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-bold group w-fit"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Products
          </Link>
          <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
            <PlusCircle className="w-8 h-8 text-indigo-400" />
            Create Product
          </h1>
        </div>

        {submittedData ? (
          <div className="space-y-8 animate-fade-in">
            <div className="p-8 rounded-[2.5rem] bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-6">
              <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Product Prepared Successfully</h2>
                <p className="text-emerald-300/80">Local state generated. Ready for database integration in Phase 6.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-sm font-black uppercase tracking-widest text-gray-500">Data Preview (JSON)</h3>
                <button 
                  onClick={() => setSubmittedData(null)}
                  className="text-xs font-bold text-indigo-400 hover:text-indigo-300"
                >
                  Edit Form
                </button>
              </div>
              <pre className="p-8 glass-card rounded-[2rem] border border-white/10 overflow-x-auto text-indigo-300 text-xs leading-relaxed font-mono custom-scrollbar">
                {JSON.stringify(submittedData, null, 2)}
              </pre>
            </div>

            <div className="flex gap-4">
              <Link 
                href="/admin/products"
                className="flex-grow py-4 bg-white/5 border border-white/10 rounded-2xl text-center font-bold hover:bg-white/10 transition-all"
              >
                Return to List
              </Link>
              <button 
                onClick={() => setSubmittedData(null)}
                className="flex-grow py-4 bg-indigo-600 rounded-2xl font-bold hover:bg-indigo-500 transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)]"
              >
                Create Another
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="mb-8 p-6 glass-card rounded-2xl border border-white/5 border-dashed flex items-center gap-4 text-gray-500">
              <Database className="w-5 h-5" />
              <p className="text-xs">
                You are currently in <span className="text-indigo-400 font-bold">Mock Mode</span>. Data is stored in local component state for previewing.
              </p>
            </div>
            
            <AdminProductForm onSubmit={handleFormSubmit} />
          </div>
        )}
      </div>
    </div>
  );
}
