import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, Clock, Users, AlertTriangle, Download, Filter, Calendar } from 'lucide-react';

function Analytics() {
  const [timeRange, setTimeRange] = useState('week');
  const [selectedMetric, setSelectedMetric] = useState('response-times');

  const responseTimeData = [
    { date: 'Mon', avg: 4.2, target: 5.0, incidents: 12 },
    { date: 'Tue', avg: 3.8, target: 5.0, incidents: 15 },
    { date: 'Wed', avg: 4.5, target: 5.0, incidents: 18 },
    { date: 'Thu', avg: 3.9, target: 5.0, incidents: 14 },
    { date: 'Fri', avg: 4.8, target: 5.0, incidents: 22 },
    { date: 'Sat', avg: 3.2, target: 5.0, incidents: 8 },
    { date: 'Sun', avg: 3.5, target: 5.0, incidents: 6 }
  ];

  const complianceData = [
    { hour: '00:00', compliance: 96, alerts: 45 },
    { hour: '04:00', compliance: 98, alerts: 23 },
    { hour: '08:00', compliance: 89, alerts: 156 },
    { hour: '12:00', compliance: 91, alerts: 134 },
    { hour: '16:00', compliance: 87, alerts: 189 },
    { hour: '20:00', compliance: 93, alerts: 98 }
  ];

  const incidentTypeData = [
    { name: 'Medical Emergency', value: 45, color: '#EF4444' },
    { name: 'Traffic Incident', value: 28, color: '#F97316' },
    { name: 'Fire Response', value: 18, color: '#EAB308' },
    { name: 'Public Safety', value: 9, color: '#3B82F6' }
  ];

  const vehicleUtilization = [
    { vehicle: 'AMB-01', utilization: 87, incidents: 23, hours: 45.2 },
    { vehicle: 'AMB-02', utilization: 76, incidents: 18, hours: 38.4 },
    { vehicle: 'FT-01', utilization: 82, incidents: 15, hours: 41.6 },
    { vehicle: 'FT-02', utilization: 69, incidents: 12, hours: 34.8 },
    { vehicle: 'POL-01', utilization: 91, incidents: 28, hours: 48.2 },
    { vehicle: 'POL-02', utilization: 73, incidents: 16, hours: 36.5 }
  ];

  const aiPredictionAccuracy = [
    { metric: 'Route Optimization', accuracy: 94, improvement: '+3%' },
    { metric: 'Response Time Prediction', accuracy: 89, improvement: '+7%' },
    { metric: 'Traffic Pattern Analysis', accuracy: 92, improvement: '+2%' },
    { metric: 'Alert Zone Calculation', accuracy: 96, improvement: '+5%' }
  ];

  const performanceMetrics = [
    {
      title: 'Average Response Time',
      value: '4.2 min',
      change: '-0.3 min',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600 bg-green-50'
    },
    {
      title: 'Driver Compliance Rate',
      value: '94%',
      change: '+2%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      title: 'Total Incidents Handled',
      value: '247',
      change: '+18',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-orange-600 bg-orange-50'
    },
    {
      title: 'AI Prediction Accuracy',
      value: '93%',
      change: '+4%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600 bg-purple-50'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive performance insights and data analysis</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-red-500 focus:border-red-500"
          >
            <option value="day">Last 24 Hours</option>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
          </select>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium flex items-center transition-colors">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                  <p className={`text-xs mt-1 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change} from last period
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${metric.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Response Time Trends */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Response Time Trends</h3>
            <div className="flex items-center space-x-2 text-sm">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
                <span className="text-gray-600">Actual</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
                <span className="text-gray-600">Target</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Line type="monotone" dataKey="avg" stroke="#3B82F6" strokeWidth={2} name="Average" />
              <Line type="monotone" dataKey="target" stroke="#EF4444" strokeDasharray="5 5" name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Driver Compliance by Time */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Driver Compliance by Time of Day</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={complianceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis label={{ value: 'Compliance %', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Area type="monotone" dataKey="compliance" stroke="#10B981" fill="#D1FAE5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Incident Types and Vehicle Utilization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incident Types */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Incident Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={incidentTypeData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {incidentTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Vehicle Utilization */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Utilization</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vehicleUtilization} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="vehicle" type="category" />
              <Tooltip />
              <Bar dataKey="utilization" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Performance Metrics */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Model Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {aiPredictionAccuracy.map((item, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">{item.metric}</h4>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-green-600">{item.accuracy}%</span>
                <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded">
                  {item.improvement}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Vehicle Statistics */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Performance Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Vehicle</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Utilization</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Incidents</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Active Hours</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Efficiency</th>
              </tr>
            </thead>
            <tbody>
              {vehicleUtilization.map((vehicle, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{vehicle.vehicle}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${vehicle.utilization}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{vehicle.utilization}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{vehicle.incidents}</td>
                  <td className="py-3 px-4 text-gray-600">{vehicle.hours}h</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      vehicle.utilization >= 85 ? 'bg-green-100 text-green-800' :
                      vehicle.utilization >= 70 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {vehicle.utilization >= 85 ? 'Excellent' :
                       vehicle.utilization >= 70 ? 'Good' : 'Needs Improvement'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* System Performance Summary */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">System Performance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">99.7%</div>
            <div className="text-sm text-green-700">System Uptime</div>
            <div className="text-xs text-gray-500 mt-1">Last 30 days</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">2.1ms</div>
            <div className="text-sm text-blue-700">Average API Response</div>
            <div className="text-xs text-gray-500 mt-1">Real-time updates</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
            <div className="text-sm text-purple-700">Monitoring Active</div>
            <div className="text-xs text-gray-500 mt-1">Continuous operation</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;