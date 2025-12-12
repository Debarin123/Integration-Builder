import { ArrowLeft, Link as LinkIcon, Upload, CheckCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { ProgressIndicator } from '../components/ProgressIndicator';

interface ApiDocumentationProps {
  onBack: () => void;
  onContinue: (data: any) => void;
}

export function ApiDocumentation({ onBack, onContinue }: ApiDocumentationProps) {
  const [apiUrl, setApiUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setProgress(0);
    
    // Simulate analysis progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setAnalysisComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleAnalyze();
    }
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
          <h2>Create New Integration</h2>
        </div>
        <ProgressIndicator currentStep={1} totalSteps={4} />
      </header>

      {/* Main Content */}
      <main className="max-w-[800px] mx-auto p-8">
        <div className="mb-8">
          <h2 className="mb-2">Connect Your API</h2>
          <p className="text-[#757575]">Provide your API documentation to get started</p>
        </div>

        <Card className="mb-6">
          <div className="space-y-6">
            {/* URL Input */}
            <div>
              <Input
                label="API Documentation URL"
                placeholder="https://developer.example.com/api-docs"
                value={apiUrl}
                onChange={setApiUrl}
                icon={<LinkIcon className="w-5 h-5 text-gray-400" />}
              />
              <div className="mt-3 flex justify-end">
                <Button 
                  onClick={handleAnalyze}
                  disabled={!apiUrl || isAnalyzing}
                >
                  Analyze
                </Button>
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-[#E0E0E0]"></div>
              <span className="text-[#757575]">OR</span>
              <div className="flex-1 h-px bg-[#E0E0E0]"></div>
            </div>

            {/* File Upload */}
            <div>
              <label className="block mb-2 text-[#212121]">
                Upload API Documentation
              </label>
              <div className="border-2 border-dashed border-[#E0E0E0] rounded-lg h-[200px] flex flex-col items-center justify-center hover:border-[#0066FF] transition-colors cursor-pointer">
                <input 
                  type="file" 
                  accept=".json,.yaml,.yml"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-[#212121] mb-2">
                    Drag & drop OpenAPI/Swagger JSON file here
                  </p>
                  <Button variant="secondary">Browse Files</Button>
                  <p className="text-xs text-[#757575] mt-2">
                    Supported formats: .json, .yaml, .yml
                  </p>
                </label>
              </div>
            </div>
          </div>
        </Card>

        {/* AI Analysis Status */}
        {isAnalyzing && (
          <Card className="mb-6">
            <div className="flex items-center gap-4 mb-4">
              <Loader2 className="w-6 h-6 text-[#0066FF] animate-spin" />
              <p className="text-[#212121]">AI is analyzing your API documentation...</p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-[#0066FF] h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </Card>
        )}

        {/* Analysis Results */}
        {analysisComplete && (
          <Card>
            <div className="flex items-start gap-4 mb-6">
              <CheckCircle className="w-8 h-8 text-[#00C853] flex-shrink-0" />
              <div className="flex-1">
                <h3 className="mb-4">Analysis Complete</h3>
                <div className="bg-[#F5F5F5] rounded-lg p-4 space-y-2">
                  <p className="text-[#212121]">✓ Found <strong>12 endpoints</strong></p>
                  <p className="text-[#212121]">✓ Authentication: <strong>OAuth 2.0</strong></p>
                  <p className="text-[#212121]">✓ Pagination: <strong>Cursor-based</strong></p>
                </div>
              </div>
            </div>
            <Button 
              fullWidth 
              onClick={() => onContinue({ apiUrl, endpoints: 12 })}
            >
              Continue to Configuration
            </Button>
          </Card>
        )}
      </main>
    </div>
  );
}
