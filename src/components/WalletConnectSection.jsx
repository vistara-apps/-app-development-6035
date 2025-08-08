import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Wallet, Shield, Zap } from 'lucide-react';

const WalletConnectSection = ({ variant = 'expanded' }) => {
  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-4">
        <ConnectButton />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="text-center p-6 card">
          <Wallet className="w-12 h-12 text-primary-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Connect Securely</h3>
          <p className="text-gray-400">Safe MetaMask integration with minimal permissions</p>
        </div>
        
        <div className="text-center p-6 card">
          <Shield className="w-12 h-12 text-accent-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Verified NFTs Only</h3>
          <p className="text-gray-400">Filter and discover authentic, verified collections</p>
        </div>
        
        <div className="text-center p-6 card">
          <Zap className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Instant Alerts</h3>
          <p className="text-gray-400">Real-time notifications for market movements</p>
        </div>
      </div>

      {/* Connect Button */}
      <div className="flex justify-center">
        <ConnectButton />
      </div>
    </div>
  );
};

export default WalletConnectSection;