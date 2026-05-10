'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Search, Sparkles, Menu } from 'lucide-react';

const ShopNavbar: React.FC = () => {
  const [cartCount] = useState(0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-dark rounded-[2rem] px-8 py-3 border border-white/5 shadow-2xl">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.4)] group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white uppercase">FitMirror</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-sm font-bold text-gray-400 hover:text-white transition-colors">Shop</Link>
          <Link href="/products?category=tshirt" className="text-sm font-bold text-gray-400 hover:text-white transition-colors">T-Shirts</Link>
          <Link href="/products?category=dress" className="text-sm font-bold text-gray-400 hover:text-white transition-colors">Dresses</Link>
          <Link href="/admin" className="text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Admin</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-400 hover:text-white transition-colors hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
          
          <button className="relative p-2 text-gray-400 hover:text-white transition-colors group">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-indigo-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <Link href="/avatar-preview" className="p-2 text-gray-400 hover:text-white transition-colors">
            <User className="w-5 h-5" />
          </Link>

          <button className="p-2 md:hidden text-gray-400">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default ShopNavbar;
