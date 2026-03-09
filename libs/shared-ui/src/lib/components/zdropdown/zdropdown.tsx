import { Fragment, useState, useEffect } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';
import classNames from 'classnames';

interface IOption {
  key: string | number | boolean;
  value: any;
}

interface ZCustomDropdownProps {
  label: string;
  options: IOption[];
  value?: IOption | null;
  onChange?: (selected: IOption) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  required?: boolean;
  autoFocus?: boolean;
}

export function ZDropdown({
  label,
  options,
  value = null,
  onChange,
  placeholder = 'Select an option',
  disabled = false,
  error,
  required = false,
  autoFocus = false,
}: ZCustomDropdownProps) {
  const [selected, setSelected] = useState<IOption | null>(null);

  useEffect(() => {
    setSelected(value);
  }, [value]);

  const handleChange = (option: IOption) => {
    setSelected(option);
    onChange?.(option);
  };

  return (
    <div className="flex flex-col w-full">
      <label className="text-xs  text-gray-700 dark:text-gray-300 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <Listbox value={selected} onChange={handleChange} disabled={disabled}>
        <div className="relative">
          <Listbox.Button
            className={classNames(
              'relative w-full  rounded-md border py-2 pl-3 pr-10 text-left sm:text-sm',
              'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600',
              'text-gray-900 dark:text-gray-100',
              'focus:outline-none focus:ring-2 focus:ring-blue-400',
              disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
              error
                ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400'
            )}
            autoFocus={autoFocus}
          >
            <span className="block truncate">
              {selected?.value || placeholder}
            </span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronUpDownIcon className="h-5 w-5 text-gray-400" />
            </span>
          </Listbox.Button>

          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white dark:bg-gray-800 py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
              {options.map((option) => (
                <Listbox.Option
                  key={option.value}
                  className={({ active }) =>
                    `relative cursor-pointer select-none py-2 px-4 ${
                      active
                        ? 'bg-brand text-white'
                        : 'text-gray-900 dark:text-gray-100'
                    }`
                  }
                  value={option}
                >
                  {({ selected }) => (
                    <>
                      <span
                        className={classNames(
                          'block break-words whitespace-normal',
                          selected ? 'font-bold ' : 'font-normal'
                        )}
                      >
                        {insertLineBreaks(option.value)}
                      </span>
                      {selected && (
                        <span className="absolute inset-y-0 right-3 flex items-center text-while (condition) {
                          
                        }">
                          <CheckIcon className="w-4 h-4" />
                        </span>
                      )}
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
      <p className="mt-1 text-xs text-red-500">{error} &nbsp;</p>
    </div>
  );
}

function insertLineBreaks(text: string): string {
  const words = text.split(' ');
  let line = '';
  const lines: string[] = []; // ✅ Explicit type annotation

  for (const word of words) {
    if ((line + ' ' + word).trim().length > 40) {
      lines.push(line.trim());
      line = word;
    } else {
      line += ' ' + word;
    }
  }

  if (line) lines.push(line.trim());

  return lines.join('\n'); // line breaks appear because `white-space: pre-wrap` or `whitespace-pre-line`
}
