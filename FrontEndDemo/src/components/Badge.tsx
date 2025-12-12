interface BadgeProps {
  children: React.ReactNode;
  variant: 'active' | 'inactive' | 'warning' | 'error';
}

export function Badge({ children, variant }: BadgeProps) {
  const variants = {
    active: 'bg-[#00C853] text-white',
    inactive: 'bg-gray-400 text-white',
    warning: 'bg-[#FF9800] text-white',
    error: 'bg-[#F44336] text-white'
  };
  
  return (
    <span className={`px-3 py-1 rounded text-xs ${variants[variant]}`}>
      {children}
    </span>
  );
}
