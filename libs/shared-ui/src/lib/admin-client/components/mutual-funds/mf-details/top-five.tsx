import { fixNumberToTwoDecimal, exploreLabels } from '@corpcare/shared-ui';

export const TopFive = ({ topFiveStocks, topFiveSectors}) => {
  const renderList = (data,heading) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-50/80 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          {heading}
        </h3>
      </div>
      <div className="divide-y divide-gray-50">
        {data?.slice(0, 5).map(({ name, value }, index) => (
          <div
            key={index}
            className="flex items-center justify-between px-4 py-2 hover:bg-gray-50/50 transition-colors"
          >
            <span className="text-sm text-gray-600 truncate pr-2" title={name}>
              {name}
            </span>
            <span className="text-sm font-mono font-medium text-gray-800 bg-gray-100 px-2 py-0.5 rounded-full">
              {fixNumberToTwoDecimal(value)}%
            </span>
          </div>
        ))}
        {(!data || data.length === 0) && (
          <div className="px-4 py-3 text-sm text-gray-400 italic">
            No data available
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {renderList(topFiveStocks,exploreLabels.top5Holdings)}
      {renderList(topFiveSectors, exploreLabels.top5Sectors)}
    </div>
  );
};