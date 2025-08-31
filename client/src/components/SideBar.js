import { Activity, AlertTriangle, Globe, Settings, Users, Bell, MoreHorizontal } from 'lucide-react';

export default function Sidebar({ activeRoute, setActiveRoute }) {
  const menuItems = [
    { id: 'monitoring', icon: Activity, label: 'Monitoring', active: true },
    { id: 'incidents', icon: AlertTriangle, label: 'Incidents' },
    { id: 'status-pages', icon: Globe, label: 'Status pages' },
    { id: 'maintenance', icon: Settings, label: 'Maintenance' },
    { id: 'team', icon: Users, label: 'Team members' },
    { id: 'integrations', icon: Bell, label: 'Integrations & API' }
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-gray-800 border-r border-gray-700 z-10">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <h1 className="text-xl font-bold text-white">UptimeRobot</h1>
        </div>
      </div>
      
      <nav className="mt-8">
        <div className="px-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveRoute(item.id)}
                className={`w-full flex items-center space-x-3 rounded-lg px-3 py-2 text-left transition-colors ${
                  isActive 
                    ? 'text-green-400 bg-gray-700' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                {isActive ? (
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                ) : (
                  <Icon className="w-4 h-4" />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-bold text-white">
            BC
          </div>
          <div>
            <div className="text-sm font-medium text-white">Bhushan Ch...</div>
          </div>
          <MoreHorizontal className="w-4 h-4 text-gray-400 ml-auto" />
        </div>
        <button className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors">
          Upgrade now
        </button>
      </div>
    </div>
  );
}