import React, { useState } from 'react';
import { Trophy, Award, AlertCircle, TrendingUp, Users, Star, Filter, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

function Compliance() {
  const [filterPeriod, setFilterPeriod] = useState('week');
  const [searchTerm, setSearchTerm] = useState('');

  const leaderboardData = [
    {
      rank: 1,
      driverId: 'DR-2394',
      name: 'Emma Rodriguez',
      points: 2450,
      complianceRate: 98,
      responseTime: '2.1s',
      violations: 1,
      trend: 'up'
    },
    {
      rank: 2,
      driverId: 'DR-1847',
      name: 'Michael Chen',
      points: 2380,
      complianceRate: 97,
      responseTime: '2.3s',
      violations: 2,
      trend: 'up'
    },
    {
      rank: 3,
      driverId: 'DR-3156',
      name: 'Sarah Johnson',
      points: 2340,
      complianceRate: 96,
      responseTime: '2.5s',
      violations: 3,
      trend: 'stable'
    },
    {
      rank: 4,
      driverId: 'DR-4729',
      name: 'David Wilson',
      points: 2280,
      complianceRate: 94,
      responseTime: '2.8s',
      violations: 4,
      trend: 'down'
    },
    {
      rank: 5,
      driverId: 'DR-5834',
      name: 'Lisa Anderson',
      points: 2210,
      complianceRate: 92,
      responseTime: '3.1s',
      violations: 6,
      trend: 'up'
    }
  ];

  const complianceData = [
    { month: 'Jan', compliance: 89, responses: 1250 },
    { month: 'Feb', compliance: 91, responses: 1380 },
    { month: 'Mar', compliance: 93, responses: 1420 },
    { month: 'Apr', compliance: 94, responses: 1560 },
    { month: 'May', compliance: 96, responses: 1680 },
    { month: 'Jun', compliance: 94, responses: 1590 }
  ];

  const violationTypes = [
    { name: 'Delayed Response', value: 35, color: '#EF4444' },
    { name: 'Failed to Yield', value: 28, color: '#F97316' },
    { name: 'Ignored Alert', value: 20, color: '#EAB308' },
    { name: 'Wrong Lane', value: 17, color: '#3B82F6' }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2: return <Award className="h-6 w-6 text-gray-400" />;
      case 3: return <Award className="h-6 w-6 text-orange-600" />;
      default: return <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">{rank}</div>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down': return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />;
      default: return <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>;
    }
  };

  const getComplianceColor = (rate: number) => {
    if (rate >= 95) return 'text-green-600 bg-green-50';
    if (rate >= 90) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Driver Compliance Dashboard</h1>
          <p className="text-gray-600">Monitor driver behavior and emergency response compliance</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={filterPeriod}
            onChange={(e) => setFilterPeriod(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-red-500 focus:border-red-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overall Compliance</p>
              <p className="text-2xl font-bold text-green-600 mt-1">94%</p>
              <p className="text-xs text-green-600 mt-1">+2% from last month</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Star className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Drivers</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">1,247</p>
              <p className="text-xs text-blue-600 mt-1">+18 this week</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">2.4s</p>
              <p className="text-xs text-green-600 mt-1">-0.3s improvement</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Violations</p>
              <p className="text-2xl font-bold text-red-600 mt-1">87</p>
              <p className="text-xs text-red-600 mt-1">-12 from last week</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compliance Trends */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={complianceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="compliance" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Violation Types */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Violation Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={violationTypes}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {violationTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Driver Leaderboard */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Driver Compliance Leaderboard</h2>
          <div className="relative">
            <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search drivers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            />
          </div>
        </div>

        <div className="space-y-4">
          {leaderboardData.map((driver) => (
            <div key={driver.driverId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-12 h-12">
                  {getRankIcon(driver.rank)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{driver.name}</h3>
                  <p className="text-sm text-gray-600">ID: {driver.driverId}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900">{driver.points}</p>
                  <p className="text-xs text-gray-500">Points</p>
                </div>
                <div className="text-center">
                  <p className={`text-lg font-bold px-2 py-1 rounded ${getComplianceColor(driver.complianceRate)}`}>
                    {driver.complianceRate}%
                  </p>
                  <p className="text-xs text-gray-500">Compliance</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900">{driver.responseTime}</p>
                  <p className="text-xs text-gray-500">Avg Response</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-red-600">{driver.violations}</p>
                  <p className="text-xs text-gray-500">Violations</p>
                </div>
                <div className="flex items-center">
                  {getTrendIcon(driver.trend)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Response Time Distribution */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Response Time Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={complianceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="responses" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Violations */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Violations</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="font-medium text-red-900">Failed to yield to AMB-01</p>
                <p className="text-sm text-red-700">Driver ID: DR-4829 • Highway 101 & Oak St</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-red-600 font-medium">2 minutes ago</p>
              <button className="text-xs text-red-600 hover:text-red-700">Flag for Review</button>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              <div>
                <p className="font-medium text-orange-900">Delayed response to emergency alert</p>
                <p className="text-sm text-orange-700">Driver ID: DR-3947 • Pine Avenue</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-orange-600 font-medium">8 minutes ago</p>
              <button className="text-xs text-orange-600 hover:text-orange-700">Flag for Review</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Compliance;