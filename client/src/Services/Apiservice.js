// API Service (ready for backend integration)
export const apiService = {
  // Base URL for your backend API
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',

  // Mock API calls - replace with actual backend endpoints
  async getMonitors() {
    // TODO: Replace with real API call
    // const response = await fetch(`${this.baseURL}/monitors`);
    // return response.json();
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      {
        id: 1,
        name: 'gmail.com',
        url: 'https://gmail.com',
        type: 'HTTP',
        status: 'up',
        uptime: 100,
        responseTime: 156,
        lastCheck: new Date(Date.now() - 5 * 60 * 1000),
        interval: 60,
        createdAt: new Date('2024-01-15'),
        isActive: true
      },
      {
        id: 2,
        name: 'api.example.com',
        url: 'https://api.example.com',
        type: 'HTTP',
        status: 'up',
        uptime: 99.9,
        responseTime: 234,
        lastCheck: new Date(Date.now() - 2 * 60 * 1000),
        interval: 300,
        createdAt: new Date('2024-01-10'),
        isActive: true
      },
      {
        id: 3,
        name: 'database.server.com',
        url: 'database.server.com:5432',
        type: 'PORT',
        status: 'paused',
        uptime: 95.2,
        responseTime: 0,
        lastCheck: null,
        interval: 60,
        createdAt: new Date('2024-01-12'),
        isActive: false
      }
    ];
  },

  async createMonitor(monitorData) {
    // TODO: Replace with real API call
    // const response = await fetch(`${this.baseURL}/monitors`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(monitorData)
    // });
    // return response.json();

    await new Promise(resolve => setTimeout(resolve, 1000));
    return { 
      id: Date.now(), 
      ...monitorData, 
      status: 'pending', 
      uptime: 0,
      responseTime: 0,
      lastCheck: null,
      createdAt: new Date(),
      isActive: true
    };
  },

  async updateMonitor(id, updates) {
    // TODO: Replace with real API call
    // const response = await fetch(`${this.baseURL}/monitors/${id}`, {
    //   method: 'PUT',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(updates)
    // });
    // return response.json();

    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
  },

  async deleteMonitor(id) {
    // TODO: Replace with real API call
    // const response = await fetch(`${this.baseURL}/monitors/${id}`, {
    //   method: 'DELETE'
    // });
    // return response.json();

    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
  },

  async toggleMonitor(id, isActive) {
    // TODO: Replace with real API call
    // const response = await fetch(`${this.baseURL}/monitors/${id}/toggle`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ isActive })
    // });
    // return response.json();

    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
  },

  async getStats() {
    // TODO: Replace with real API call
    // const response = await fetch(`${this.baseURL}/stats`);
    // return response.json();

    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      totalMonitors: 3,
      upMonitors: 2,
      downMonitors: 0,
      pausedMonitors: 1,
      overallUptime: 98.4,
      incidents24h: 0,
      daysWithoutIncidents: 1,
      affectedMonitors: 0
    };
  },

  async getIncidents() {
    // TODO: Replace with real API call
    await new Promise(resolve => setTimeout(resolve, 300));
    return [];
  },

  async getStatusPages() {
    // TODO: Replace with real API call
    await new Promise(resolve => setTimeout(resolve, 300));
    return [];
  }
};