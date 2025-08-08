import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, Bell, Settings } from 'lucide-react';

const AppShell = ({ children, variant = 'default' }) => {
  const shellClasses = variant === 'glass' 
    ? 'glass' 
    : 'bg-bg';

  return (
    <div className={`min-h-screen ${shellClasses}`}>
      {/* Header */}
      <header className="border-b border-gray-800 bg-surface/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg"></div>
            <span className="text-xl font-bold">BaseNFT Scout</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Search size={18} />
              Discover
            </button>
            <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Bell size={18} />
              Alerts
            </button>
            <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Settings size={18} />
              Settings
            </button>
          </nav>
          
          <ConnectButton />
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