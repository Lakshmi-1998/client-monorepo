import { Fragment, useState } from 'react';
import { Menu, Transition } from '@headlessui/react';
import {
  fixNumberToTwoDecimal,
  exploreLabels,
  SectionCard,
} from '@corpcare/shared-ui';
import classNames from 'classnames';
import {
  Building2,
  Layers,
  Percent,
  ChevronDown,
  ChevronUp,
  Layers3,
} from 'lucide-react';

const countPage = 10;

interface ListDataItem {
  key: string;
  label: string;
}

const listData: ListDataItem[] = [
  { key: 'sector_name', label: 'Sector' },
  { key: 'security_class', label: 'Instrument' },
  { key: 'value', label: 'Exposure' },
];

// Modern dropdown menu
const ChartMenu = ({ selectedValue, setTableValue }) => {
  return (
    <Menu as="div" className="relative inline-block text-left">
      <Menu.Button className="inline-flex items-center gap-1 text-sm font-medium text-gray-700 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200">
        {selectedValue.label}
        <ChevronDown className="w-4 h-4 text-gray-500" />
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
          {listData.map((value) => (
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

const renderSwitch = (key: string, val: any) => {
  switch (key) {
    case 'sector_name':
      return val.sector_name ? val.sector_name.toLowerCase() : '-';
    case 'security_class':
      return val.security_class || '-';
    case 'value':
      return val.value ? fixNumberToTwoDecimal(val.value) + '%' : '0%';
    default:
      return '-';
  }
};

export const Holding = ({
  stockList,
  title,
}: {
  stockList: any[];
  title: string;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [tableValue, setTableValue] = useState<ListDataItem>(listData[2]);

  const displayCount = isExpanded ? stockList.length : countPage;
  const hasMore = stockList.length > countPage;

  return (
    <SectionCard title={title} icon={Layers3} count={stockList.length}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Table container */}
        <div className="overflow-x-auto">
          {/* Header row - visible on all screens */}
          <div className="min-w-[640px] grid grid-cols-12 bg-gray-50/50 border-b border-gray-200 text-xs font-medium text-gray-500 uppercase tracking-wider">
            <div className="col-span-5 px-4 py-3 flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-gray-700" />
              <div className="text-sm font-semibold text-gray-700">
                {' '}
                {exploreLabels.hName}
              </div>
            </div>

            {/* Mobile: dropdown column */}
            <div className="col-span-3 lg:hidden px-4 py-3 flex items-center">
              <ChartMenu
                selectedValue={tableValue}
                setTableValue={setTableValue}
              />
            </div>

            {/* Desktop columns */}
            <div className="hidden lg:flex col-span-2 px-4 py-3 items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-gray-700" />
              <div className="text-sm font-semibold text-gray-700">
                {' '}
                {exploreLabels.sector}
              </div>
            </div>
            <div className="hidden lg:flex col-span-2 px-4 py-3 items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-gray-700" />
              <div className="text-sm font-semibold text-gray-700">
                {' '}
                {exploreLabels.instrument}
              </div>
            </div>
            <div className="hidden lg:flex col-span-3 px-4 py-3 items-center gap-2 justify-end">
              <Percent className="w-3.5 h-3.5 text-gray-700" />
              <div className="text-sm font-semibold text-gray-700">
                {' '}
                {exploreLabels.exposure}
              </div>
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-gray-100">
            {stockList.slice(0, displayCount).map((val, index) => (
              <div
                key={`HoldingsKeys${index}`}
                className="min-w-[640px] grid grid-cols-12 hover:bg-gray-50/80 transition-colors text-sm"
              >
                {/* Name column */}
                <div
                  className="col-span-5 px-4 py-2.5 text-gray-700 font-medium truncate"
                  title={val.name}
                >
                  {val.name}
                </div>

                {/* Mobile dynamic column */}
                <div className="col-span-3 lg:hidden px-4 py-2.5 text-gray-600 font-mono">
                  {renderSwitch(tableValue.key, val)}
                </div>

                {/* Desktop columns */}
                <div className="hidden lg:flex col-span-2 px-4 py-2.5 text-gray-600 capitalize items-center">
                  {val.sector_name ? val.sector_name.toLowerCase() : '-'}
                </div>
                <div className="hidden lg:flex col-span-2 px-4 py-2.5 text-gray-600 items-center">
                  {val.security_class || '-'}
                </div>
                <div className="hidden lg:flex col-span-3 px-4 py-2.5 text-gray-800 font-semibold font-mono justify-end items-center">
                  <span className="bg-gray-100 px-2 py-0.5 rounded-full">
                    {fixNumberToTwoDecimal(val.value)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Toggle button */}
        {hasMore && (
          <div className="px-4 py-3 border-t border-gray-100 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-1 text-sm text-brand font-semibold px-4 py-2 rounded-full transition-colors"
            >
              {isExpanded ? exploreLabels.viewLess : exploreLabels.viewMore}
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </div>
    </SectionCard>
  );
};
