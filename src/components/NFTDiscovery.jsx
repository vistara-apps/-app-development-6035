import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, Grid, List, ExternalLink, Verified } from 'lucide-react';
import NFTCard from './NFTCard';
import LoadingSkeleton from './LoadingSkeleton';
import { mockNFTData } from '../utils/mockData';

const NFTDiscovery = ({ walletAddress, hasSubscription }) => {
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    verified: true,
    collection: '',
    priceMin: '',
    priceMax: ''
  });

  useEffect(() => {
    // Simulate API call to fetch NFTs
    const fetchNFTs = async () => {
      setLoading(true);
      try {
        // In real app, this would call Reservoir API or Base RPC
        setTimeout(() => {
          setNfts(mockNFTData);
          setLoading(false);
        }, 1500);
      } catch (error) {
        console.error('Error fetching NFTs:', error);
        setLoading(false);
      }
    };

    if (walletAddress) {
      fetchNFTs();
    }
  }, [walletAddress]);

  const filteredNFTs = nfts.filter(nft => {
    if (filters.verified && !nft.verified) return false;
    if (filters.collection && !nft.collection.toLowerCase().includes(filters.collection.toLowerCase())) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Discovering Your NFTs</h2>
              <p className="text-gray-400">Scanning Base chain for verified assets...</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">Loading</span>
            </div>
          </div>
        </div>
        
        <LoadingSkeleton variant={viewMode} count={6} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Your Verified NFTs</h2>
            <p className="text-gray-400">{filteredNFTs.length} verified assets found on Base</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-gray-700 text-gray-300'
              }`}
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-primary-500 text-white' : 'bg-gray-700 text-gray-300'
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="verified"
              checked={filters.verified}
              onChange={(e) => setFilters(prev => ({ ...prev, verified: e.target.checked }))}
              className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
            />
            <label htmlFor="verified" className="text-sm text-gray-300 flex items-center gap-1 cursor-pointer">
              <Verified size={14} className="text-blue-400" />
              Verified Only
            </label>
          </div>
          
          <input
            type="text"
            placeholder="Filter by collection..."
            value={filters.collection}
            onChange={(e) => setFilters(prev => ({ ...prev, collection: e.target.value }))}
            className="flex-1 sm:max-w-xs px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
          />
        </div>
      </div>

      {/* NFT Grid/List */}
      <motion.div
        layout
        className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6' : 'space-y-4'}
      >
        {filteredNFTs.map((nft, index) => (
          <motion.div
            key={nft.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <NFTCard nft={nft} variant={viewMode} />
          </motion.div>
        ))}
      </motion.div>

      {filteredNFTs.length === 0 && (
        <div className="card text-center py-12">
          <Filter className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No NFTs Found</h3>
          <p className="text-gray-400">Try adjusting your filters or check back later.</p>
        </div>
      )}

      {!hasSubscription && filteredNFTs.length > 0 && (
        <div className="card bg-gradient-to-r from-primary-500/10 to-accent-500/10 border-primary-500/20">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">Unlock Full Discovery</h3>
            <p className="text-gray-400 mb-4">Subscribe to see all your NFTs and get real-time alerts</p>
            <button className="btn-primary">
              Upgrade Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NFTDiscovery;
