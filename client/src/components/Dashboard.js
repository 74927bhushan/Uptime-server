// src/components/Dashboard.js
export default function Dashboard() {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
  
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-2xl p-4">
            <h2 className="text-lg font-semibold">Server Status</h2>
            <p className="text-green-600 font-bold">All systems up ✅</p>
          </div>
  
          <div className="bg-white shadow rounded-2xl p-4">
            <h2 className="text-lg font-semibold">Active Users</h2>
            <p className="text-gray-800 text-xl font-bold">1,245</p>
          </div>
  
          <div className="bg-white shadow rounded-2xl p-4">
            <h2 className="text-lg font-semibold">Requests Today</h2>
            <p className="text-gray-800 text-xl font-bold">8,432</p>
          </div>
        </div>
      </div>
    );
  }
  