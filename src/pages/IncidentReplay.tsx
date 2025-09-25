import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  RotateCcw, 
  Download, 
  MapPin, 
  Clock, 
  Users, 
  Activity,
  ArrowLeft,
  Maximize2,
  Settings
} from 'lucide-react';

interface ReplayData {
  incident: {
    id: string;
    type: string;
    location: string;
    reportTime: string;
    resolvedTime: string;
    priority: string;
    vehicle: string;
    driver: string;
  };
  timeline: Array<{
    timestamp: number;
    event: string;
    data: any;
    location?: { lat: number; lng: number };
  }>;
  metrics: {
    totalResponseTime: string;
    driverCompliance: number;
    alertsSent: number;
    routeOptimization: number;
  };
}

function IncidentReplay() {
  const { incidentId } = useParams<{ incidentId: string }>();
  const [replayData, setReplayData] = useState<ReplayData | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [maxTime, setMaxTime] = useState(100);
  const [showMetrics, setShowMetrics] = useState(true);

  useEffect(() => {
    // Simulate loading replay data
    const loadReplayData = () => {
      const simulatedData: ReplayData = {
        incident: {
          id: incidentId || 'INC-001',
          type: 'Medical Emergency',
          location: '1247 Oak Street, Downtown',
          reportTime: '14:32:15',
          resolvedTime: '14:38:42',
          priority: 'critical',
          vehicle: 'AMB-01',
          driver: 'Sarah Johnson'
        },
        timeline: [
          { timestamp: 0, event: 'Incident Reported', data: { caller: '911', location: 'Oak Street' } },
          { timestamp: 15, event: 'Vehicle Dispatched', data: { vehicle: 'AMB-01', eta: '6 min' } },
          { timestamp: 32, event: 'Alert Zone Activated', data: { radius: '2.5km', driversAlerted: 847 } },
          { timestamp: 45, event: 'Route Optimized', data: { newETA: '5.2 min', timeSaved: '45s' } },
          { timestamp: 78, event: 'Driver Responses', data: { complied: 623, ignored: 224 } },
          { timestamp: 125, event: 'Vehicle On Scene', data: { actualTime: '5:12' } },
          { timestamp: 387, event: 'Incident Resolved', data: { duration: '6:27' } }
        ],
        metrics: {
          totalResponseTime: '5:12',
          driverCompliance: 74,
          alertsSent: 847,
          routeOptimization: 92
        }
      };
      
      setReplayData(simulatedData);
      setMaxTime(simulatedData.timeline[simulatedData.timeline.length - 1].timestamp);
    };

    loadReplayData();
  }, [incidentId]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= maxTime) {
            setIsPlaying(false);
            return maxTime;
          }
          return prev + playbackSpeed;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, maxTime]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * maxTime;
    setCurrentTime(Math.max(0, Math.min(newTime, maxTime)));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentEvents = () => {
    if (!replayData) return [];
    return replayData.timeline.filter(event => 
      event.timestamp <= currentTime && event.timestamp > currentTime - 30
    );
  };

  const getProgressPercentage = () => {
    return (currentTime / maxTime) * 100;
  };

  if (!replayData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading incident replay...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              to="/incidents"
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Incidents
            </Link>
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                replayData.incident.priority === 'critical' ? 'bg-red-500' :
                replayData.incident.priority === 'high' ? 'bg-orange-500' :
                'bg-yellow-500'
              }`}></div>
              <h1 className="text-xl font-bold text-gray-900">
                Incident Replay: {replayData.incident.id}
              </h1>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowMetrics(!showMetrics)}
              className="px-3 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg transition-colors"
            >
              <Settings className="h-4 w-4" />
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium flex items-center transition-colors">
              <Download className="h-4 w-4 mr-2" />
              Export Replay
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Map Area */}
        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Interactive Incident Replay Map</h3>
              <p className="text-gray-600 mb-4">
                {replayData.incident.type} at {replayData.incident.location}
              </p>
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-sm text-gray-600">Vehicle Path</div>
                  <div className="text-blue-600 font-medium">AMB-01 Route</div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-sm text-gray-600">Alert Zone</div>
                  <div className="text-red-600 font-medium">2.5km Radius</div>
                </div>
              </div>
            </div>
            
            {/* Simulated vehicle and alert markers */}
            <div className="absolute top-20 left-20 w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
            <div className="absolute top-32 right-32 w-4 h-4 bg-blue-500 rounded-full animate-pulse shadow-lg"></div>
            <div className="absolute bottom-40 left-1/3 w-4 h-4 bg-orange-500 rounded-full animate-pulse shadow-lg"></div>
            
            {/* Dynamic alert zone visualization */}
            <div className="absolute inset-0 pointer-events-none">
              <div 
                className="absolute border-2 border-red-300 border-dashed rounded-full opacity-30"
                style={{
                  width: `${200 + (currentTime / maxTime) * 100}px`,
                  height: `${200 + (currentTime / maxTime) * 100}px`,
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              ></div>
            </div>
          </div>

          {/* Playback Controls Overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-200">
              {/* Timeline */}
              <div className="mb-4">
                <div 
                  className="h-2 bg-gray-200 rounded-full cursor-pointer relative"
                  onClick={handleTimelineClick}
                >
                  <div 
                    className="h-full bg-red-600 rounded-full transition-all duration-100"
                    style={{ width: `${getProgressPercentage()}%` }}
                  ></div>
                  
                  {/* Timeline markers */}
                  {replayData.timeline.map((event, index) => (
                    <div
                      key={index}
                      className="absolute top-0 h-full w-1 bg-blue-600 rounded-full"
                      style={{ left: `${(event.timestamp / maxTime) * 100}%` }}
                      title={event.event}
                    ></div>
                  ))}
                </div>
                
                <div className="flex justify-between mt-2 text-sm text-gray-600">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(maxTime)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentTime(0)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <RotateCcw className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setCurrentTime(Math.max(0, currentTime - 30))}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <SkipBack className="h-5 w-5" />
                  </button>
                  <button
                    onClick={handlePlayPause}
                    className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  </button>
                  <button
                    onClick={() => setCurrentTime(Math.min(maxTime, currentTime + 30))}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <SkipForward className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">Speed:</span>
                  {[0.5, 1, 1.5, 2].map(speed => (
                    <button
                      key={speed}
                      onClick={() => handleSpeedChange(speed)}
                      className={`px-2 py-1 text-sm rounded ${
                        playbackSpeed === speed
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        {showMetrics && (
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
            {/* Incident Details */}
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Incident Details</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-500">Type</div>
                  <div className="font-medium text-gray-900">{replayData.incident.type}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Location</div>
                  <div className="font-medium text-gray-900">{replayData.incident.location}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Vehicle</div>
                  <div className="font-medium text-gray-900">{replayData.incident.vehicle} - {replayData.incident.driver}</div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-sm text-gray-500">Reported</div>
                    <div className="font-medium text-gray-900">{replayData.incident.reportTime}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Resolved</div>
                    <div className="font-medium text-gray-900">{replayData.incident.resolvedTime}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-orange-600 mr-2" />
                    <span className="text-sm text-gray-700">Response Time</span>
                  </div>
                  <span className="font-bold text-orange-600">{replayData.metrics.totalResponseTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-700">Driver Compliance</span>
                  </div>
                  <span className="font-bold text-blue-600">{replayData.metrics.driverCompliance}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Activity className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-sm text-gray-700">Alerts Sent</span>
                  </div>
                  <span className="font-bold text-green-600">{replayData.metrics.alertsSent}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Maximize2 className="h-4 w-4 text-purple-600 mr-2" />
                    <span className="text-sm text-gray-700">Route Optimization</span>
                  </div>
                  <span className="font-bold text-purple-600">{replayData.metrics.routeOptimization}%</span>
                </div>
              </div>
            </div>

            {/* Timeline Events */}
            <div className="flex-1 p-6 overflow-y-auto">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline Events</h3>
              <div className="space-y-3">
                {getCurrentEvents().map((event, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-gray-900 text-sm">{event.event}</div>
                      <div className="text-xs text-gray-500">{formatTime(event.timestamp)}</div>
                    </div>
                    <div className="text-xs text-gray-600">
                      {Object.entries(event.data).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}: </span>
                          <span className="font-medium">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                
                {getCurrentEvents().length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No events at current time</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default IncidentReplay;