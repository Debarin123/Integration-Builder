import { ArrowLeft, Search, ChevronRight, ChevronDown, Edit2, Trash2, Save, Copy, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ProgressIndicator } from '../components/ProgressIndicator';

interface ConfigurationProps {
  onBack: () => void;
  onContinue: () => void;
}

interface Endpoint {
  id: string;
  name: string;
  path: string;
  method: string;
  category: string;
}

interface FieldMapping {
  id: string;
  apiField: string;
  internalField: string;
  dataType: string;
}

const mockEndpoints: Endpoint[] = [
  { id: '1', name: 'List Users', path: '/users', method: 'GET', category: 'Users' },
  { id: '2', name: 'Get User', path: '/users/{id}', method: 'GET', category: 'Users' },
  { id: '3', name: 'List Events', path: '/events', method: 'GET', category: 'Events' },
  { id: '4', name: 'Create Event', path: '/events', method: 'POST', category: 'Events' },
];

export function Configuration({ onBack, onContinue }: ConfigurationProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEndpoints, setSelectedEndpoints] = useState(['1']);
  const [expandedCategories, setExpandedCategories] = useState(['Users']);
  const [integrationName, setIntegrationName] = useState('');
  const [authType, setAuthType] = useState('oauth2');
  const [fieldMappings, setFieldMappings] = useState<FieldMapping[]>([
    { id: '1', apiField: 'uri', internalField: 'userId', dataType: 'STRING' },
    { id: '2', apiField: 'name', internalField: 'name', dataType: 'STRING' },
    { id: '3', apiField: 'email', internalField: 'email', dataType: 'STRING' },
  ]);
  const [activeCodeTab, setActiveCodeTab] = useState('java');
  const [paginationEnabled, setPaginationEnabled] = useState(true);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const toggleEndpoint = (id: string) => {
    setSelectedEndpoints(prev =>
      prev.includes(id)
        ? prev.filter(e => e !== id)
        : [...prev, id]
    );
  };

  const categories = Array.from(new Set(mockEndpoints.map(e => e.category)));
  const filteredEndpoints = mockEndpoints.filter(e =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const deleteMapping = (id: string) => {
    setFieldMappings(prev => prev.filter(m => m.id !== id));
  };

  const codeExamples = {
    java: `@Service
public class CalendlyIntegration {
  
  @Autowired
  private RestTemplate restTemplate;
  
  public List<User> getUsers() {
    ResponseEntity<UserResponse> response = 
      restTemplate.exchange(
        "https://api.calendly.com/users",
        HttpMethod.GET,
        createHttpEntity(),
        UserResponse.class
      );
    return response.getBody().getUsers();
  }
}`,
    python: `class CalendlyIntegration:
    
    def __init__(self, api_key):
        self.api_key = api_key
        self.base_url = "https://api.calendly.com"
    
    def get_users(self):
        response = requests.get(
            f"{self.base_url}/users",
            headers=self._get_headers()
        )
        return response.json()["users"]`,
    javascript: `class CalendlyIntegration {
  
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.calendly.com';
  }
  
  async getUsers() {
    const response = await fetch(
      \`\${this.baseUrl}/users\`,
      { headers: this._getHeaders() }
    );
    return response.json();
  }
}`
  };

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
          <h2>Configure Integration</h2>
        </div>
        <div className="flex items-center gap-4">
          <ProgressIndicator currentStep={2} totalSteps={4} />
          <Button variant="secondary">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        </div>
      </header>

      {/* Three-Column Layout */}
      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Panel - Endpoints */}
        <aside className="w-[300px] bg-white border-r border-[#E0E0E0] overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3>API Endpoints</h3>
              <span className="bg-[#0066FF] text-white text-xs px-2 py-1 rounded-full">
                {selectedEndpoints.length}
              </span>
            </div>
            
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search endpoints..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-[#E0E0E0] rounded focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              />
            </div>

            <div className="space-y-2">
              {categories.map(category => (
                <div key={category}>
                  <button
                    onClick={() => toggleCategory(category)}
                    className="w-full flex items-center gap-2 p-2 hover:bg-gray-50 rounded"
                  >
                    {expandedCategories.includes(category) ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                    <span>📁 {category}</span>
                  </button>
                  
                  {expandedCategories.includes(category) && (
                    <div className="ml-6 space-y-1">
                      {filteredEndpoints
                        .filter(e => e.category === category)
                        .map(endpoint => (
                          <label
                            key={endpoint.id}
                            className="flex items-start gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={selectedEndpoints.includes(endpoint.id)}
                              onChange={() => toggleEndpoint(endpoint.id)}
                              className="mt-1"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className={`text-xs px-1.5 py-0.5 rounded ${
                                  endpoint.method === 'GET' 
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-green-100 text-green-700'
                                }`}>
                                  {endpoint.method}
                                </span>
                                <span className="text-xs">{endpoint.path}</span>
                              </div>
                              <p className="text-xs text-gray-600 mt-1">{endpoint.name}</p>
                            </div>
                          </label>
                        ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center Panel - Configuration */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Integration Details */}
            <div className="bg-white rounded-lg p-6 shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
              <h3 className="mb-4">Integration Details</h3>
              <div className="space-y-4">
                <Input
                  label="Integration Name"
                  placeholder="e.g., Calendly User Sync"
                  value={integrationName}
                  onChange={setIntegrationName}
                />
                <Input
                  label="Base URL"
                  value="https://api.calendly.com"
                  onChange={() => {}}
                  disabled
                />
              </div>
            </div>

            {/* Authentication */}
            <div className="bg-white rounded-lg p-6 shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
              <h3 className="mb-4">Authentication</h3>
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-[#212121]">Auth Type</label>
                  <select
                    value={authType}
                    onChange={(e) => setAuthType(e.target.value)}
                    className="w-full h-12 px-3 border border-[#E0E0E0] rounded focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  >
                    <option value="oauth2">OAuth 2.0</option>
                    <option value="apikey">API Key</option>
                    <option value="bearer">Bearer Token</option>
                    <option value="basic">Basic Auth</option>
                  </select>
                </div>
                <Input
                  label="API Key"
                  placeholder="Enter your API key"
                  value=""
                  onChange={() => {}}
                  type="password"
                />
                <Button variant="secondary">Test Connection</Button>
              </div>
            </div>

            {/* Field Mapping */}
            <div className="bg-white rounded-lg p-6 shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="mb-1">Endpoint Configuration</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">GET</span>
                    <span className="text-sm text-gray-600">/users</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="mb-3">Field Mapping</h3>
                <div className="border border-[#E0E0E0] rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm">API Field</th>
                        <th className="px-4 py-3 text-left text-sm">Internal Field</th>
                        <th className="px-4 py-3 text-left text-sm">Data Type</th>
                        <th className="px-4 py-3 text-left text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fieldMappings.map(mapping => (
                        <tr key={mapping.id} className="border-t border-[#E0E0E0]">
                          <td className="px-4 py-3">{mapping.apiField}</td>
                          <td className="px-4 py-3">{mapping.internalField}</td>
                          <td className="px-4 py-3">{mapping.dataType}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Edit2 className="w-4 h-4 text-gray-600" />
                              </button>
                              <button 
                                onClick={() => deleteMapping(mapping.id)}
                                className="p-1 hover:bg-gray-100 rounded"
                              >
                                <Trash2 className="w-4 h-4 text-[#F44336]" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      <tr className="border-t border-[#E0E0E0]">
                        <td colSpan={4} className="px-4 py-3">
                          <button className="text-[#0066FF] text-sm hover:underline">
                            + Add Mapping
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination Settings */}
              <div className="mt-6">
                <label className="flex items-center gap-2 mb-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={paginationEnabled}
                    onChange={(e) => setPaginationEnabled(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-[#212121]">Supports Pagination</span>
                </label>
                {paginationEnabled && (
                  <div className="space-y-3 ml-6">
                    <div>
                      <label className="block mb-2 text-sm text-[#212121]">Pagination Type</label>
                      <select className="w-full h-10 px-3 border border-[#E0E0E0] rounded focus:outline-none focus:ring-2 focus:ring-[#0066FF]">
                        <option>Cursor-based</option>
                        <option>Offset-based</option>
                        <option>Page-based</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <Button fullWidth onClick={onContinue}>
              Continue to Testing
            </Button>
          </div>
        </main>

        {/* Right Panel - Code Preview */}
        <aside className="w-[400px] bg-white border-l border-[#E0E0E0] overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3>Generated Code Preview</h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded">
                  <Copy className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <RefreshCw className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="flex gap-2 mb-4">
              {['java', 'python', 'javascript'].map(lang => (
                <button
                  key={lang}
                  onClick={() => setActiveCodeTab(lang)}
                  className={`px-3 py-1.5 rounded text-sm transition-colors ${
                    activeCodeTab === lang
                      ? 'bg-[#0066FF] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {lang.charAt(0).toUpperCase() + lang.slice(1)}
                </button>
              ))}
            </div>

            <div className="bg-[#1e1e1e] rounded-lg p-4 overflow-x-auto">
              <pre className="text-xs text-gray-300 font-mono">
                {codeExamples[activeCodeTab as keyof typeof codeExamples]}
              </pre>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
