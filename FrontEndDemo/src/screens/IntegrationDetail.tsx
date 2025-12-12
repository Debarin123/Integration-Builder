import { Edit2, Pause, Trash2, RefreshCw, Users as UsersIcon, Eye, Settings, FileText } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

interface IntegrationDetailProps {
  onBack: () => void;
}

export function IntegrationDetail({ onBack }: IntegrationDetailProps) {
  // Simple chart visualization without external library
  const chartPoints = [30, 45, 60, 80, 95, 120];
  const maxValue = Math.max(...chartPoints);

  const recentActivity = [
    { timestamp: '2 hours ago', action: 'User Sync', status: 'success', details: '50 users synced' },
    { timestamp: '5 hours ago', action: 'User Sync', status: 'success', details: '48 users synced' },
    { timestamp: '1 day ago', action: 'Configuration Update', status: 'success', details: 'Field mapping updated' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <header className="bg-white border-b border-[#E0E0E0] p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded hover:bg-gray-100 flex items-center justify-center transition-colors"
            >
              ←
            </button>
            <div>
              <h2 className="mb-2">Calendly Integration</h2>
              <Badge variant="active">Active</Badge>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary">
              <Edit2 className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button variant="secondary">
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </Button>
            <Button variant="danger">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#F5F5F5] rounded-lg p-4">
            <p className="text-sm text-[#757575] mb-1">Total Users</p>
            <p className="text-2xl text-[#212121]">1,234</p>
          </div>
          <div className="bg-[#F5F5F5] rounded-lg p-4">
            <p className="text-sm text-[#757575] mb-1">Last Synced</p>
            <p className="text-2xl text-[#212121]">2h ago</p>
          </div>
          <div className="bg-[#F5F5F5] rounded-lg p-4">
            <p className="text-sm text-[#757575] mb-1">Sync Status</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✅</span>
              <span className="text-[#212121]">Success</span>
            </div>
          </div>
          <div className="bg-[#F5F5F5] rounded-lg p-4">
            <p className="text-sm text-[#757575] mb-1">Error Rate</p>
            <p className="text-2xl text-[#212121]">0.2%</p>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="space-y-6">
            {/* Sync History Chart */}
            <Card>
              <h3 className="mb-4">Sync History</h3>
              <div className="h-[300px]">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#0066FF" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#0066FF" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                  <path d={`M0,100 L${chartPoints.map((point, index) => `${index * 16.6667},${100 - (point / maxValue) * 100}`).join(' ')} L100,100 Z`} fill="url(#gradient)" />
                  <path d={`M0,100 L${chartPoints.map((point, index) => `${index * 16.6667},${100 - (point / maxValue) * 100}`).join(' ')} L100,100`} stroke="#0066FF" fill="none" />
                </svg>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card>
              <h3 className="mb-4">Recent Activity</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-[#E0E0E0]">
                    <tr>
                      <th className="text-left py-3 px-4 text-sm text-[#757575]">Timestamp</th>
                      <th className="text-left py-3 px-4 text-sm text-[#757575]">Action</th>
                      <th className="text-left py-3 px-4 text-sm text-[#757575]">Status</th>
                      <th className="text-left py-3 px-4 text-sm text-[#757575]">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivity.map((activity, index) => (
                      <tr key={index} className="border-b border-[#E0E0E0]">
                        <td className="py-3 px-4 text-sm text-[#757575]">{activity.timestamp}</td>
                        <td className="py-3 px-4 text-sm text-[#212121]">{activity.action}</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1 text-sm">
                            <span className="text-[#00C853]">✅</span>
                            <span className="text-[#212121]">Success</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-[#757575]">{activity.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Error Log */}
            <details className="bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
              <summary className="p-6 cursor-pointer hover:bg-gray-50 rounded-lg transition-colors">
                <h3 className="inline">Error Log</h3>
                <span className="ml-2 text-sm text-[#757575]">(No recent errors)</span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-sm text-[#757575]">No errors to display</p>
              </div>
            </details>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-[300px] p-6 bg-white border-l border-[#E0E0E0]">
          <div className="space-y-6">
            {/* Quick Actions */}
            <div>
              <h3 className="mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 p-3 bg-[#0066FF] text-white rounded-lg hover:bg-[#0052CC] transition-colors">
                  <RefreshCw className="w-5 h-5" />
                  <span>Sync Now</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 border border-[#E0E0E0] rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <UsersIcon className="w-5 h-5 text-gray-600" />
                  <span className="text-[#212121]">View Users</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 border border-[#E0E0E0] rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <Settings className="w-5 h-5 text-gray-600" />
                  <span className="text-[#212121]">Edit Configuration</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 border border-[#E0E0E0] rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <FileText className="w-5 h-5 text-gray-600" />
                  <span className="text-[#212121]">View API Logs</span>
                </button>
              </div>
            </div>

            {/* Monitoring */}
            <div>
              <h3 className="mb-3">Monitoring</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#757575]">Rate Limit Usage</span>
                    <span className="text-[#212121]">45/100</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-[#0066FF] h-2 rounded-full" style={{ width: '45%' }} />
                  </div>
                  <p className="text-xs text-[#757575] mt-1">requests/hour</p>
                </div>

                <div className="bg-[#F5F5F5] rounded-lg p-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#757575]">Avg Response Time</span>
                    <span className="text-sm text-[#212121]">234ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#757575]">Error Rate</span>
                    <span className="text-sm text-[#212121]">0.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}