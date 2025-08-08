import React, { useState } from 'react';
import { Bell, Plus, Settings, Trash2 } from 'lucide-react';
import AlertToast from './AlertToast';

const AlertsPanel = ({ walletAddress, hasSubscription }) => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'price',
      condition: 'Price increase > 10%',
      collection: 'Bored Ape Yacht Club',
      active: true,
      triggered: false
    },
    {
      id: 2,
      type: 'transfer',
      condition: 'New NFT acquired',
      collection: 'All Collections',
      active: true,
      triggered: true
    }
  ]);
  
  const [showToast, setShowToast] = useState(false);
  const [newAlert, setNewAlert] = useState({
    collection: '',
    condition: 'price',
    threshold: ''
  });

  const addAlert = () => {
    if (!hasSubscription) {
      setShowToast(true);
      return;
    }

    const alert = {
      id: Date.now(),
      type: newAlert.condition,
      condition: `${newAlert.condition} ${newAlert.threshold}`,
      collection: newAlert.collection || 'All Collections',
      active: true,
      triggered: false
    };
    
    setAlerts(prev => [...prev, alert]);
    setNewAlert({ collection: '', condition: 'price', threshold: '' });
  };

  const toggleAlert = (id) => {
    setAlerts(prev => prev.map(alert =>
      alert.id === id ? { ...alert, active: !alert.active } : alert
    ));
  };

  const deleteAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Active Alerts */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="text-accent-400" size={24} />
          <h2 className="text-xl font-bold">Active Alerts</h2>
          <span className="px-2 py-1 bg-accent-500/20 text-accent-400 text-xs rounded-full">
            {alerts.filter(a => a.active).length}
          </span>
        </div>

        <div className="space-y-3">
          {alerts.map(alert => (
            <div
              key={alert.id}
              className={`p-4 border rounded-lg transition-colors ${
                alert.active ? 'border-gray-600 bg-gray-800/50' : 'border-gray-700 bg-gray-800/20'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">{alert.collection}</span>
                    {alert.triggered && (
                      <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    )}
                  </div>
                  <p className="text-sm text-gray-400">{alert.condition}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleAlert(alert.id)}
                    className={`w-8 h-4 rounded-full transition-colors relative ${
                      alert.active ? 'bg-green-500' : 'bg-gray-600'
                    }`}
                  >
                    <div
                      className={`w-3 h-3 bg-white rounded-full absolute top-0.5 transition-transform ${
                        alert.active ? 'translate-x-4' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                  <button
                    onClick={() => deleteAlert(alert.id)}
                    className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add New Alert */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Plus size={20} />
          New Alert
        </h3>
        
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Collection name (optional)"
            value={newAlert.collection}
            onChange={(e) => setNewAlert(prev => ({ ...prev, collection: e.target.value }))}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm"
          />
          
          <select
            value={newAlert.condition}
            onChange={(e) => setNewAlert(prev => ({ ...prev, condition: e.target.value }))}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm"
          >
            <option value="price">Price Change</option>
            <option value="transfer">Transfer Activity</option>
            <option value="listing">New Listing</option>
            <option value="sale">Sale Activity</option>
          </select>
          
          <input
            type="text"
            placeholder="Threshold (e.g., > 10%)"
            value={newAlert.threshold}
            onChange={(e) => setNewAlert(prev => ({ ...prev, threshold: e.target.value }))}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-sm"
          />
          
          <button
            onClick={addAlert}
            className={`w-full py-2 rounded text-sm font-medium transition-colors ${
              hasSubscription
                ? 'bg-primary-500 hover:bg-primary-600 text-white'
                : 'bg-gray-600 text-gray-300 cursor-not-allowed'
            }`}
            disabled={!hasSubscription}
          >
            {hasSubscription ? 'Add Alert' : 'Subscription Required'}
          </button>
        </div>
      </div>

      {/* Alert Settings */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Settings size={20} />
          Alert Settings
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Email Notifications</span>
            <div className="w-8 h-4 bg-green-500 rounded-full relative">
              <div className="w-3 h-3 bg-white rounded-full absolute top-0.5 translate-x-4" />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Browser Notifications</span>
            <div className="w-8 h-4 bg-green-500 rounded-full relative">
              <div className="w-3 h-3 bg-white rounded-full absolute top-0.5 translate-x-4" />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm">Telegram Alerts</span>
            <div className="w-8 h-4 bg-gray-600 rounded-full relative">
              <div className="w-3 h-3 bg-white rounded-full absolute top-0.5 translate-x-0.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Alert Toast */}
      {showToast && (
        <AlertToast
          variant="modal"
          onClose={() => setShowToast(false)}
          message="Subscribe to create custom alerts"
        />
      )}
    </div>
  );
};

export default AlertsPanel;