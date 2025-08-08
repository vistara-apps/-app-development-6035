import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle } from 'lucide-react';

const AlertToast = ({ variant = 'inline', onClose, message, type = 'info' }) => {
  if (variant === 'modal') {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-surface border border-gray-700 rounded-lg p-6 max-w-md mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="text-primary-400 mt-1" size={20} />
              <div className="flex-1">
                <p className="text-white">{message}</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="flex gap-3 mt-4">
              <button onClick={onClose} className="btn-primary flex-1">
                Subscribe Now
              </button>
              <button onClick={onClose} className="btn-secondary">
                Later
              </button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`p-4 rounded-lg border flex items-center gap-3 ${
        type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
        type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
        'bg-blue-500/10 border-blue-500/20 text-blue-400'
      }`}
    >
      <AlertCircle size={20} />
      <span className="flex-1">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </motion.div>
  );
};

export default AlertToast;