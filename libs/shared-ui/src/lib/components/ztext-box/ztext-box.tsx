// import React from 'react';

// interface TextFieldProps {
//   label: string;
//   name?: string;
//   type?: string;
//   placeholder?: string;
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   error?: string;
//   required?: boolean;
//   autoFocus?: boolean;
//   disabled?: boolean;
// }

// export const ZTextBox: React.FC<TextFieldProps> = ({
//   label,
//   name,
//   type = 'text',
//   placeholder,
//   value,
//   onChange,
//   error,
//   required = false,
//   autoFocus = false,
//   disabled = false,
// }) => {
//   return (
//     <div className="flex flex-col w-full">
//       <label
//         htmlFor={name}
//         className="text-xs  text-gray-700 dark:text-gray-300"
//       >
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>
//       <input
//         autoFocus={autoFocus}
//         id={name}
//         name={name}
//         type={type}
//         placeholder={placeholder}
//         value={value}
//         disabled={disabled}
//         onChange={onChange}
//         className={`mt-1 px-4 py-2 text-sm rounded-lg border ${
//           error
//             ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
//             : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400'
//         } bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 outline-none transition ${
//           disabled && 'opacity-50 cursor-not-allowed'
//         }`}
//       />
//       <p className=" mt-1 text-xs text-red-500">{error} &nbsp;</p>
//     </div>
//   );
// };

import React, { useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

interface TextFieldProps {
  label?: string;
  name?: string;
  type?: string;
  placeholder?: string;
  value?: string|number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  autoFocus?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  register?: any;
}

export const ZTextBox: React.FC<TextFieldProps> = ({
  label = '',
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  autoFocus = false,
  disabled = false,
  icon,
  register,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === 'password' ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="flex flex-col w-full relative">
      <label
        htmlFor={name}
        className="text-xs text-gray-700 dark:text-gray-300 mb-1"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="relative w-full">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            {icon}
          </div>
        )}

        <input
          autoFocus={autoFocus}
          id={name}
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          {...(register
            ? register(name)
            : {
                value,
                onChange,
                name,
              })}
          className={`w-full px-4 py-2 text-sm rounded-lg border bg-white dark:bg-gray-800
    text-gray-900 dark:text-gray-100 outline-none transition
    ${
      error
        ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
        : 'border-gray-300 focus:ring-1 focus:ring-brand/100 focus:border-brand/100'
    }
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${icon ? 'pl-10' : ''}
    ${type === 'password' ? 'pr-10' : ''}
  `}
        />

        {type === 'password' && (
          <div
            className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-gray-500 hover:text-brand transition"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
          </div>
        )}
      </div>

      <p className="mt-1 text-[10px] text-red-500">{error || '\u00A0'}</p>
    </div>
  );
};
