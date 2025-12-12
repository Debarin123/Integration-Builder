import { Search, Edit2, Trash2, RefreshCw } from 'lucide-react';
import { useState } from 'react';

interface Integration {
  id: string;
  name: string;
  status: 'Active' | 'Inactive';
  lastSynced: string;
}

const mockIntegrations: Integration[] = [
  { id: '1', name: 'Salesforce Sync', status: 'Active', lastSynced: '2 hours ago' },
  { id: '2', name: 'HubSpot Integration', status: 'Active', lastSynced: '5 hours ago' },
  { id: '3', name: 'Slack Notifications', status: 'Inactive', lastSynced: '2 days ago' },
  { id: '4', name: 'Google Workspace', status: 'Active', lastSynced: '1 hour ago' },
  { id: '5', name: 'Zendesk Support', status: 'Inactive', lastSynced: '3 days ago' },
];

export function Sidebar() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIntegrations = mockIntegrations.filter(integration =>
    integration.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside className="w-60 bg-white border-r border-gray-200 h-[calc(100vh-64px)] overflow-y-auto">
      <div className="p-4">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search integrations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
          />
        </div>

        <div className="space-y-3">
          {filteredIntegrations.map((integration) => (
            <div
              key={integration.id}
              className="p-3 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-[#212121]">{integration.name}</h3>
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    integration.status === 'Active'
                      ? 'bg-[#00C853] text-white'
                      : 'bg-gray-300 text-gray-700'
                  }`}
                >
                  {integration.status}
                </span>
              </div>

              <p className="text-gray-500 text-xs mb-3">
                Last synced: {integration.lastSynced}
              </p>

              <div className="flex items-center gap-2">
                <button
                  className="flex-1 p-1.5 rounded hover:bg-gray-100 transition-colors"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4 text-gray-600 mx-auto" />
                </button>
                <button
                  className="flex-1 p-1.5 rounded hover:bg-gray-100 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 text-[#F44336] mx-auto" />
                </button>
                <button
                  className="flex-1 p-1.5 rounded hover:bg-gray-100 transition-colors"
                  title="Sync"
                >
                  <RefreshCw className="w-4 h-4 text-[#0066FF] mx-auto" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
