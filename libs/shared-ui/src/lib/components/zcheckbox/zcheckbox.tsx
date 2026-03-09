import React from 'react';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export const ZCheckbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
  error,
  required = false,
  disabled = false,
}) => {
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        style={{
          width: '0.9rem',
          height: '0.9rem',
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
        className=" text-blue-600 bg-gray-100 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
      />
      <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {error && <p className="ml-2 text-sm text-red-500">{error}</p>}
    </div>
  );
};
