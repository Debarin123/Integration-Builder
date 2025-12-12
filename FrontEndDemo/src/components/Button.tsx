import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  onClick?: () => void;
  fullWidth?: boolean;
  type?: 'button' | 'submit';
  className?: string;
}

export function Button({ 
  children, 
  variant = 'primary', 
  disabled = false, 
  onClick, 
  fullWidth = false,
  type = 'button',
  className = ''
}: ButtonProps) {
  const baseStyles = 'h-12 px-4 rounded transition-all duration-200 disabled:cursor-not-allowed disabled:bg-gray-400';
  
  const variants = {
    primary: 'bg-[#0066FF] hover:bg-[#0052CC] text-white disabled:hover:bg-gray-400',
    secondary: 'bg-white border-2 border-[#0066FF] text-[#0066FF] hover:bg-blue-50',
    danger: 'bg-[#F44336] hover:bg-[#D32F2F] text-white disabled:hover:bg-gray-400'
  };
  
  const widthStyle = fullWidth ? 'w-full' : '';
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
    >
      {children}
    </button>
  );
}
