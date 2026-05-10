import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Avionics Inventory | Rocketry Team',
  description: 'Production-ready stock management system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-[var(--color-gray-950)] text-white antialiased flex h-screen overflow-hidden`}>
        {/* Global Sidebar Nav */}
        <nav className="w-64 border-r border-white/5 bg-white/[0.02] flex flex-col h-full backdrop-blur-md">
          <div className="p-6 pb-2">
            <h1 className="font-display font-bold text-2xl tracking-tighter bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">Avionics<br/>Core.</h1>
          </div>
          
          <div className="flex-1 px-4 py-8 space-y-2 font-display text-sm">
            <Link href="/" className="block px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-white/70 hover:text-white">
              Dashboard
            </Link>
            <Link href="/inventory" className="block px-4 py-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
              Inventory List
            </Link>
            <Link href="/transactions" className="block px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-white/70 hover:text-white">
              Transactions
            </Link>
          </div>

          <div className="p-6 border-t border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600"></div>
              <div>
                <p className="text-sm font-medium">Head Engineer</p>
                <p className="text-xs text-white/50">Admin Access</p>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto relative">
          {children}
        </main>
      </body>
    </html>
  );
}
