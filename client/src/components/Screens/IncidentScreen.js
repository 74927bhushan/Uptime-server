import { useState, useEffect } from 'react';
import { AlertTriangle, Calendar, Clock, Filter } from 'lucide-react';
import { apiService } from '../../Services/Apiservice';

export default function IncidentsScreen() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadIncidents();
  }, []);

  const loadIncidents = async () => {
    setLoading(true);
    try {
      const incidentsData = await apiService.getIncidents();
      setIncidents(incidentsData);
    } catch (error) {
      console.error('Error loading incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="ml-64 mr-80 p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-700 rounded w-48 mb-8"></div>
          <div className="space-y-4">
            {[1, 2].map(i => (
              <div key={i} className="h-16 bg-gray-800 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ml-64 mr-80 p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Incidents.</h1>
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Time</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {incidents.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-white" />
          </div>
          <div className="text-gray-400 text-lg mb-2">No incidents to show</div>
          <div className="text-gray-500 text-sm">
            When your monitors go down, incidents will appear here
          </div>
          <div className="mt-8 p-4 bg-gray-800 rounded-lg border border-gray-700 max-w-md mx-auto">
            <h3 className="text-white font-medium mb-2">What are incidents?</h3>
            <p className="text-gray-400 text-sm">
              Incidents are automatically created when your monitors detect downtime. 
              They track the duration, affected services, and recovery time.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {incidents.map((incident) => (
            <div key={incident.id} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-1"></div>
                  <div>
                    <h3 className="text-white font-medium">{incident.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{incident.description}</p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(incident.startTime).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Duration: {incident.duration}</span>
                      </div>
                      <span className="bg-gray-700 px-2 py-1 rounded">
                        {incident.affectedMonitors} monitor(s) affected
                      </span>
                    </div>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  incident.status === 'resolved' 
                    ? 'bg-green-900 text-green-300' 
                    : 'bg-red-900 text-red-300'
                }`}>
                  {incident.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}