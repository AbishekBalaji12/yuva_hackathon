import React, { useState } from 'react';
import { Plus, Search, Filter, AlertTriangle, Clock, MapPin, User, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

function Incidents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const incidents = [
    {
      id: 'INC-001',
      type: 'Medical Emergency',
      priority: 'critical',
      status: 'active',
      location: '1247 Oak Street, Downtown',
      description: 'Cardiac arrest reported, patient unconscious',
      assignedVehicle: 'AMB-01',
      driver: 'Sarah Johnson',
      reportTime: '14:32',
      estimatedArrival: '2 min',
      responseTime: '00:03:45'
    },
    {
      id: 'INC-002',
      type: 'Structure Fire',
      priority: 'critical',
      status: 'responding',
      location: '456 Pine Avenue, Residential District',
      description: 'House fire, smoke visible, residents evacuated',
      assignedVehicle: 'FT-01',
      driver: 'David Rodriguez',
      reportTime: '14:28',
      estimatedArrival: '5 min',
      responseTime: '00:07:12'
    },
    {
      id: 'INC-003',
      type: 'Traffic Incident',
      priority: 'high',
      status: 'en-route',
      location: 'Highway 101 & Main Street',
      description: 'Multi-vehicle collision, traffic blocked',
      assignedVehicle: 'POL-01',
      driver: 'James Thompson',
      reportTime: '14:25',
      estimatedArrival: '8 min',
      responseTime: '00:10:33'
    },
    {
      id: 'INC-004',
      type: 'Medical Emergency',
      priority: 'medium',
      status: 'resolved',
      location: '789 Elm Street, Commercial Area',
      description: 'Slip and fall injury, patient stable',
      assignedVehicle: 'AMB-02',
      driver: 'Mike Chen',
      reportTime: '13:45',
      estimatedArrival: 'Completed',
      responseTime: '00:04:22'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800';
      case 'responding': return 'bg-orange-100 text-orange-800';
      case 'en-route': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    return <AlertTriangle className="h-5 w-5" />;
  };

  const filteredIncidents = incidents.filter(incident => {
    const matchesSearch = incident.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || incident.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' || incident.status === filterStatus;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Incident Management</h1>
          <p className="text-gray-600">Monitor and coordinate emergency incident responses</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium flex items-center transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Incident
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="text-2xl font-bold text-red-600">2</div>
          <div className="text-sm text-red-700">Critical Active</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <div className="text-2xl font-bold text-orange-600">1</div>
          <div className="text-sm text-orange-700">High Priority</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="text-2xl font-bold text-blue-600">3</div>
          <div className="text-sm text-blue-700">In Progress</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="text-2xl font-bold text-green-600">4.2</div>
          <div className="text-sm text-green-700">Avg Response (min)</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search incidents, locations, or types..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            />
          </div>
          <div className="flex items-center space-x-3">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-red-500 focus:border-red-500"
            >
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-red-500 focus:border-red-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="responding">Responding</option>
              <option value="en-route">En Route</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Incidents List */}
      <div className="space-y-4">
        {filteredIncidents.map((incident) => (
          <div key={incident.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getPriorityColor(incident.priority)} border`}>
                  {getTypeIcon(incident.type)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{incident.id}</h3>
                  <p className="text-sm text-gray-600">{incident.type}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getPriorityColor(incident.priority)}`}>
                  {incident.priority.toUpperCase()}
                </span>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(incident.status)}`}>
                  {incident.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center text-sm">
                <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-900">{incident.location}</span>
              </div>
              <div className="flex items-center text-sm">
                <User className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-600">Vehicle:</span>
                <span className="font-medium text-gray-900 ml-1">{incident.assignedVehicle}</span>
              </div>
              <div className="flex items-center text-sm">
                <Clock className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-600">Reported:</span>
                <span className="font-medium text-gray-900 ml-1">{incident.reportTime}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <p className="text-sm text-gray-700">{incident.description}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm">
                <div>
                  <span className="text-gray-500">Driver: </span>
                  <span className="font-medium text-gray-900">{incident.driver}</span>
                </div>
                <div>
                  <span className="text-gray-500">Response Time: </span>
                  <span className="font-medium text-gray-900">{incident.responseTime}</span>
                </div>
                <div>
                  <span className="text-gray-500">ETA: </span>
                  <span className={`font-medium ${incident.status === 'resolved' ? 'text-green-600' : 'text-orange-600'}`}>
                    {incident.estimatedArrival}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Link
                  to={`/replay/${incident.id}`}
                  className="inline-flex items-center px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
                >
                  <Play className="h-3 w-3 mr-1" />
                  Replay
                </Link>
                <button className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-sm font-medium transition-colors">
                  View Details
                </button>
                {incident.status !== 'resolved' && (
                  <button className="px-3 py-1 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-sm font-medium transition-colors">
                    Update Status
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Incident Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 max-h-screen overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Incident</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Incident Type</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500">
                  <option>Medical Emergency</option>
                  <option>Structure Fire</option>
                  <option>Traffic Incident</option>
                  <option>Public Safety</option>
                  <option>Natural Disaster</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority Level</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500">
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter incident location"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
                  rows={3}
                  placeholder="Describe the incident details"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Assign Vehicle</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500">
                  <option>Auto-assign nearest available</option>
                  <option>AMB-02 - Mike Chen</option>
                  <option>POL-02 - Lisa Anderson</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Create Incident
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Incidents;