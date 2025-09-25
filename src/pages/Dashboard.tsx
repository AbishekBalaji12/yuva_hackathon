import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Truck,
  Users,
  Clock,
  MapPin,
  Activity,
  TrendingUp,
  CheckCircle,
  Radio,
  BarChart3
} from 'lucide-react';

function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      name: 'Active Incidents',
      value: '3',
      change: '+2 from last hour',
      icon: AlertTriangle,
      color: 'text-red-600 bg-red-50',
      changeColor: 'text-red-600'
    },
    {
      name: 'Online Vehicles',
      value: '24',
      change: '+1 since morning',
      icon: Truck,
      color: 'text-blue-600 bg-blue-50',
      changeColor: 'text-green-600'
    },
    {
      name: 'Response Time',
      value: '4.2min',
      change: '-0.8min from avg',
      icon: Clock,
      color: 'text-orange-600 bg-orange-50',
      changeColor: 'text-green-600'
    },
    {
      name: 'Driver Compliance',
      value: '94%',
      change: '+3% this week',
      icon: CheckCircle,
      color: 'text-green-600 bg-green-50',
      changeColor: 'text-green-600'
    }
  ];

  const activeIncidents = [
    {
      id: 'INC-001',
      type: 'Medical Emergency',
      priority: 'high',
      location: '1247 Oak Street',
      vehicle: 'AMB-03',
      eta: '2 min',
      status: 'en-route'
    },
    {
      id: 'INC-002',
      type: 'Structure Fire',
      priority: 'critical',
      location: '456 Pine Avenue',
      vehicle: 'FT-07',
      eta: '5 min',
      status: 'dispatched'
    },
    {
      id: 'INC-003',
      type: 'Traffic Incident',
      priority: 'medium',
      location: 'Highway 101 & Main St',
      vehicle: 'POL-12',
      eta: '8 min',
      status: 'responding'
    }
  ];

  const recentActivity = [
    { id: 1, type: 'incident_resolved', message: 'Medical emergency resolved - Oak Street', time: '2 minutes ago' },
    { id: 2, type: 'vehicle_online', message: 'AMB-05 came online', time: '5 minutes ago' },
    { id: 3, type: 'alert_sent', message: 'Traffic alert broadcasted - Highway 101', time: '8 minutes ago' },
    { id: 4, type: 'compliance_update', message: 'Driver compliance rate updated: 94%', time: '12 minutes ago' }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Emergency Response Command Center</h1>
          <p className="text-gray-600">Real-time monitoring and coordination dashboard</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Current Time</div>
          <div className="text-lg font-semibold text-gray-900">
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-xs mt-1 ${stat.changeColor}`}>{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-Time Map */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Live Emergency Map</h2>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-full">
                Emergency Vehicles
              </button>
              <button className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                Alert Zones
              </button>
            </div>
          </div>
          <div className="h-80 bg-gray-100 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50"></div>
            <div className="relative z-10 text-center">
              <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Interactive Map Integration</p>
              <p className="text-sm text-gray-500">Real-time vehicle tracking and route optimization</p>
            </div>
            {/* Simulated map elements */}
            <div className="absolute top-4 left-4 bg-red-500 rounded-full w-3 h-3 animate-pulse"></div>
            <div className="absolute top-12 right-8 bg-blue-500 rounded-full w-3 h-3 animate-pulse"></div>
            <div className="absolute bottom-8 left-12 bg-orange-500 rounded-full w-3 h-3 animate-pulse"></div>
          </div>
        </div>

        {/* Active Incidents */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Active Incidents</h2>
            <Link
              to="/incidents"
              className="text-sm text-red-600 hover:text-red-700 font-medium"
            >
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {activeIncidents.map((incident) => (
              <div key={incident.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(incident.priority)}`}>
                    {incident.priority.toUpperCase()}
                  </span>
                  <span className="text-xs text-gray-500">{incident.id}</span>
                </div>
                <h3 className="font-medium text-gray-900 mb-1">{incident.type}</h3>
                <p className="text-sm text-gray-600 mb-2">{incident.location}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Vehicle: {incident.vehicle}</span>
                  <span className="text-green-600 font-medium">ETA: {incident.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Status */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">System Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium text-green-900">GPS Tracking</span>
              </div>
              <span className="text-green-600 text-sm font-medium">Operational</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <Radio className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium text-green-900">Alert System</span>
              </div>
              <span className="text-green-600 text-sm font-medium">Online</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <BarChart3 className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium text-green-900">AI Predictions</span>
              </div>
              <span className="text-green-600 text-sm font-medium">Active</span>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/incidents"
            className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Create Incident
          </Link>
          <Link
            to="/alerts"
            className="inline-flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            <Radio className="h-4 w-4 mr-2" />
            Send Alert
          </Link>
          <Link
            to="/vehicles"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Truck className="h-4 w-4 mr-2" />
            Manage Vehicles
          </Link>
          <Link
            to="/analytics"
            className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            View Analytics
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;