import { useState } from 'react';
import {
  fixNumberToTwoDecimal,
  exploreLabels,
  SectionCard,
} from '@corpcare/shared-ui';
import {
  Building2,
  ChevronDown,
  ChevronUp,
  Percent,
  Layers,
  Layers3,
} from 'lucide-react';

const countPage = 10;

export const SectorHolding = ({
  stockList,
  title,
}: {
  stockList: any[];
  title: string;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const displayCount = isExpanded ? stockList.length : countPage;
  const hasMore = stockList.length > countPage;

  return (
    <SectionCard title={title} count={stockList.length} icon={Layers3}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[400px] grid grid-cols-5 bg-gray-50/50 border-b border-gray-200 text-xs font-medium text-gray-500 uppercase tracking-wider">
            <div className="col-span-3 px-4 py-3 flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-gray-700" />
              <div className="text-sm font-semibold text-gray-700">
                {exploreLabels.hName}
              </div>
            </div>
            <div className="col-span-2 px-4 py-3 flex items-center gap-2 justify-end">
              <Percent className="w-3.5 h-3.5 text-gray-700" />
              <div className="text-sm font-semibold text-gray-700">
                {exploreLabels.exposure}
              </div>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {stockList.slice(0, displayCount).map((val, index) => (
              <div
                key={`SectorHoldingsKeys${index}`}
                className="min-w-[400px] grid grid-cols-5 hover:bg-gray-50/80 transition-colors text-sm"
              >
                <div
                  className="col-span-3 px-4 py-2.5 text-gray-700 font-medium truncate"
                  title={val.name}
                >
                  {val.name}
                </div>
                <div className="col-span-2 px-4 py-2.5 flex justify-end items-center">
                  <span className="bg-gray-100 px-2 py-0.5 rounded-full text-gray-800 font-mono font-semibold">
                    {fixNumberToTwoDecimal(val.value)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {hasMore && (
          <div className="px-4 py-3 border-t border-gray-100 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand px-4 py-2 rounded-full transition-colors"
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
