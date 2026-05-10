'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function InventoryList() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    // Mocking an initial database payload of components
    setItems([
      { id: '1', name: 'STM32F405 Microcontroller', partNumber: 'STM32F405RGT6', stockQuantity: 5, minThreshold: 10, category: 'Computing' },
      { id: '2', name: 'BNO085 IMU Sensor', partNumber: 'BNO-085', stockQuantity: 24, minThreshold: 5, category: 'Sensors' },
      { id: '3', name: 'BMP388 Barometer', partNumber: 'BMP388', stockQuantity: 12, minThreshold: 15, category: 'Sensors' },
      { id: '4', name: 'RFD900x Telemetry Radio', partNumber: 'RFD-900X', stockQuantity: 2, minThreshold: 4, category: 'Comms' },
      { id: '5', name: 'XT60 Connectors (Pairs)', partNumber: 'XT60-M/F', stockQuantity: 140, minThreshold: 50, category: 'Hardware' },
      { id: '6', name: 'Lipo Battery 4S 1500mAh', partNumber: 'BAT-4S-15', stockQuantity: 8, minThreshold: 10, category: 'Power' },
    ]);
  }, []);

  return (
    <div className="p-8 lg:p-14 min-h-full">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold">Inventory</h1>
            <p className="text-white/50 mt-1">Manage rocketry avionics components across all subsystems.</p>
          </div>
           
           {/* Actions Area */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <input type="text" placeholder="Search by P/N..." className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-white/30" />
            </div>
            <button className="bg-indigo-600 hover:bg-indigo-500 transition-colors text-white px-5 py-2.5 rounded-xl font-display font-semibold shadow-[0_0_15px_rgba(79,70,229,0.3)]">
              + New Part
            </button>
          </div>
        </div>

        {/* Data Grid */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] border-b border-white/5 text-white/50 font-display text-xs uppercase tracking-wider">
                <th className="p-5 font-semibold">Component</th>
                <th className="p-5 font-semibold">Category</th>
                <th className="p-5 font-semibold">Stock Level</th>
                <th className="p-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {items.map((item) => {
                const isLow = item.stockQuantity < item.minThreshold;
                return (
                  <tr key={item.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="p-5">
                      <p className="font-display font-medium text-white group-hover:text-indigo-300 transition-colors">{item.name}</p>
                      <p className="text-xs text-white/40 mt-0.5">{item.partNumber}</p>
                    </td>
                    <td className="p-5">
                      <span className="bg-white/5 text-white/70 px-3 py-1 rounded-full text-xs border border-white/10">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <span className={`font-display text-lg font-semibold ${isLow ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {item.stockQuantity}
                        </span>
                        {isLow && <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] uppercase font-bold px-2 py-0.5 rounded">Low Stock</span>}
                      </div>
                    </td>
                    <td className="p-5 text-right">
                      <Link href={`/inventory/${item.id}`}>
                        <button className="bg-white/10 hover:bg-white/20 text-white transition-colors px-4 py-2 rounded-lg text-sm font-medium border border-white/10">
                          View Details
                        </button>
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
