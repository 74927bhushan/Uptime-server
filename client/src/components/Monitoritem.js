import { Edit, Trash2, Play, Pause, Eye } from 'lucide-react';
import { getStatusIcon, getTypeIcon, getUptimeBar, formatLastCheck } from '../utils/helper';

export default function MonitorItem({ monitor, onToggle, onEdit, onDelete, onView }) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <input type="checkbox" className="rounded bg-gray-700 border-gray-600" />
          <div className="flex items-center space-x-3">
            <span className="text-sm">{getStatusIcon(monitor.status)}</span>
            {getTypeIcon(monitor.type)}
            <div>
              <div className="font-medium text-white">{monitor.name}</div>
              <div className="text-sm text-gray-400">
                {monitor.type} · {monitor.url} · {monitor.interval}s interval
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Response: {monitor.responseTime > 0 ? `${monitor.responseTime}ms` : 'N/A'}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="text-sm text-gray-400 min-w-20">
            {formatLastCheck(monitor.lastCheck)}
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getUptimeBar(monitor.uptime, monitor.status)} rounded-full transition-all`}
                style={{ width: `${monitor.uptime}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-white w-12">
              {monitor.uptime}%
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => onView(monitor)}
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="View Details"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onToggle(monitor)}
              className={`transition-colors ${
                monitor.isActive 
                  ? 'text-gray-400 hover:text-yellow-400' 
                  : 'text-gray-400 hover:text-green-400'
              }`}
              title={monitor.isActive ? 'Pause Monitor' : 'Resume Monitor'}
            >
              {monitor.isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => onEdit(monitor)}
              className="text-gray-400 hover:text-blue-400 transition-colors"
              title="Edit Monitor"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onDelete(monitor)}
              className="text-gray-400 hover:text-red-400 transition-colors"
              title="Delete Monitor"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}