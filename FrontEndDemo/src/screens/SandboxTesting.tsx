import { ArrowLeft, CheckCircle, AlertTriangle, XCircle, Play, Download, Copy } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { ProgressIndicator } from '../components/ProgressIndicator';

interface SandboxTestingProps {
  onBack: () => void;
  onDeploy: () => void;
}

export function SandboxTesting({ onBack, onDeploy }: SandboxTestingProps) {
  const [activeTab, setActiveTab] = useState<'connection' | 'sample' | 'errors'>('connection');
  const [codeTab, setCodeTab] = useState<'code' | 'results'>('code');
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'success' | 'failed'>('idle');
  const [sampleData, setSampleData] = useState<any>(null);
  const [allTestsPassed, setAllTestsPassed] = useState(false);

  const testChecklist = [
    { id: '1', label: 'Connection test passed', completed: true },
    { id: '2', label: 'Authentication verified', completed: true },
    { id: '3', label: 'Sample data retrieved', completed: true },
    { id: '4', label: 'Error handling tested', completed: false },
    { id: '5', label: 'Rate limiting configured', completed: false },
  ];

  const handleTestConnection = () => {
    setTimeout(() => {
      setConnectionStatus('success');
    }, 1000);
  };

  const handleFetchSampleData = () => {
    setSampleData({
      users: [
        { id: '1', name: 'John Doe', email: 'john@example.com' },
        { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
      ]
    });
  };

  const sampleCode = `// Generated integration code
const calendly = new CalendlyIntegration({
  apiKey: process.env.CALENDLY_API_KEY,
  baseUrl: 'https://api.calendly.com'
});

// Fetch users
const users = await calendly.getUsers();
console.log('Users:', users);`;

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <header className="bg-white border-b border-[#E0E0E0] h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2>Test Integration</h2>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="warning">Sandbox Mode</Badge>
          <ProgressIndicator currentStep={3} totalSteps={4} />
        </div>
      </header>

      {/* Split View */}
      <div className="flex h-[calc(100vh-64px-64px)]">
        {/* Left Panel - Test Console */}
        <div className="flex-1 bg-white border-r border-[#E0E0E0] flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-[#E0E0E0]">
            {['connection', 'sample', 'errors'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-3 transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-[#0066FF] text-[#0066FF]'
                    : 'text-gray-600 hover:text-[#0066FF]'
                }`}
              >
                {tab === 'connection' && 'Connection'}
                {tab === 'sample' && 'Sample Data'}
                {tab === 'errors' && 'Errors'}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === 'connection' && (
              <div>
                <Button 
                  onClick={handleTestConnection}
                  className="mb-6"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Test Connection
                </Button>

                {connectionStatus === 'success' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-[#00C853]" />
                      <div>
                        <p className="text-[#212121]">Connected</p>
                        <p className="text-sm text-gray-600">API connection successful</p>
                      </div>
                    </div>

                    <div className="bg-[#F5F5F5] rounded-lg p-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Response Time</p>
                          <p className="text-[#212121]">234ms</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Last Tested</p>
                          <p className="text-[#212121]">Just now</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {connectionStatus === 'failed' && (
                  <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <XCircle className="w-6 h-6 text-[#F44336]" />
                    <div>
                      <p className="text-[#212121]">Connection Failed</p>
                      <p className="text-sm text-gray-600">Unable to connect to API</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'sample' && (
              <div>
                <Button 
                  onClick={handleFetchSampleData}
                  className="mb-6"
                >
                  Fetch Sample Data
                </Button>

                {sampleData && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm text-gray-600">
                        Showing 1-{sampleData.users.length} of {sampleData.users.length}
                      </p>
                      <Button variant="secondary">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                    </div>

                    <div className="bg-[#1e1e1e] rounded-lg p-4 overflow-auto">
                      <pre className="text-xs text-gray-300 font-mono">
                        {JSON.stringify(sampleData, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'errors' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 bg-[#0066FF] text-white rounded text-sm">
                      All
                    </button>
                    <button className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200">
                      Warnings
                    </button>
                    <button className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200">
                      Errors
                    </button>
                  </div>
                  <Button variant="secondary">Clear Log</Button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <AlertTriangle className="w-5 h-5 text-[#FF9800] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-[#212121]">Rate limit warning</p>
                      <p className="text-xs text-gray-600">You are approaching your rate limit (85/100)</p>
                      <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Code & Results */}
        <div className="w-1/2 bg-white flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-[#E0E0E0]">
            {['code', 'results'].map(tab => (
              <button
                key={tab}
                onClick={() => setCodeTab(tab as any)}
                className={`px-6 py-3 transition-colors ${
                  codeTab === tab
                    ? 'border-b-2 border-[#0066FF] text-[#0066FF]'
                    : 'text-gray-600 hover:text-[#0066FF]'
                }`}
              >
                {tab === 'code' ? 'Generated Code' : 'Test Results'}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {codeTab === 'code' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <select className="px-3 py-2 border border-[#E0E0E0] rounded text-sm">
                    <option>JavaScript</option>
                    <option>Python</option>
                    <option>Java</option>
                  </select>
                  <div className="flex gap-2">
                    <Button variant="secondary">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button variant="secondary">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                <div className="bg-[#1e1e1e] rounded-lg p-4 overflow-auto">
                  <pre className="text-sm text-gray-300 font-mono">
                    {sampleCode}
                  </pre>
                </div>
              </div>
            )}

            {codeTab === 'results' && (
              <div>
                <h3 className="mb-4">Test Checklist</h3>
                <div className="space-y-3 mb-6">
                  {testChecklist.map(test => (
                    <div key={test.id} className="flex items-center gap-3">
                      {test.completed ? (
                        <CheckCircle className="w-5 h-5 text-[#00C853]" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                      )}
                      <span className={test.completed ? 'text-[#212121]' : 'text-gray-500'}>
                        {test.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-[#F5F5F5] rounded-lg p-4">
                  <h3 className="mb-3">Performance Metrics</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Avg Response Time</span>
                      <span className="text-[#212121]">234ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Success Rate</span>
                      <span className="text-[#212121]">100%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Data Points</span>
                      <span className="text-[#212121]">50</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="h-16 bg-white border-t border-[#E0E0E0] flex items-center justify-between px-6">
        <div className="flex items-center gap-2 text-[#FF9800]">
          <AlertTriangle className="w-5 h-5" />
          <span className="text-sm">All tests must pass before deploying to production</span>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Play className="w-4 h-4 mr-2" />
            Run in Sandbox
          </Button>
          <Button 
            onClick={onDeploy}
            disabled={!allTestsPassed}
          >
            Deploy to Production
          </Button>
        </div>
      </div>
    </div>
  );
}
