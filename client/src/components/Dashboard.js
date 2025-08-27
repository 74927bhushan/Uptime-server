import { useState } from 'react';
import { Search, Filter, ChevronDown, Plus, MoreHorizontal, Bell, Settings, Users, Activity, Clock, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const [monitors] = useState([
    {
      id: 1,
      name: 'gmail.com',
      type: 'HTTP',
      status: 'up',
      uptime: '100%',
      responseTime: 'Up 43 min, 51 sec',
      lastCheck: '5 min'
    },
    {
      id: 2,
      name: 'api.example.com',
      type: 'HTTP',
      status: 'up',
      uptime: '99.9%',
      responseTime: 'Up 2 days, 14 hrs',
      lastCheck: '2 min'
    },
    {
      id: 3,
      name: 'database.server.com',
      type: 'TCP',
      status: 'paused',
      uptime: '95.2%',
      responseTime: 'Paused',
      lastCheck: 'N/A'
    }
  ]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'up': return 'text-green-400';
      case 'down': return 'text-red-400';
      case 'paused': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'up': return '🟢';
      case 'down': return '🔴';
      case 'paused': return '🟡';
      default: return '⚪';
    }
  };

  const getUptimeBar = (uptime, status) => {
    if (status === 'paused') return 'bg-yellow-500';
    if (status === 'down') return 'bg-red-500';
    return 'bg-green-500';
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-gray-800 border-r border-gray-700">
        <div className="p-6">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <h1 className="text-xl font-bold">UptimeRobot</h1>
          </div>
        </div>
        
        <nav className="mt-8">
          <div className="px-6 space-y-2">
            <a href="#" className="flex items-center space-x-3 text-green-400 bg-gray-700 rounded-lg px-3 py-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Monitoring</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg px-3 py-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Incidents</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg px-3 py-2">
              <Activity className="w-4 h-4" />
              <span>Status pages</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg px-3 py-2">
              <Settings className="w-4 h-4" />
              <span>Maintenance</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg px-3 py-2">
              <Users className="w-4 h-4" />
              <span>Team members</span>
            </a>
            <a href="#" className="flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg px-3 py-2">
              <Bell className="w-4 h-4" />
              <span>Integrations & API</span>
            </a>
          </div>
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-bold">
              BC
            </div>
            <div>
              <div className="text-sm font-medium">Bhushan Ch...</div>
            </div>
            <MoreHorizontal className="w-4 h-4 text-gray-400 ml-auto" />
          </div>
          <button className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg">
            Upgrade now
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="ml-64 flex-1">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">Monitors.</h1>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-400">
                <input type="checkbox" className="rounded" />
                <span>0 / {monitors.length}</span>
              </div>
              <button className="flex items-center space-x-2 text-gray-400 hover:text-white">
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
                  className="bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                />
              </div>
              <button className="flex items-center space-x-2 text-gray-400 hover:text-white">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-400 hover:text-white">
                <Clock className="w-4 h-4" />
                <span>Down first</span>
              </button>
            </div>
          </div>

          {/* Monitors list */}
          <div className="space-y-2 mb-8">
            {monitors.map((monitor) => (
              <div key={monitor.id} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <input type="checkbox" className="rounded" />
                    <div className="flex items-center space-x-2">
                      <span className="text-sm">{getStatusIcon(monitor.status)}</span>
                      <div>
                        <div className="font-medium">{monitor.name}</div>
                        <div className="text-sm text-gray-400">
                          {monitor.type} · {monitor.responseTime}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-8">
                    <div className="text-sm text-gray-400">{monitor.lastCheck}</div>
                    
                    {/* Uptime bar */}
                    <div className="flex items-center space-x-2">
                      <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div className={`h-full ${getUptimeBar(monitor.uptime, monitor.status)} rounded-full`}></div>
                      </div>
                      <span className="text-sm font-medium w-12">{monitor.uptime}</span>
                    </div>
                    
                    <button className="text-gray-400 hover:text-white">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right sidebar - Current status */}
      <div className="fixed right-0 top-0 h-full w-80 bg-gray-800 border-l border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Current status.</h2>
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        </div>
        
        <div className="mb-8">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">0</div>
              <div className="text-sm text-gray-400">Down</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">1</div>
              <div className="text-sm text-gray-400">Up</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0</div>
              <div className="text-sm text-gray-400">Paused</div>
            </div>
          </div>
          
          <div className="text-center mt-4">
            <div className="text-sm text-gray-400">Using 1 of 50 monitors</div>
          </div>
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Last 24 hours.</h3>
            <MoreHorizontal className="w-4 h-4 text-gray-400" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xl font-bold text-red-400">3.045%</div>
              <div className="text-sm text-gray-400">Overall uptime</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0</div>
              <div className="text-sm text-gray-400">Incidents</div>
            </div>
            <div>
              <div className="text-2xl font-bold">1d</div>
              <div className="text-sm text-gray-400">Without incid.</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0</div>
              <div className="text-sm text-gray-400">Affected mon.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}