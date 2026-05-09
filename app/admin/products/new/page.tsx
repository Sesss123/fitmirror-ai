'use client';

import AdminProductForm from '@/components/AdminProductForm';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewProductPage() {
  const router = useRouter();

  const handleSubmit = (data: any) => {
    console.log('New Product Data:', data);
    // In a real app, save to Firebase/DB here
    router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          href="/admin" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-10 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </Link>

        <AdminProductForm 
          onSubmit={handleSubmit}
          onCancel={() => router.push('/admin')}
        />
      </div>
    </div>
  );
}
