import { Globe, Server, Zap } from 'lucide-react';

export const getStatusColor = (status) => {
  switch(status) {
    case 'up': return 'text-green-400';
    case 'down': return 'text-red-400';
    case 'paused': return 'text-yellow-400';
    case 'pending': return 'text-blue-400';
    default: return 'text-gray-400';
  }
};

export const getStatusIcon = (status) => {
  switch(status) {
    case 'up': return '🟢';
    case 'down': return '🔴';
    case 'paused': return '🟡';
    case 'pending': return '🔵';
    default: return '⚪';
  }
};

export const getTypeIcon = (type) => {
  switch(type) {
    case 'HTTP': return <Globe className="w-4 h-4" />;
    case 'PORT': return <Server className="w-4 h-4" />;
    case 'PING': return <Zap className="w-4 h-4" />;
    default: return <Globe className="w-4 h-4" />;
  }
};

export const getUptimeBar = (uptime, status) => {
  if (status === 'paused') return 'bg-yellow-500';
  if (status === 'down') return 'bg-red-500';
  if (status === 'pending') return 'bg-blue-500';
  return 'bg-green-500';
};

export const formatLastCheck = (lastCheck) => {
  if (!lastCheck) return 'Never';
  const now = new Date();
  const diffMs = now - lastCheck;
  const diffMins = Math.floor(diffMs / (1000 * 60));
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} min ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
};

export const formatUptime = (uptime) => {
  return `${uptime.toFixed(1)}%`;
};

export const formatResponseTime = (responseTime) => {
  if (responseTime === 0) return 'N/A';
  if (responseTime < 1000) return `${responseTime}ms`;
  return `${(responseTime / 1000).toFixed(1)}s`;
};

export const validateUrl = (url, type) => {
  if (!url) return false;
  
  switch (type) {
    case 'HTTP':
      return /^https?:\/\/.+/.test(url);
    case 'PORT':
      return /^.+:\d+$/.test(url);
    case 'PING':
      return /^[a-zA-Z0-9.-]+$/.test(url) || /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(url);
    default:
      return false;
  }
};

export const getIntervalOptions = () => [
  { value: 60, label: '60 seconds' },
  { value: 180, label: '3 minutes' },
  { value: 300, label: '5 minutes' },
  { value: 600, label: '10 minutes' },
  { value: 1800, label: '30 minutes' },
  { value: 3600, label: '1 hour' }
];

export const getMonitorTypeOptions = () => [
  { value: 'HTTP', label: 'HTTP(s)', description: 'Monitor HTTP/HTTPS websites' },
  { value: 'PORT', label: 'Port', description: 'Monitor specific ports' },
  { value: 'PING', label: 'Ping', description: 'Monitor server connectivity' }
];