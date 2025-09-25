import React, { useState } from 'react';
import { Bell, Send, Settings, Clock, Users, MapPin, Radio, AlertTriangle, CheckCircle } from 'lucide-react';

function Alerts() {
  const [alertType, setAlertType] = useState('emergency');
  const [message, setMessage] = useState('');
  const [selectedArea, setSelectedArea] = useState('all');
  const [priority, setPriority] = useState('high');

  const activeAlerts = [
    {
      id: 'ALT-001',
      type: 'Emergency Vehicle Approaching',
      message: 'AMB-01 responding to medical emergency on Oak Street',
      area: 'Downtown District',
      priority: 'critical',
      sentTime: '2 minutes ago',
      recipients: 847,
      acknowledged: 623,
      status: 'active'
    },
    {
      id: 'ALT-002',
      type: 'Traffic Reroute',
      message: 'Highway 101 blocked due to fire truck response. Use alternate routes.',
      area: 'Highway Corridor',
      priority: 'high',
      sentTime: '5 minutes ago',
      recipients: 1243,
      acknowledged: 1156,
      status: 'active'
    },
    {
      id: 'ALT-003',
      type: 'Emergency Cleared',
      message: 'Medical emergency resolved. Normal traffic flow resumed.',
      area: 'Commercial District',
      priority: 'medium',
      sentTime: '12 minutes ago',
      recipients: 534,
      acknowledged: 498,
      status: 'completed'
    }
  ];

  const alertHistory = [
    { id: 1, type: 'Emergency Vehicle', time: '14:32', recipients: 847, success: 94 },
    { id: 2, type: 'Traffic Alert', time: '14:28', recipients: 1243, success: 97 },
    { id: 3, type: 'Route Change', time: '14:15', recipients: 623, success: 89 },
    { id: 4, type: 'Emergency Cleared', time: '13:45', recipients: 534, success: 92 }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const handleSendAlert = () => {
    // Simulate sending alert
    console.log('Sending alert:', { alertType, message, selectedArea, priority });
    setMessage('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Real-Time Alert System</h1>
          <p className="text-gray-600">Broadcast emergency alerts to drivers in targeted areas</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium flex items-center transition-colors">
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </button>
        </div>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Alerts</p>
              <p className="text-2xl font-bold text-red-600 mt-1">2</p>
              <p className="text-xs text-gray-500 mt-1">Currently broadcasting</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <Radio className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Recipients</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">2,090</p>
              <p className="text-xs text-blue-600 mt-1">Drivers reached today</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Response Rate</p>
              <p className="text-2xl font-bold text-green-600 mt-1">94%</p>
              <p className="text-xs text-green-600 mt-1">Average acknowledgment</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">1.8s</p>
              <p className="text-xs text-orange-600 mt-1">Driver acknowledgment</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Send New Alert */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Broadcast Emergency Alert</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alert Type</label>
            <select
              value={alertType}
              onChange={(e) => setAlertType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            >
              <option value="emergency">Emergency Vehicle Approaching</option>
              <option value="traffic">Traffic Reroute</option>
              <option value="cleared">Emergency Cleared</option>
              <option value="weather">Weather Alert</option>
              <option value="accident">Accident Alert</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Target Area</label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            >
              <option value="all">All Areas</option>
              <option value="downtown">Downtown District</option>
              <option value="highway">Highway Corridor</option>
              <option value="residential">Residential Areas</option>
              <option value="commercial">Commercial District</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority Level</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            >
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Alert Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            rows={3}
            placeholder="Enter your emergency alert message..."
          />
        </div>

        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-500">
            Estimated recipients: <span className="font-medium">1,247 drivers</span>
          </div>
          <div className="flex space-x-3">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
              Test Alert
            </button>
            <button
              onClick={handleSendAlert}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium flex items-center transition-colors"
            >
              <Send className="h-4 w-4 mr-2" />
              Broadcast Alert
            </button>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Currently Active Alerts</h2>
        <div className="space-y-4">
          {activeAlerts.filter(alert => alert.status === 'active').map((alert) => (
            <div key={alert.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <span className="font-medium text-gray-900">{alert.type}</span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(alert.priority)}`}>
                    {alert.priority.toUpperCase()}
                  </span>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(alert.status)}`}>
                  {alert.status.toUpperCase()}
                </span>
              </div>
              
              <p className="text-gray-700 mb-3">{alert.message}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-gray-600">{alert.area}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-gray-600">Sent {alert.sentTime}</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-gray-600">{alert.recipients} recipients</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-gray-600">{alert.acknowledged} acknowledged</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between items-center">
                <div className="w-full bg-gray-200 rounded-full h-2 mr-4">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${(alert.acknowledged / alert.recipients) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 min-w-max">
                  {Math.round((alert.acknowledged / alert.recipients) * 100)}%
                </span>
              </div>

              <div className="mt-3 flex space-x-2">
                <button className="bg-red-50 hover:bg-red-100 text-red-700 px-3 py-1 rounded text-sm transition-colors">
                  Cancel Alert
                </button>
                <button className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alert History */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Alert History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Alert Type</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Time Sent</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Recipients</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Success Rate</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {alertHistory.map((alert) => (
                <tr key={alert.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{alert.type}</td>
                  <td className="py-3 px-4 text-gray-600">{alert.time}</td>
                  <td className="py-3 px-4 text-gray-600">{alert.recipients.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      alert.success >= 95 ? 'bg-green-100 text-green-800' :
                      alert.success >= 90 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {alert.success}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-blue-600 hover:text-blue-700 text-sm">View Report</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Alerts;