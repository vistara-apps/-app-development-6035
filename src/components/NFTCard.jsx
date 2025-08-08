import React from 'react';
import { ExternalLink, Verified, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const NFTCard = ({ nft, variant = 'grid' }) => {
  if (variant === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="card flex items-center gap-4 p-4"
      >
        <img
          src={nft.image}
          alt={nft.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold">{nft.name}</h3>
            {nft.verified && <Verified size={16} className="text-blue-400" />}
          </div>
          <p className="text-sm text-gray-400 mb-1">{nft.collection}</p>
          <p className="text-xs text-gray-500">Token ID: {nft.tokenId}</p>
        </div>
        
        <div className="text-right">
          {nft.price && (
            <div className="flex items-center gap-1 text-green-400 mb-2">
              <DollarSign size={14} />
              <span className="font-medium">{nft.price} ETH</span>
            </div>
          )}
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <ExternalLink size={16} />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card overflow-hidden"
    >
      <div className="relative">
        <img
          src={nft.image}
          alt={nft.name}
          className="w-full h-48 object-cover"
        />
        {nft.verified && (
          <div className="absolute top-3 right-3 bg-blue-500 rounded-full p-1">
            <Verified size={16} className="text-white" />
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-lg mb-1">{nft.name}</h3>
            <p className="text-gray-400 text-sm">{nft.collection}</p>
          </div>
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <ExternalLink size={16} />
          </button>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Token ID: {nft.tokenId}</span>
          {nft.price && (
            <div className="flex items-center gap-1 text-green-400">
              <DollarSign size={14} />
              <span className="font-medium">{nft.price} ETH</span>
            </div>
          )}
        </div>
        
        <div className="mt-3 pt-3 border-t border-gray-700">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Verification Score</span>
            <span className="text-green-400 font-medium">{nft.verificationScore}/100</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NFTCard;