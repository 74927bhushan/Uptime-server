import { useState, useEffect } from 'react';
import { Plus, Globe, Eye, Settings, ExternalLink } from 'lucide-react';
import { apiService } from '../../Services/Apiservice';

export default function StatusPagesScreen() {
  const [statusPages, setStatusPages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatusPages();
  }, []);

  const loadStatusPages = async () => {
    setLoading(true);
    try {
      const statusPagesData = await apiService.getStatusPages();
      setStatusPages(statusPagesData);
    } catch (error) {
      console.error('Error loading status pages:', error);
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
              <div key={i} className="h-32 bg-gray-800 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ml-64 mr-80 p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Status pages.</h1>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Create Status Page</span>
        </button>
      </div>

      {statusPages.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <div className="text-gray-400 text-lg mb-2">No status pages created</div>
          <div className="text-gray-500 text-sm mb-8">
            Create public status pages to keep your users informed about your services
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Public Status Page</h3>
                <p className="text-gray-400 text-sm">
                  Share real-time status updates with your users. Fully customizable 
                  and brandable to match your company.
                </p>
              </div>

              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Subscriber Notifications</h3>
                <p className="text-gray-400 text-sm">
                  Let users subscribe to updates via email, SMS, or webhooks. 
                  Automated notifications during incidents.
                </p>
              </div>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors">
              Create Your First Status Page
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {statusPages.map((page) => (
            <div key={page.id} className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold mb-1">{page.name}</h3>
                  <p className="text-gray-400 text-sm">{page.description}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className={`w-2 h-2 rounded-full ${
                      page.status === 'operational' ? 'bg-green-500' : 
                      page.status === 'degraded' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                    <span className="text-xs text-gray-500 capitalize">{page.status}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    className="text-gray-400 hover:text-white p-2 rounded transition-colors"
                    title="View Page"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button 
                    className="text-gray-400 hover:text-white p-2 rounded transition-colors"
                    title="Settings"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                  <button 
                    className="text-gray-400 hover:text-white p-2 rounded transition-colors"
                    title="Open Public Page"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="border-t border-gray-700 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <span className="text-gray-400">Subscribers: </span>
                    <span className="text-white">{page.subscribers || 0}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Monitors: </span>
                    <span className="text-white">{page.monitors || 0}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Last updated: </span>
                    <span className="text-white">{page.lastUpdated}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}