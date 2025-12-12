import { ReactNode } from 'react';

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  icon?: ReactNode;
  error?: string;
  disabled?: boolean;
  type?: string;
}

export function Input({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  icon, 
  error,
  disabled = false,
  type = 'text'
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-[#212121]">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full h-12 px-3 ${icon ? 'pl-10' : ''} border rounded ${
            error 
              ? 'border-[#F44336] focus:ring-[#F44336]' 
              : 'border-[#E0E0E0] focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]'
          } focus:outline-none transition-all disabled:bg-gray-100`}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-[#F44336]">{error}</p>
      )}
    </div>
  );
}
