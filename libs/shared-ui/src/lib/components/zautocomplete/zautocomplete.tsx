import { Fragment, useEffect, useState } from 'react';
import { Combobox, Transition } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';
import classNames from 'classnames';

interface IOption {
  key: string | number | boolean;
  value: any;
}

interface ZCustomAutocompleteProps {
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

export function ZAutocomplete({
  label,
  options,
  value = null,
  onChange,
  placeholder = '',
  disabled = false,
  error,
  required = false,
  autoFocus = false,
}: ZCustomAutocompleteProps) {
  const [selected, setSelected] = useState<IOption | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelected(value);
  }, [value]);

  const filteredOptions =
    query === ''
      ? options
      : options.filter((option) =>
          String(option.value).toLowerCase().includes(query.toLowerCase())
        );

  const handleChange = (option: IOption) => {
    setSelected(option);
    onChange?.(option);
  };

  return (
    <div className="flex flex-col w-full">
      <label className="text-xs text-gray-700 dark:text-gray-300 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <Combobox value={selected} onChange={handleChange} disabled={disabled}>
        <div className="relative">
          {/* INPUT */}
          <div
            className={classNames(
              'relative w-full rounded-md border bg-white dark:bg-gray-800',
              'border-gray-300 dark:border-gray-600',
              'focus-within:ring-2 focus-within:ring-blue-400',
              error &&
                'border-red-500 focus-within:ring-red-500 focus-within:border-red-500',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <Combobox.Input
              autoFocus={autoFocus}
              className={classNames(
                'w-full border-none py-2 pl-3 pr-10 text-sm',
                'bg-transparent text-gray-900 dark:text-gray-100',
                'focus:outline-none'
              )}
              displayValue={(option?: IOption | null) =>
                option?.value ? String(option.value) : ''
              }
              onChange={(e) => setQuery(e.target.value ?? '')}
              placeholder={placeholder}
            />

            <Combobox.Button className="absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronUpDownIcon className="h-5 w-5 text-gray-400" />
            </Combobox.Button>
          </div>

          {/* OPTIONS */}
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Combobox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white dark:bg-gray-800 py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
              {filteredOptions.length === 0 ? (
                <div className="cursor-default select-none px-4 py-2 text-gray-500">
                  No results found
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <Combobox.Option
                    key={option.key}
                    value={option}
                    className={({ active }) =>
                      classNames(
                        'relative cursor-pointer select-none py-2 px-4',
                        active
                          ? 'bg-brand text-white'
                          : 'text-gray-900 dark:text-gray-100'
                      )
                    }
                  >
                    {({ selected }) => (
                      <>
                        <span
                          className={classNames(
                            'block whitespace-pre-line break-words',
                            selected ? 'font-semibold' : 'font-normal'
                          )}
                        >
                          {insertLineBreaks(String(option.value))}
                        </span>

                        {selected && (
                          <span className="absolute inset-y-0 right-3 flex items-center">
                            <CheckIcon className="w-4 h-4" />
                          </span>
                        )}
                      </>
                    )}
                  </Combobox.Option>
                ))
              )}
            </Combobox.Options>
          </Transition>
        </div>
      </Combobox>

      <p className="mt-1 text-xs text-red-500">{error}&nbsp;</p>
    </div>
  );
}

/* ---------- Helpers ---------- */

function insertLineBreaks(text: string): string {
  const words = text.split(' ');
  let line = '';
  const lines: string[] = [];

  for (const word of words) {
    if ((line + ' ' + word).trim().length > 40) {
      lines.push(line.trim());
      line = word;
    } else {
      line += ' ' + word;
    }
  }

  if (line) lines.push(line.trim());
  return lines.join('\n');
}
