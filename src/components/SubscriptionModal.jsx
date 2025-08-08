import React from 'react';
import { motion } from 'framer-motion';
import { X, Check, Zap, Crown, Star } from 'lucide-react';

const SubscriptionModal = ({ onClose, onSubscribe }) => {
  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$9',
      icon: Zap,
      features: [
        'Up to 3 wallets',
        '100 API calls/month',
        'Basic alerts',
        'Email notifications'
      ],
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$29',
      icon: Crown,
      features: [
        'Unlimited wallets',
        '1,000 API calls/month',
        'Advanced alerts',
        'Real-time notifications',
        'Priority support'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$99',
      icon: Star,
      features: [
        'Everything in Pro',
        'Unlimited API calls',
        'Custom integrations',
        'Dedicated support',
        'White-label options'
      ],
      popular: false
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-surface border border-gray-700 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Choose Your Plan</h2>
              <p className="text-gray-400 mt-1">Start with a 14-day free trial</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.id}
                  className={`relative p-6 rounded-lg border transition-all ${
                    plan.popular
                      ? 'border-primary-500 bg-primary-500/5'
                      : 'border-gray-700 bg-gray-800/50'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <Icon className={`w-12 h-12 mx-auto mb-4 ${
                      plan.popular ? 'text-primary-400' : 'text-gray-400'
                    }`} />
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <div className="text-3xl font-bold mb-1">
                      {plan.price}
                      <span className="text-sm text-gray-400 font-normal">/month</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <Check size={16} className="text-green-400 flex-shrink-0" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onSubscribe(plan.id)}
                    className={`w-full py-3 rounded-lg font-medium transition-colors ${
                      plan.popular
                        ? 'bg-primary-500 hover:bg-primary-600 text-white'
                        : 'bg-gray-700 hover:bg-gray-600 text-white'
                    }`}
                  >
                    Start Free Trial
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-sm text-gray-400">
            <p>All plans include a 14-day free trial. Cancel anytime.</p>
            <p className="mt-2">Payments processed securely on Base chain.</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SubscriptionModal;