import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, Bell, Settings, Shield } from 'lucide-react';

const AppShell = ({ children, variant = 'default' }) => {
  const shellClasses = variant === 'glass' 
    ? 'glass' 
    : 'bg-bg';

  return (
    <div className={`min-h-screen ${shellClasses}`}>
      {/* Header */}
      <header className="border-b border-gray-800/50 bg-surface/90 backdrop-blur-md sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 via-primary-500 to-accent-500 rounded-xl shadow-lg flex items-center justify-center">
                <Shield size={20} className="text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-surface animate-pulse"></div>
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                BaseNFT Scout
              </span>
              <div className="text-xs text-accent-400 font-medium">Base Network</div>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-200 hover:scale-105 px-3 py-2 rounded-lg hover:bg-white/5">
              <Search size={18} />
              <span className="font-medium">Discover</span>
            </button>
            <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-200 hover:scale-105 px-3 py-2 rounded-lg hover:bg-white/5 relative">
              <Bell size={18} />
              <span className="font-medium">Alerts</span>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </button>
            <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-200 hover:scale-105 px-3 py-2 rounded-lg hover:bg-white/5">
              <Settings size={18} />
              <span className="font-medium">Settings</span>
            </button>
          </nav>
          
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-gray-300 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-surface py-8 px-6 mt-20">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 BaseNFT Scout. Built for verified NFT discovery on Base.</p>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;
