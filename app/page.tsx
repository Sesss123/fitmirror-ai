import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShoppingBag, Ruler, Target, Monitor } from 'lucide-react';
import ShopNavbar from '@/components/ShopNavbar';
import ProductCard from '@/components/ProductCard';
import { sampleProducts } from '@/lib/sampleProducts';

export default function Home() {
  const featuredProducts = sampleProducts.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <ShopNavbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-30">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Next-Gen Virtual Fitting</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 max-w-4xl leading-[0.9] animate-fade-in" style={{ animationDelay: '0.1s' }}>
            FIT <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 italic">BETTER</span>,<br />SHOP SMARTER.
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Experience the future of fashion with our AI-powered 3D virtual fitting room. Personalize your avatar and see the fit before you buy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Link 
              href="/products" 
              className="px-12 py-5 bg-white text-black font-black rounded-2xl flex items-center gap-3 hover:bg-gray-200 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-95"
            >
              Explore Collection
              <ShoppingBag className="w-5 h-5" />
            </Link>
            <Link 
              href="/avatar-preview" 
              className="px-12 py-5 glass border border-white/10 text-white font-black rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-all active:scale-95"
            >
              Configure Avatar
              <Monitor className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black tracking-tight mb-2 uppercase italic">Featured <span className="text-indigo-500">Drops</span></h2>
            <p className="text-gray-500 font-medium">Curated selection of our latest garment tech.</p>
          </div>
          <Link href="/products" className="text-indigo-400 font-bold flex items-center gap-2 hover:text-indigo-300 transition-all group">
            See All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="w-16 h-16 rounded-[2rem] bg-indigo-500/20 flex items-center justify-center">
              <Ruler className="w-8 h-8 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Measure</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Enter your exact measurements to create a 3D digital twin of your body.</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-6">
            <div className="w-16 h-16 rounded-[2rem] bg-purple-500/20 flex items-center justify-center">
              <Target className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Analyze</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Our AI engine compares your data with product specs for the perfect size.</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-6">
            <div className="w-16 h-16 rounded-[2rem] bg-emerald-500/20 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Preview</h3>
              <p className="text-gray-500 text-sm leading-relaxed">See how each garment fits your avatar in full 3D rotation before buying.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">FitMirror</span>
            </div>
            <p className="text-gray-500 max-w-xs leading-relaxed">
              Redefining the online shopping experience through interactive 3D technology and AI fit analysis.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-xs text-gray-400">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link href="/products" className="hover:text-white">All Products</Link></li>
              <li><Link href="/products?category=tshirt" className="hover:text-white">T-Shirts</Link></li>
              <li><Link href="/products?category=dress" className="hover:text-white">Dresses</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-xs text-gray-400">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-white">About Us</Link></li>
              <li><Link href="#" className="hover:text-white">Technology</Link></li>
              <li><Link href="/admin" className="hover:text-white font-bold text-indigo-400">Admin Panel</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-gray-600 font-bold uppercase tracking-[0.2em]">© 2026 FitMirror AI. Future-Ready Fashion.</p>
        </div>
      </footer>
    </div>
  );
}
