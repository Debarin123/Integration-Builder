import { Plus, Layers, CheckCircle, Users, Clock } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { StatsCard } from '../components/StatsCard';

interface DashboardProps {
  onCreateNew: () => void;
}

export function Dashboard({ onCreateNew }: DashboardProps) {
  return (
    <div className="flex">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-[#212121] mb-6">
              Build integrations in minutes, not days
            </h2>
            
            <button 
              onClick={onCreateNew}
              className="bg-[#0066FF] hover:bg-[#0052CC] text-white px-8 rounded-lg h-[200px] w-full flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl hover:scale-[1.02]"
            >
              <Plus className="w-8 h-8" />
              <span className="text-xl whitespace-nowrap">Create New Integration</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Integrations"
              value={12}
              icon={<Layers className="w-6 h-6 text-[#0066FF]" />}
            />
            <StatsCard
              title="Active Integrations"
              value={8}
              icon={<CheckCircle className="w-6 h-6 text-[#00C853]" />}
            />
            <StatsCard
              title="Users Synced"
              value="1,284"
              icon={<Users className="w-6 h-6 text-[#0066FF]" />}
            />
            <StatsCard
              title="Last Sync"
              value="1h ago"
              icon={<Clock className="w-6 h-6 text-[#FF9800]" />}
            />
          </div>
        </div>
      </main>
    </div>
  );
}