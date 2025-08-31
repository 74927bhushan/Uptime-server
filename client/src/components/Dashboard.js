import { useState, useEffect } from 'react';
import Sidebar from './SideBar';
import StatusPanel from './statuspanel';
import MonitoringScreen from './Screens/MonitoringScreen';
import IncidentsScreen from './Screens/IncidentScreen';
import StatusPagesScreen from './Screens/StatusPageScreen';
import { apiService } from '../Services/Apiservice';

export default function Dashboard() {
  const [activeRoute, setActiveRoute] = useState('monitoring');
  const [stats, setStats] = useState(null);

  // Load stats
  useEffect(() => {
    const loadStats = async () => {
      try {
        const statsData = await apiService.getStats();
        setStats(statsData);
      } catch (error) {
        console.error('Error loading stats:', error);
      }
    };

    loadStats();
    // Refresh stats every 30 seconds
    const interval = setInterval(loadStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const renderActiveScreen = () => {
    switch (activeRoute) {
      case 'monitoring':
        return <MonitoringScreen />;
      case 'incidents':
        return <IncidentsScreen />;
      case 'status-pages':
        return <StatusPagesScreen />;
      case 'maintenance':
        return (
          <div className="ml-64 mr-80 p-6">
            <h1 className="text-3xl font-bold text-white mb-8">Maintenance.</h1>
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg">Maintenance windows coming soon...</div>
              <div className="text-gray-500 text-sm mt-2">Schedule maintenance periods for your services</div>
            </div>
          </div>
        );
      case 'team':
        return (
          <div className="ml-64 mr-80 p-6">
            <h1 className="text-3xl font-bold text-white mb-8">Team members.</h1>
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg">Team management coming soon...</div>
              <div className="text-gray-500 text-sm mt-2">Invite team members and manage permissions</div>
            </div>
          </div>
        );
      case 'integrations':
        return (
          <div className="ml-64 mr-80 p-6">
            <h1 className="text-3xl font-bold text-white mb-8">Integrations & API.</h1>
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg">Integrations coming soon...</div>
              <div className="text-gray-500 text-sm mt-2">Connect with Slack, Discord, email and more</div>
            </div>
          </div>
        );
      default:
        return (
          <div className="ml-64 mr-80 p-6">
            <h1 className="text-3xl font-bold text-white mb-8">
              {activeRoute.charAt(0).toUpperCase() + activeRoute.slice(1).replace('-', ' ')}.
            </h1>
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg">Coming soon...</div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Sidebar activeRoute={activeRoute} setActiveRoute={setActiveRoute} />
      {renderActiveScreen()}
      <StatusPanel stats={stats} loading={!stats} />
    </div>
  );
}