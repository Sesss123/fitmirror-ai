import Link from 'next/link';
import { ArrowRight, Star, Shield, Zap, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-purple-600/10 blur-[100px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">Next Gen Virtual Fitting</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tighter bg-gradient-to-b from-white via-white to-gray-500 bg-clip-text text-transparent">
            YOUR PERFECT FIT <br /> IN 3D REVEALED
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-12 leading-relaxed">
            Revolutionizing online fashion with AI-driven avatar previews. See how clothes look on your body before you buy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="/products" 
              className="px-10 py-5 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)] active:scale-95"
            >
              Start Shopping
            </Link>
            <Link 
              href="/fitting-room" 
              className="px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all backdrop-blur-xl"
            >
              Try Fitting Room
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors group">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="text-indigo-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Precision Morphing</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Our AI adjusts the 3D avatar to your exact measurements, reflecting your unique body shape with high accuracy.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors group">
              <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="text-purple-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Fit Confidence</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Receive a detailed fit score and personalized size recommendations based on garment stretch and your body profile.</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors group">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Star className="text-emerald-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">360° Preview</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Rotate, zoom, and inspect every angle. Understand how the fabric drapes and fits on your shoulders, waist, and hips.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
