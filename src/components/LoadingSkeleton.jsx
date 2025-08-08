import React from 'react';
import { motion } from 'framer-motion';

const LoadingSkeleton = ({ variant = 'grid', count = 6 }) => {
  if (variant === 'list') {
    return (
      <div className="space-y-4">
        {[...Array(count)].map((_, i) => (
          <div key={i} className="card flex items-center gap-4 p-4 animate-pulse">
            <div className="w-16 h-16 bg-gray-700 rounded-xl"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-700 rounded w-3/4"></div>
              <div className="h-3 bg-gray-700 rounded w-1/2"></div>
              <div className="h-3 bg-gray-700 rounded w-1/4"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-700 rounded w-16"></div>
              <div className="flex gap-1">
                <div className="w-6 h-6 bg-gray-700 rounded"></div>
                <div className="w-6 h-6 bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="card overflow-hidden animate-pulse"
        >
          <div className="w-full h-56 bg-gray-700"></div>
          <div className="p-5 space-y-4">
            <div className="space-y-2">
              <div className="h-5 bg-gray-700 rounded w-3/4"></div>
              <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            </div>
            <div className="flex justify-between">
              <div className="h-3 bg-gray-700 rounded w-1/4"></div>
              <div className="h-3 bg-gray-700 rounded w-1/4"></div>
            </div>
            <div className="pt-4 border-t border-gray-700/50 space-y-2">
              <div className="flex justify-between">
                <div className="h-3 bg-gray-700 rounded w-1/3"></div>
                <div className="h-3 bg-gray-700 rounded w-1/4"></div>
              </div>
              <div className="w-full h-2 bg-gray-700 rounded-full"></div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
