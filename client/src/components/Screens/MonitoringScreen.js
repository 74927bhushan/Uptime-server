import { useState, useEffect } from 'react';
import { Search, ChevronDown, Plus, Users, Clock } from 'lucide-react';
import MonitorItem from '../Monitoritem';
import AddMonitorModal from '../AddMonitormodel';
import { apiService } from '../../Services/Apiservice';

export default function MonitoringScreen() {
  const [monitors, setMonitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Load initial data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const monitorsData = await apiService.getMonitors();
      setMonitors(monitorsData);
    } catch (error) {
      console.error('Error loading monitors:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter monitors
  const filteredMonitors = monitors.filter(monitor => {
    const matchesSearch = monitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         monitor.url.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || monitor.type === filterType;
    return matchesSearch && matchesFilter;
  });

  // Event handlers
  const handleAddMonitor = async (monitorData) => {
    const newMonitor = await apiService.createMonitor(monitorData);
    setMonitors(prev => [...prev, newMonitor]);
  };

  const handleToggleMonitor = async (monitor) => {
    try {
      await apiService.toggleMonitor(monitor.id, !monitor.isActive);
      setMonitors(prev => prev.map(m => 
        m.id === monitor.id ? {
          ...m, 
          isActive: !m.isActive, 
          status: m.isActive ? 'paused' : 'up'
        } : m
      ));
    } catch (error) {
      console.error('Error toggling monitor:', error);
    }
  };

  const handleEditMonitor = (monitor) => {
    // TODO: Implement edit modal
    console.log('Edit monitor:', monitor);
  };

  const handleDeleteMonitor = async (monitor) => {
    if (window.confirm(`Are you sure you want to delete "${monitor.name}"?`)) {
      try {
        await apiService.deleteMonitor(monitor.id);
        setMonitors(prev => prev.filter(m => m.id !== monitor.id));
      } catch (error) {
        console.error('Error deleting monitor:', error);
      }
    }
  };

  const handleViewMonitor = (monitor) => {
    // TODO: Implement monitor details view
    console.log('View monitor details:', monitor);
  };

  if (loading) {
    return (
      <div className="ml-64 mr-80 p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-700 rounded w-48 mb-8"></div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-gray-800 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ml-64 mr-80 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Monitors.</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-gray-400">
            <input type="checkbox" className="rounded bg-gray-700 border-gray-600" />
            <span>0 / {filteredMonitors.length}</span>
          </div>
          <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
            <Users className="w-4 h-4" />
            <span>Show groups</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or url"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 w-64"
            />
          </div>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Types</option>
            <option value="HTTP">HTTP</option>
            <option value="PORT">Port</option>
            <option value="PING">Ping</option>
          </select>
          
          <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
            <Clock className="w-4 h-4" />
            <span>Recent first</span>
          </button>
        </div>
      </div>

      {/* Monitors List */}
      <div className="space-y-2">
        {filteredMonitors.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-4">
              {searchTerm || filterType !== 'all' ? 'No monitors match your filters' : 'No monitors yet'}
            </div>
            {!searchTerm && filterType === 'all' && (
              <button 
                onClick={() => setShowAddModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                Create your first monitor
              </button>
            )}
          </div>
        ) : (
          filteredMonitors.map((monitor) => (
            <MonitorItem
              key={monitor.id}
              monitor={monitor}
              onToggle={handleToggleMonitor}
              onEdit={handleEditMonitor}
              onDelete={handleDeleteMonitor}
              onView={handleViewMonitor}
            />
          ))
        )}
      </div>

      {/* Add Monitor Modal */}
      <AddMonitorModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddMonitor}
      />
    </div>
  );
}