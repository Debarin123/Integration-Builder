interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
}

export function StatsCard({ title, value, icon }: StatsCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 mb-2">{title}</p>
          <p className="text-[#212121] text-3xl">{value}</p>
        </div>
        {icon && (
          <div className="w-12 h-12 rounded-full bg-[#0066FF]/10 flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
