import React from 'react';

interface ButtonProps {
  label: string;
  onClick: (e?: any) => void;
  icon?: any;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  loading?: boolean;
  bgColor?: string;
}

export const ZButton: React.FC<ButtonProps> = ({
  label,
  onClick,
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  loading = false,
  bgColor = 'bg-brand',
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`text-sm font-bold flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition
        ${bgColor} text-white  w-full
        ${isDisabled ? ' cursor-not-allowed' : `hover:${bgColor}/90`}
        disabled:bg-brand/40
        disabled:text-white/70
        disabled:shadow-none
        disabled:hover:translate-y-0`}
    >
      {/* Spinner */}
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      )}

      {/* Left Icon */}
      {!loading && Icon && iconPosition === 'left' && (
        <Icon className="w-5 h-5" />
      )}

      {/* Label */}
      <span>{loading ? 'Loading…' : label}</span>

      {/* Right Icon */}
      {!loading && Icon && iconPosition === 'right' && (
        <Icon className="w-5 h-5" />
      )}
    </button>
  );
};
