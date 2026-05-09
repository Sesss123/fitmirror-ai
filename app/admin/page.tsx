import { SAMPLE_PRODUCTS } from '@/lib/sampleData';
import { Plus, Package, Users, ShoppingCart, BarChart3, Settings } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#050505] pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight uppercase">Admin Console</h1>
            <p className="text-gray-500 text-sm mt-1 uppercase tracking-widest font-bold">Platform Overview & Management</p>
          </div>
          <Link 
            href="/admin/products/new"
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 glass-card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Package className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Products</p>
            </div>
            <p className="text-3xl font-black text-white">{SAMPLE_PRODUCTS.length}</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 glass-card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Orders</p>
            </div>
            <p className="text-3xl font-black text-white">1,248</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 glass-card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                <Users className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Customers</p>
            </div>
            <p className="text-3xl font-black text-white">856</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 glass-card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                <BarChart3 className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Return Risk</p>
            </div>
            <p className="text-3xl font-black text-white">4.2%</p>
          </div>
        </div>

        {/* Recent Products Table */}
        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden glass-card">
          <div className="px-8 py-6 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Manage Inventory</h3>
            <Link href="/admin/products" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-widest transition-colors">View All Products</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Product</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Category</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Price</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Stock</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Fit Type</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {SAMPLE_PRODUCTS.map((product) => (
                  <tr key={product.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5 border border-white/10">
                          <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                        </div>
                        <span className="font-bold text-white">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm text-gray-400">{product.category}</td>
                    <td className="px-8 py-5 font-bold text-white">${product.price}</td>
                    <td className="px-8 py-5">
                      <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                        {product.stock} in stock
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-2 py-1 rounded-md bg-white/5 text-gray-300 text-xs font-bold border border-white/10">
                        {product.fitType}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Link href={`/admin/products/${product.id}/edit`} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
                          <Settings className="w-4 h-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
