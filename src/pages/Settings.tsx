import React, { useState } from 'react';
import { Save, Bell, MapPin, Clock, Shield, Database, Radio, Smartphone } from 'lucide-react';

function Settings() {
  const [activeTab, setActiveTab] = useState('alerts');
  const [settings, setSettings] = useState({
    // Alert Settings
    alertRadius: '2.5',
    alertDuration: '300',
    priorityLevels: true,
    autoAlerts: true,
    soundNotifications: true,
    
    // System Settings
    refreshRate: '5',
    dataRetention: '365',
    aiPredictions: true,
    realTimeSync: true,
    
    // Notification Settings
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    
    // Security Settings
    twoFactorAuth: true,
    sessionTimeout: '30',
    auditLogging: true
  });

  const tabs = [
    { id: 'alerts', name: 'Alert System', icon: Bell },
    { id: 'system', name: 'System', icon: Database },
    { id: 'notifications', name: 'Notifications', icon: Smartphone },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'integrations', name: 'Integrations', icon: Radio }
  ];

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = () => {
    console.log('Saving settings:', settings);
    // Show success message
  };

  const renderAlertSettings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Alert System Configuration</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Default Alert Radius (km)
          </label>
          <input
            type="number"
            step="0.1"
            value={settings.alertRadius}
            onChange={(e) => handleSettingChange('alertRadius', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
          />
          <p className="text-xs text-gray-500 mt-1">Distance from emergency vehicle to alert drivers</p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Alert Duration (seconds)
          </label>
          <input
            type="number"
            value={settings.alertDuration}
            onChange={(e) => handleSettingChange('alertDuration', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
          />
          <p className="text-xs text-gray-500 mt-1">How long alerts remain active</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Priority-Based Alerts</h4>
            <p className="text-sm text-gray-600">Different alert styles for different emergency types</p>
          </div>
          <input
            type="checkbox"
            checked={settings.priorityLevels}
            onChange={(e) => handleSettingChange('priorityLevels', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Automatic Alert Generation</h4>
            <p className="text-sm text-gray-600">Automatically generate alerts when vehicles are dispatched</p>
          </div>
          <input
            type="checkbox"
            checked={settings.autoAlerts}
            onChange={(e) => handleSettingChange('autoAlerts', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Sound Notifications</h4>
            <p className="text-sm text-gray-600">Audio alerts for critical emergency situations</p>
          </div>
          <input
            type="checkbox"
            checked={settings.soundNotifications}
            onChange={(e) => handleSettingChange('soundNotifications', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>
      </div>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">System Configuration</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Data Refresh Rate (seconds)
          </label>
          <select
            value={settings.refreshRate}
            onChange={(e) => handleSettingChange('refreshRate', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
          >
            <option value="1">1 second</option>
            <option value="5">5 seconds</option>
            <option value="10">10 seconds</option>
            <option value="30">30 seconds</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Data Retention Period (days)
          </label>
          <select
            value={settings.dataRetention}
            onChange={(e) => handleSettingChange('dataRetention', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
          >
            <option value="30">30 days</option>
            <option value="90">90 days</option>
            <option value="365">1 year</option>
            <option value="1095">3 years</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">AI Predictions</h4>
            <p className="text-sm text-gray-600">Enable machine learning for route optimization and predictions</p>
          </div>
          <input
            type="checkbox"
            checked={settings.aiPredictions}
            onChange={(e) => handleSettingChange('aiPredictions', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Real-Time Synchronization</h4>
            <p className="text-sm text-gray-600">Sync data across all connected devices in real-time</p>
          </div>
          <input
            type="checkbox"
            checked={settings.realTimeSync}
            onChange={(e) => handleSettingChange('realTimeSync', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Notification Preferences</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Email Alerts</h4>
            <p className="text-sm text-gray-600">Receive incident updates via email</p>
          </div>
          <input
            type="checkbox"
            checked={settings.emailAlerts}
            onChange={(e) => handleSettingChange('emailAlerts', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">SMS Alerts</h4>
            <p className="text-sm text-gray-600">Critical notifications sent via SMS</p>
          </div>
          <input
            type="checkbox"
            checked={settings.smsAlerts}
            onChange={(e) => handleSettingChange('smsAlerts', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Push Notifications</h4>
            <p className="text-sm text-gray-600">Browser notifications for real-time updates</p>
          </div>
          <input
            type="checkbox"
            checked={settings.pushNotifications}
            onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Security Configuration</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Session Timeout (minutes)
          </label>
          <select
            value={settings.sessionTimeout}
            onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
          >
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="60">1 hour</option>
            <option value="240">4 hours</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Two-Factor Authentication</h4>
            <p className="text-sm text-gray-600">Require additional verification for login</p>
          </div>
          <input
            type="checkbox"
            checked={settings.twoFactorAuth}
            onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Audit Logging</h4>
            <p className="text-sm text-gray-600">Log all user actions for security monitoring</p>
          </div>
          <input
            type="checkbox"
            checked={settings.auditLogging}
            onChange={(e) => handleSettingChange('auditLogging', e.target.checked)}
            className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
        </div>
      </div>
    </div>
  );

  const renderIntegrations = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">System Integrations</h3>
      
      <div className="space-y-4">
        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-gray-900">Google Maps API</h4>
            <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Connected</span>
          </div>
          <p className="text-sm text-gray-600 mb-2">Real-time mapping and route optimization</p>
          <button className="text-sm text-red-600 hover:text-red-700">Configure</button>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-gray-900">OpenAI GPT-4</h4>
            <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Connected</span>
          </div>
          <p className="text-sm text-gray-600 mb-2">AI-powered predictions and analysis</p>
          <button className="text-sm text-red-600 hover:text-red-700">Configure</button>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-gray-900">Emergency Services Database</h4>
            <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Pending</span>
          </div>
          <p className="text-sm text-gray-600 mb-2">Direct integration with local emergency services</p>
          <button className="text-sm text-red-600 hover:text-red-700">Setup Connection</button>
        </div>

        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-gray-900">IBM Watson API</h4>
            <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">Not Connected</span>
          </div>
          <p className="text-sm text-gray-600 mb-2">Advanced AI predictions for traffic patterns</p>
          <button className="text-sm text-red-600 hover:text-red-700">Connect</button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'alerts': return renderAlertSettings();
      case 'system': return renderSystemSettings();
      case 'notifications': return renderNotificationSettings();
      case 'security': return renderSecuritySettings();
      case 'integrations': return renderIntegrations();
      default: return renderAlertSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
          <p className="text-gray-600">Configure EVAS system preferences and integrations</p>
        </div>
        <button
          onClick={handleSaveSettings}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium flex items-center transition-colors"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors ${
                    activeTab === tab.id
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">System Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="font-medium text-green-900">GPS Tracking</span>
            </div>
            <p className="text-sm text-green-700 mt-1">All systems operational</p>
          </div>
          
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="font-medium text-green-900">Alert System</span>
            </div>
            <p className="text-sm text-green-700 mt-1">Broadcasting normally</p>
          </div>
          
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="font-medium text-green-900">Database</span>
            </div>
            <p className="text-sm text-green-700 mt-1">Connected and synced</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;