import { useState } from 'react';
import { User } from 'lucide-react';
import { Dashboard } from './screens/Dashboard';
import { ApiDocumentation } from './screens/ApiDocumentation';
import { Configuration } from './screens/Configuration';
import { SandboxTesting } from './screens/SandboxTesting';
import { ProductionDeployment } from './screens/ProductionDeployment';
import { IntegrationDetail } from './screens/IntegrationDetail';

type Screen = 
  | 'dashboard'
  | 'api-documentation'
  | 'configuration'
  | 'sandbox-testing'
  | 'production-deployment'
  | 'integration-detail';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [integrationData, setIntegrationData] = useState<any>({});

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard onCreateNew={() => setCurrentScreen('api-documentation')} />;
      
      case 'api-documentation':
        return (
          <ApiDocumentation
            onBack={() => setCurrentScreen('dashboard')}
            onContinue={(data) => {
              setIntegrationData({ ...integrationData, ...data });
              setCurrentScreen('configuration');
            }}
          />
        );
      
      case 'configuration':
        return (
          <Configuration
            onBack={() => setCurrentScreen('api-documentation')}
            onContinue={() => setCurrentScreen('sandbox-testing')}
          />
        );
      
      case 'sandbox-testing':
        return (
          <SandboxTesting
            onBack={() => setCurrentScreen('configuration')}
            onDeploy={() => setCurrentScreen('production-deployment')}
          />
        );
      
      case 'production-deployment':
        return (
          <ProductionDeployment
            onBack={() => setCurrentScreen('sandbox-testing')}
            onComplete={() => setCurrentScreen('integration-detail')}
          />
        );
      
      case 'integration-detail':
        return <IntegrationDetail onBack={() => setCurrentScreen('dashboard')} />;
      
      default:
        return <Dashboard onCreateNew={() => setCurrentScreen('api-documentation')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header - Only show on Dashboard and Integration Detail */}
      {(currentScreen === 'dashboard' || currentScreen === 'integration-detail') && (
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-8">
            <h1 className="text-[#0066FF]">CloudEagle Integration Builder</h1>
            {currentScreen === 'dashboard' && (
              <nav className="flex gap-6">
                <a href="#" className="text-[#212121] hover:text-[#0066FF] transition-colors">
                  Dashboard
                </a>
                <a href="#" className="text-gray-500 hover:text-[#0066FF] transition-colors">
                  Integrations
                </a>
                <a href="#" className="text-gray-500 hover:text-[#0066FF] transition-colors">
                  Settings
                </a>
              </nav>
            )}
          </div>
          <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </button>
        </header>
      )}

      {renderScreen()}
    </div>
  );
}
