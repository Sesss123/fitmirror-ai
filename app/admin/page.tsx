import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Ruler, Layout, Database, ArrowRight, Settings, PlusCircle, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const stats = [
    { name: 'Total Products', value: '6', icon: ShoppingBag, color: 'text-indigo-400' },
    { name: 'Size Charts', value: '12', icon: Ruler, color: 'text-emerald-400' },
    { name: 'Templates', value: '8', icon: Layout, color: 'text-purple-400' },
    { name: 'Active Sessions', value: '24', icon: Activity, color: 'text-amber-400' },
  ];

  const actions = [
    { 
      title: 'Products', 
      desc: 'Manage your garment catalog and variants.', 
      href: '/admin/products', 
      icon: ShoppingBag,
      btnText: 'View Inventory'
    },
    { 
      title: 'Size Charts', 
      desc: 'Define measurement ranges for different fits.', 
      href: '/admin/products', 
      icon: Ruler,
      btnText: 'Edit Charts'
    },
    { 
      title: 'Garment Templates', 
      desc: 'Link categories to 3D model placeholders.', 
      href: '/admin/products', 
      icon: Layout,
      btnText: 'Mapping Settings'
    },
    { 
      title: 'System Settings', 
      desc: 'Global configuration for FitMirror AI.', 
      href: '/admin', 
      icon: Settings,
      btnText: 'Configure'
    },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Admin Dashboard</h1>
            <p className="text-gray-400">Control center for FitMirror AI systems.</p>
          </div>
          <Link 
            href="/admin/products/new"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-2xl font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] active:scale-95"
          >
            <PlusCircle className="w-5 h-5" />
            New Product
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {stats.map((stat, i) => (
            <div key={i} className="p-6 glass-card rounded-[2rem] border border-white/10 group hover:border-white/20 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <span className="text-3xl font-black">{stat.value}</span>
              </div>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{stat.name}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {actions.map((action, i) => (
            <div key={i} className="p-8 glass-card rounded-[2.5rem] border border-white/10 flex flex-col items-start gap-4 hover:bg-white/[0.02] transition-all">
              <div className="w-14 h-14 rounded-[1.5rem] bg-white/5 flex items-center justify-center">
                <action.icon className="w-7 h-7 text-gray-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{action.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {action.desc}
                </p>
                <Link 
                  href={action.href}
                  className="flex items-center gap-2 text-indigo-400 font-bold hover:text-indigo-300 transition-all group"
                >
                  {action.btnText}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* System Logs Placeholder */}
        <div className="p-8 glass-card rounded-[2.5rem] border border-white/10 border-dashed animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-4 text-gray-500">
            <Database className="w-6 h-6" />
            <div>
              <p className="font-bold">Database Connectivity</p>
              <p className="text-xs">Mock data currently active. Real-time logging coming in Phase 6.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
