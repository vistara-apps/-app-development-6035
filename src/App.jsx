import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import WalletConnectSection from './components/WalletConnectSection';
import NFTDiscovery from './components/NFTDiscovery';
import AlertsPanel from './components/AlertsPanel';
import SubscriptionModal from './components/SubscriptionModal';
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
    <AppShell>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              BaseNFT Scout
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Connect MetaMask, verify NFTs on Base, and get instant alerts—no noise, just verified value.
            </p>
            
            {!isConnected ? (
              <WalletConnectSection />
            ) : (
              <div className="space-y-8">
                <div className="flex items-center justify-center gap-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-400">Connected: {address?.slice(0, 6)}...{address?.slice(-4)}</span>
                </div>
                
                {!userSubscription && (
                  <button
                    onClick={() => setShowSubscriptionModal(true)}
                    className="btn-primary"
                  >
                    Start Free Trial
                  </button>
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
  );
}

export default App;