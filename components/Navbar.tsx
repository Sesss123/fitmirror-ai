import Link from 'next/link';
import { ShoppingBag, User, Ruler } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Ruler className="text-white w-5 h-5" />
            </div>
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              FitMirror AI
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-gray-300 hover:text-white transition-colors">Shop</Link>
            <Link href="/fitting-room" className="text-gray-300 hover:text-white transition-colors">3D Fitting Room</Link>
            <Link href="/admin" className="text-gray-300 hover:text-white transition-colors">Admin</Link>
          </div>

          <div className="flex items-center space-x-5">
            <button className="text-gray-300 hover:text-white p-2">
              <ShoppingBag className="w-6 h-6" />
            </button>
            <Link href="/profile" className="text-gray-300 hover:text-white p-2">
              <User className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
