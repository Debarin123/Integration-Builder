import { ArrowLeft, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ProgressIndicator } from '../components/ProgressIndicator';

interface ProductionDeploymentProps {
  onBack: () => void;
  onComplete: () => void;
}

export function ProductionDeployment({ onBack, onComplete }: ProductionDeploymentProps) {
  const [environment, setEnvironment] = useState('production');
  const [confirmed, setConfirmed] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentProgress, setDeploymentProgress] = useState(0);
  const [deploymentComplete, setDeploymentComplete] = useState(false);
  const [currentStep, setCurrentStep] = useState('');

  const handleDeploy = () => {
    setIsDeploying(true);
    setDeploymentProgress(0);

    const steps = [
      { label: 'Validating configuration...', duration: 1000 },
      { label: 'Deploying integration...', duration: 2000 },
      { label: 'Running initial sync...', duration: 2000 },
    ];

    let progress = 0;
    let stepIndex = 0;

    const runStep = () => {
      if (stepIndex < steps.length) {
        setCurrentStep(steps[stepIndex].label);
        
        setTimeout(() => {
          progress += 33.33;
          setDeploymentProgress(Math.min(progress, 100));
          stepIndex++;
          runStep();
        }, steps[stepIndex].duration);
      } else {
        setDeploymentProgress(100);
        setCurrentStep('✅ Deployment successful!');
        setTimeout(() => {
          setIsDeploying(false);
          setDeploymentComplete(true);
        }, 500);
      }
    };

    runStep();
  };

  if (deploymentComplete) {
    return (
      <div className="min-h-screen bg-[#F5F5F5]">
        <header className="bg-white border-b border-[#E0E0E0] h-16 flex items-center justify-between px-6">
          <h2>Deploy Integration</h2>
          <ProgressIndicator currentStep={4} totalSteps={4} />
        </header>

        <main className="flex items-center justify-center p-8 min-h-[calc(100vh-64px)]">
          <Card className="max-w-[600px] w-full text-center">
            <CheckCircle className="w-16 h-16 text-[#00C853] mx-auto mb-4" />
            <h2 className="mb-2">Integration Deployed Successfully!</h2>
            <p className="text-[#757575] mb-6">Integration ID: INT-12345</p>

            <div className="bg-[#F5F5F5] rounded-lg p-6 mb-6 text-left">
              <h3 className="mb-3">Next Steps</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#0066FF] rounded-full"></span>
                  <span>View Integration Dashboard</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#0066FF] rounded-full"></span>
                  <span>Configure Monitoring</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#0066FF] rounded-full"></span>
                  <span>Set Up Webhooks</span>
                </li>
              </ul>
            </div>

            <Button fullWidth onClick={onComplete}>
              Go to Dashboard
            </Button>
          </Card>
        </main>
      </div>
    );
  }

  if (isDeploying) {
    return (
      <div className="min-h-screen bg-[#F5F5F5]">
        <header className="bg-white border-b border-[#E0E0E0] h-16 flex items-center justify-between px-6">
          <h2>Deploy Integration</h2>
          <ProgressIndicator currentStep={4} totalSteps={4} />
        </header>

        <main className="flex items-center justify-center p-8 min-h-[calc(100vh-64px)]">
          <Card className="max-w-[600px] w-full">
            <div className="text-center mb-6">
              <Loader2 className="w-16 h-16 text-[#0066FF] animate-spin mx-auto mb-4" />
              <h3 className="mb-2">Deploying to Production</h3>
              <p className="text-[#757575]">{currentStep}</p>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-[#0066FF] h-3 rounded-full transition-all duration-500"
                style={{ width: `${deploymentProgress}%` }}
              />
            </div>
            <p className="text-center text-sm text-[#757575] mt-2">
              {Math.round(deploymentProgress)}%
            </p>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <header className="bg-white border-b border-[#E0E0E0] h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2>Deploy Integration</h2>
        </div>
        <ProgressIndicator currentStep={4} totalSteps={4} />
      </header>

      <main className="flex items-center justify-center p-8 min-h-[calc(100vh-64px)]">
        <Card className="max-w-[600px] w-full">
          <div className="text-center mb-6">
            <AlertTriangle className="w-16 h-16 text-[#FF9800] mx-auto mb-4" />
            <h2 className="mb-2">Deploy to Production?</h2>
            <p className="text-[#757575]">
              This will make live API calls to your production environment. 
              Are you sure you want to continue?
            </p>
          </div>

          {/* Environment Selector */}
          <div className="mb-6">
            <h3 className="mb-3">Select Environment</h3>
            <div className="space-y-2">
              {['production', 'staging', 'development'].map(env => (
                <label 
                  key={env}
                  className="flex items-center gap-3 p-3 border-2 border-[#E0E0E0] rounded-lg cursor-pointer hover:border-[#0066FF] transition-colors"
                >
                  <input
                    type="radio"
                    name="environment"
                    value={env}
                    checked={environment === env}
                    onChange={(e) => setEnvironment(e.target.value)}
                    className="w-4 h-4"
                  />
                  <span className="capitalize text-[#212121]">{env}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Configuration Summary */}
          <div className="bg-[#F5F5F5] rounded-lg p-4 mb-6">
            <h3 className="mb-3">Configuration Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-[#757575]">Integration:</span>
                <span className="text-[#212121]">Calendly</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#757575]">Endpoints:</span>
                <span className="text-[#212121]">3 selected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#757575]">Rate Limit:</span>
                <span className="text-[#212121]">100 requests/hour</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#757575]">Estimated Users:</span>
                <span className="text-[#212121]">~500</span>
              </div>
            </div>
          </div>

          {/* Confirmation Checkbox */}
          <label className="flex items-start gap-3 p-4 border border-[#E0E0E0] rounded-lg cursor-pointer mb-6">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-1 w-4 h-4"
            />
            <span className="text-sm text-[#212121]">
              I understand this will make live API calls and I have tested in sandbox
            </span>
          </label>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button 
              variant="secondary" 
              onClick={onBack}
              fullWidth
            >
              Cancel
            </Button>
            <Button 
              variant="danger"
              onClick={handleDeploy}
              disabled={!confirmed}
              fullWidth
            >
              Deploy to Production
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
