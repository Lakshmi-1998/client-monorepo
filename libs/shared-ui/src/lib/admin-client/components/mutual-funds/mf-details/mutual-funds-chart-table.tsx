'use client';
import { Fragment, useState } from 'react';
import { Menu, Transition } from '@headlessui/react';
import classNames from 'classnames';
import { ChevronIcon, exploreLabels } from '@corpcare/shared-ui';

interface ListDataItem {
  key: string;
  label: string;
}

const listData: ListDataItem[] = [
  { key: 'month_3', label: '3M' },
  { key: 'month_6', label: '6M' },
  { key: 'year_1', label: '1Y' },
  { key: 'year_3', label: '3Y' },
  { key: 'year_5', label: '5Y' },
  { key: 'inception', label: 'Since Inception' },
];

const ChartMenu = ({ selectedValue, setTableValue }) => {
  return (
    <Menu as="div" className="relative inline-block text-left">
      <Menu.Button className="inline-flex items-center justify-center text-sm font-medium text-gray-700 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200">
        {selectedValue.label}
        <ChevronIcon className="w-4 h-4 ml-1 text-gray-500" />
      </Menu.Button>
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute right-0 mt-2 w-40 origin-top-right divide-y divide-gray-100 rounded-xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
          {listData?.map((value) => (
            <Menu.Item
              as="div"
              key={value.key}
              onClick={() => setTableValue(value)}
              className={classNames(
                'px-4 py-2 text-sm text-gray-700 cursor-pointer transition-colors duration-150',
                selectedValue.key === value.key
                  ? 'bg-indigo-50 text-indigo-600 font-medium'
                  : 'hover:bg-gray-50'
              )}
            >
              {value.label}
            </Menu.Item>
          ))}
        </Menu.Items>
      </Transition>
    </Menu>
  );
};

export const MutualFundsChartTable = ({ data }) => {
  const [tableValue, setTableValue] = useState<ListDataItem>(listData[0]);

  return (
    <div className="w-full mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="grid grid-cols-10 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
        <div className="col-span-5 lg:col-span-2 px-4 py-3 text-sm font-semibold text-gray-600 uppercase tracking-wider">
          {exploreLabels.fundName}
        </div>
        <div className="col-span-2 lg:col-span-1 px-4 py-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">
          1M
        </div>
        <div className="lg:hidden col-span-3 px-4 py-3 flex justify-center">
          <ChartMenu selectedValue={tableValue} setTableValue={setTableValue} />
        </div>
        <div className="hidden lg:block col-span-1 px-4 py-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">
          3M
        </div>
        <div className="hidden lg:block col-span-1 px-4 py-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">
          6M
        </div>
        <div className="hidden lg:block col-span-1 px-4 py-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">
          1Y
        </div>
        <div className="hidden lg:block col-span-1 px-4 py-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">
          3Y
        </div>
        <div className="hidden lg:block col-span-1 px-4 py-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">
          5Y
        </div>
        <div className="hidden lg:block col-span-2 px-4 py-3 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">
          {exploreLabels.inception}
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {data?.map((val, index) => (
          <div
            key={`chartDataKeys${index}`}
            className="grid grid-cols-10 transition-colors duration-150 hover:bg-gray-50"
          >
            <div className="col-span-5 lg:col-span-2 px-4 py-3 text-sm font-medium text-gray-900 border-r border-gray-100">
              {val.name}
            </div>
            <div className="col-span-2 lg:col-span-1 px-4 py-3 text-sm text-gray-700 text-center font-mono">
              {val.month_1}%
            </div>
            <div className="lg:hidden col-span-3 px-4 py-3 text-sm text-gray-700 text-center font-mono">
              {val[tableValue.key] || 0}%
            </div>
            <div className="hidden lg:block col-span-1 px-4 py-3 text-sm text-gray-700 text-center font-mono">
              {val.month_3}%
            </div>
            <div className="hidden lg:block col-span-1 px-4 py-3 text-sm text-gray-700 text-center font-mono">
              {val.month_6}%
            </div>
            <div className="hidden lg:block col-span-1 px-4 py-3 text-sm text-gray-700 text-center font-mono">
              {val.year_1}%
            </div>
            <div className="hidden lg:block col-span-1 px-4 py-3 text-sm text-gray-700 text-center font-mono">
              {val.year_3}%
            </div>
            <div className="hidden lg:block col-span-1 px-4 py-3 text-sm text-gray-700 text-center font-mono">
              {val.year_5}%
            </div>
            <div className="hidden lg:block col-span-2 px-4 py-3 text-sm text-gray-700 text-center font-mono">
              {val.inception}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
