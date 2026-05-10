'use client';

import { useState } from 'react';
import { User, Settings, Package, Heart, Ruler, LogOut } from 'lucide-react';
import BodyMeasurementForm from '@/components/BodyMeasurementForm';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="min-h-screen bg-[#050505] pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full md:w-64 space-y-2">
            <div className="p-6 mb-8 rounded-3xl bg-white/5 border border-white/10 text-center">
              <div className="w-20 h-20 bg-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-black">JD</div>
              <h2 className="text-xl font-bold text-white">John Doe</h2>
              <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Premium Member</p>
            </div>

            {[
              { id: 'profile', label: 'My Profile', icon: User },
              { id: 'measurements', label: 'Fit Profile', icon: Ruler },
              { id: 'orders', label: 'Order History', icon: Package },
              { id: 'wishlist', label: 'Wishlist', icon: Heart },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${
                  activeTab === tab.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-bold text-sm">{tab.label}</span>
              </button>
            ))}

            <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-rose-400 hover:bg-rose-500/10 transition-all mt-8">
              <LogOut className="w-5 h-5" />
              <span className="font-bold text-sm">Sign Out</span>
            </button>
          </aside>

          {/* Content */}
          <main className="flex-grow">
            {activeTab === 'measurements' ? (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h2 className="text-3xl font-black text-white uppercase tracking-tight">Your Fit Profile</h2>
                  <p className="text-gray-500 mt-2">Manage your measurements to get accurate size recommendations across the shop.</p>
                </div>
                <div className="max-w-xl">
                  <BodyMeasurementForm 
                    onSubmit={(p) => console.log('Updated Profile:', p)} 
                    onReset={() => console.log('Reset Profile')}
                  />
                  <div className="mt-8 flex justify-end">
                    <button className="px-10 py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-500 transition-all">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-[400px] flex flex-col items-center justify-center text-center p-12 rounded-3xl border border-dashed border-white/10 animate-fade-in">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <Settings className="w-8 h-8 text-gray-600" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Section under development</h3>
                <p className="text-gray-500 max-w-xs">We are currently building this part of the experience. Check back soon!</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
