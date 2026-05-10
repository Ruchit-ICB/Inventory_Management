'use client';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="p-8 lg:p-14 min-h-full">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Welcome Section */}
        <div>
          <h1 className="text-4xl font-display font-bold">Good afternoon, Engineer.</h1>
          <p className="text-white/50 mt-1">Here is the current state of the avionics inventory.</p>
        </div>

        {/* High Level Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-indigo-600/10 border border-indigo-500/20 backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/40 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors"></div>
            <p className="text-indigo-200 text-sm font-display uppercase tracking-widest font-semibold mb-2">Total Components</p>
            <p className="text-5xl font-display font-light">1,204</p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-rose-900/40 to-rose-600/10 border border-rose-500/20 backdrop-blur-sm relative overflow-hidden group hover:border-rose-500/40 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-colors"></div>
             <p className="text-rose-200 text-sm font-display uppercase tracking-widest font-semibold mb-2">Low Stock Alerts</p>
             <p className="text-5xl font-display font-light">4</p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-900/40 to-emerald-600/10 border border-emerald-500/20 backdrop-blur-sm relative overflow-hidden group hover:border-emerald-500/40 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors"></div>
             <p className="text-emerald-200 text-sm font-display uppercase tracking-widest font-semibold mb-2">System Health</p>
             <p className="text-5xl font-display font-light tracking-tight">Optimal</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-display font-semibold mb-4">Quick Actions</h2>
          <div className="flex gap-4">
            <Link href="/inventory" className="bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all px-6 py-3 rounded-xl font-medium shadow flex items-center gap-2">
              Browse Full Inventory →
            </Link>
            <button className="bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-500/50 transition-all px-6 py-3 rounded-xl font-medium shadow flex items-center gap-2">
              Log Fast Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
