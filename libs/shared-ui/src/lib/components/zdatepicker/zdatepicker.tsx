import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import dayjs from 'dayjs';

interface Props {
  label?: string;
  value?: string | null;
  onDateChange: (date: string) => void;
  maxDate?: string | null;
  placeholder?: string;
  className?: string;
  error?: string;
  required?: boolean;
  autoFocus?: boolean;
}

export const ZDatePicker: React.FC<Props> = ({
  label = '',
  value = null,
  onDateChange,
  maxDate = null,
  placeholder = 'Select Date',
  error,
  required = false,
  autoFocus = false,
}) => {
  const handleChange = (val: Date | null) => {
    if (val) {
      onDateChange(dayjs(val).format('YYYY-MM-DD'));
    }
  };

  return (
    <div className="flex flex-col w-full">
      <label className="text-xs  text-gray-700 dark:text-gray-300 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <DatePicker
        selected={value ? new Date(value) : null}
        onChange={handleChange}
        className={`react-datepicker-input lg:w-full rounded-lg text-sm ${
          error
            ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
            : 'border-gray-300 focus:ring-1 focus:ring-brand/100 focus:border-brand/100'
        }`}
        showMonthDropdown
        showYearDropdown
        dropdownMode="select"
        shouldCloseOnSelect
        placeholderText={placeholder}
        dateFormat="dd MMM yyyy"
        // maxDate={maxDate ? new Date(maxDate) : undefined}
        autoFocus={autoFocus}
        maxDate={
          new Date(
            new Date().getFullYear() - 18,
            new Date().getMonth(),
            new Date().getDate()
          )
        }
      />
      <p className="mt-1 text-[10px] text-red-500">{error} &nbsp;</p>
    </div>
  );
};
