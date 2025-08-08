import React, { useState } from 'react';
import { ExternalLink, Verified, DollarSign, Eye, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const NFTCard = ({ nft, variant = 'grid' }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (variant === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.01, x: 4 }}
        className="card flex items-center gap-4 p-4 hover:border-primary-500/30 transition-all duration-200 group"
      >
        <div className="relative">
          <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-800">
            {!imageError ? (
              <img
                src={nft.image}
                alt={nft.name}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                <Eye size={20} />
              </div>
            )}
            {!imageLoaded && !imageError && (
              <div className="absolute inset-0 bg-gray-700 animate-pulse rounded-xl"></div>
            )}
          </div>
          {nft.verified && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-surface">
              <Verified size={10} className="text-white" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold truncate group-hover:text-primary-300 transition-colors">
              {nft.name}
            </h3>
          </div>
          <p className="text-sm text-gray-400 mb-1 truncate">{nft.collection}</p>
          <p className="text-xs text-gray-500">Token #{nft.tokenId}</p>
        </div>
        
        <div className="text-right flex flex-col items-end gap-2">
          {nft.price && (
            <div className="flex items-center gap-1 text-green-400">
              <DollarSign size={14} />
              <span className="font-medium text-sm">{nft.price} ETH</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <button className="p-1.5 text-gray-400 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10">
              <Heart size={14} />
            </button>
            <button className="p-1.5 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/10">
              <ExternalLink size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="card overflow-hidden hover:border-primary-500/30 transition-all duration-300 group hover:shadow-xl hover:shadow-primary-500/10"
    >
      <div className="relative overflow-hidden">
        <div className="w-full h-56 bg-gray-800 relative">
          {!imageError ? (
            <img
              src={nft.image}
              alt={nft.name}
              className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              <Eye size={32} />
            </div>
          )}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gray-700 animate-pulse"></div>
          )}
        </div>
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
            <Eye size={20} />
          </button>
          <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-red-500/80 transition-colors">
            <Heart size={20} />
          </button>
          <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
            <ExternalLink size={20} />
          </button>
        </div>
        
        {/* Verification Badge */}
        {nft.verified && (
          <div className="absolute top-4 right-4 bg-blue-500 rounded-full p-2 shadow-lg border-2 border-white/20">
            <Verified size={16} className="text-white" />
          </div>
        )}
        
        {/* Price Badge */}
        {nft.price && (
          <div className="absolute top-4 left-4 bg-green-500/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-lg">
            <div className="flex items-center gap-1 text-white">
              <DollarSign size={14} />
              <span className="font-semibold text-sm">{nft.price} ETH</span>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="mb-3">
          <h3 className="font-bold text-lg mb-1 group-hover:text-primary-300 transition-colors line-clamp-1">
            {nft.name}
          </h3>
          <p className="text-gray-400 text-sm truncate">{nft.collection}</p>
        </div>
        
        <div className="flex items-center justify-between text-sm mb-4">
          <span className="text-gray-500">Token #{nft.tokenId}</span>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Base Network</span>
          </div>
        </div>
        
        {/* Verification Score */}
        <div className="pt-4 border-t border-gray-700/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 font-medium">Verification Score</span>
            <span className="text-green-400 font-bold text-sm">{nft.verificationScore}/100</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${nft.verificationScore}%` }}
            ></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NFTCard;
