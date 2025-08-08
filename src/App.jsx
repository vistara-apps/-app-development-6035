import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { Shield, Bell, Search } from 'lucide-react';
import AppShell from './components/AppShell';
import WalletConnectSection from './components/WalletConnectSection';
import NFTDiscovery from './components/NFTDiscovery';
import AlertsPanel from './components/AlertsPanel';
import SubscriptionModal from './components/SubscriptionModal';
import ErrorBoundary from './components/ErrorBoundary';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const { isConnected, address } = useAccount();
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [userSubscription, setUserSubscription] = useState(null);
  const { createSession } = usePaymentContext();

  const handleSubscribe = async (tier) => {
    try {
      await createSession();
      setUserSubscription({ tier, active: true });
      setShowSubscriptionModal(false);
    } catch (error) {
      console.error('Subscription error:', error);
    }
  };

  return (
    <ErrorBoundary>
      <AppShell>
        <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-accent-500/5"></div>
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
          
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></div>
                Live on Base Network
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-white via-primary-200 to-accent-300 bg-clip-text text-transparent">
                  Discover Verified
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                  NFTs on Base
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed">
                Connect your wallet, discover verified NFTs, and get instant alerts
              </p>
              <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
                No noise, just verified value. Built for collectors, traders, and projects.
              </p>
            </div>
            
            {!isConnected ? (
              <div className="space-y-8">
                <WalletConnectSection />
                
                {/* Feature Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
                  <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
                    <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <Shield size={24} className="text-primary-400" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Verified Discovery</h3>
                    <p className="text-gray-400 text-sm">Instantly identify verified NFTs with our provenance scoring system</p>
                  </div>
                  
                  <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
                    <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <Bell size={24} className="text-accent-400" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Smart Alerts</h3>
                    <p className="text-gray-400 text-sm">Get notified about price changes, transfers, and new listings</p>
                  </div>
                  
                  <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
                    <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <Search size={24} className="text-green-400" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Base Native</h3>
                    <p className="text-gray-400 text-sm">Optimized for Base network with fast, reliable data access</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="inline-flex items-center gap-4 px-6 py-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 font-medium">Wallet Connected</span>
                  </div>
                  <div className="h-4 w-px bg-green-500/30"></div>
                  <span className="text-white font-mono text-sm">
                    {address?.slice(0, 8)}...{address?.slice(-6)}
                  </span>
                </div>
                
                {!userSubscription && (
                  <div className="space-y-4">
                    <button
                      onClick={() => setShowSubscriptionModal(true)}
                      className="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
                    >
                      Start Free Trial
                      <span className="ml-2 text-sm opacity-80">14 days free</span>
                    </button>
                    <p className="text-sm text-gray-400">No credit card required</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Main Content */}
        {isConnected && (
          <section className="py-12 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* NFT Discovery */}
              <div className="lg:col-span-2">
                <NFTDiscovery 
                  walletAddress={address} 
                  hasSubscription={!!userSubscription}
                />
              </div>
              
              {/* Alerts Panel */}
              <div>
                <AlertsPanel 
                  walletAddress={address}
                  hasSubscription={!!userSubscription}
                />
              </div>
            </div>
          </section>
        )}

        {/* Subscription Modal */}
        {showSubscriptionModal && (
          <SubscriptionModal
            onClose={() => setShowSubscriptionModal(false)}
            onSubscribe={handleSubscribe}
          />
        )}
        </div>
      </AppShell>
    </ErrorBoundary>
  );
}

export default App;
