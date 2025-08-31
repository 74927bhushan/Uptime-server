import { MoreHorizontal } from 'lucide-react';

export default function StatusPanel({ stats, loading }) {
  if (loading) {
    return (
      <div className="fixed right-0 top-0 h-full w-80 bg-gray-800 border-l border-gray-700 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-700 rounded mb-6"></div>
          <div className="w-16 h-16 bg-gray-700 rounded-full mb-4"></div>
          <div className="grid grid-cols-3 gap-4">
            <div className="h-8 bg-gray-700 rounded"></div>
            <div className="h-8 bg-gray-700 rounded"></div>
            <div className="h-8 bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const totalActive = (stats?.upMonitors || 0) + (stats?.pausedMonitors || 0);
  const statusColor = stats?.downMonitors > 0 ? 'bg-red-500' : 'bg-green-500';

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-gray-800 border-l border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Current status.</h2>
        <MoreHorizontal className="w-4 h-4 text-gray-400" />
      </div>
      
      <div className="mb-8">
        <div className={`w-16 h-16 ${statusColor} rounded-full flex items-center justify-center mb-4`}>
          <div className="w-8 h-8 bg-white rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-red-400">{stats?.downMonitors || 0}</div>
            <div className="text-sm text-gray-400">Down</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400">{stats?.upMonitors || 0}</div>
            <div className="text-sm text-gray-400">Up</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-400">{stats?.pausedMonitors || 0}</div>
            <div className="text-sm text-gray-400">Paused</div>
          </div>
        </div>
        
        <div className="text-center mt-4">
          <div className="text-sm text-gray-400">
            Using {totalActive} of 50 monitors
          </div>
        </div>
      </div>
      
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Last 24 hours.</h3>
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-2xl font-bold text-green-400">
              {stats?.overallUptime?.toFixed(1) || 0}%
            </div>
            <div className="text-sm text-gray-400">Overall uptime</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{stats?.incidents24h || 0}</div>
            <div className="text-sm text-gray-400">Incidents</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{stats?.daysWithoutIncidents || 0}d</div>
            <div className="text-sm text-gray-400">Without incid.</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{stats?.affectedMonitors || 0}</div>
            <div className="text-sm text-gray-400">Affected mon.</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 pt-6 border-t border-gray-700">
        <h4 className="text-sm font-medium text-gray-400 mb-3">Quick Actions</h4>
        <div className="space-y-2">
          <button className="w-full text-left text-sm text-gray-300 hover:text-white p-2 rounded hover:bg-gray-700 transition-colors">
            View all incidents
          </button>
          <button className="w-full text-left text-sm text-gray-300 hover:text-white p-2 rounded hover:bg-gray-700 transition-colors">
            Create status page
          </button>
          <button className="w-full text-left text-sm text-gray-300 hover:text-white p-2 rounded hover:bg-gray-700 transition-colors">
            API documentation
          </button>
        </div>
      </div>
    </div>
  );
}