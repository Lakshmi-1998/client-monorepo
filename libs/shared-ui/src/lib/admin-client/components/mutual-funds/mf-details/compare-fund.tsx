import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { fixNumberToTwoDecimal, exploreLabels, Routes } from '@corpcare/shared-ui';
import { addMoreAmfiCodes } from '@corpcare/shared-api';
import { ArrowRight } from 'lucide-react';

interface CompareFundProps {
  data: any
}

export const CompareFund: React.FC<CompareFundProps> = ({ data }) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const handleCompare = () => {
    if (data?.amfi_code) {
      dispatch(addMoreAmfiCodes([data.amfi_code]));
      router.push(Routes.compareMfCompareRoute);
    }
  };

  if (!data?.top_3_funds || data.top_3_funds.length === 0) return null;

  return (
    <div className="space-y-4 p-3">
      {/* Comparison cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {data.top_3_funds.map((fund, index) => (
          <div
            key={`compare-${index}`}
            onClick={() => {
              dispatch(addMoreAmfiCodes([data.amfi_code!, fund.amfi_code!]));
              router.push(Routes.compareMfCompareRoute);
            }}
            className="group cursor-pointer bg-white/60 backdrop-blur-sm rounded-xl border border-gray-100/80 hover:border-brand/20 hover:shadow-lg transition-all duration-200 overflow-hidden"
          >
            {/* Current fund */}
            <div className="p-3">
              <div className="flex items-center gap-2">
                <div className="shrink-0 w-8 h-8 bg-white rounded-lg border border-gray-100 p-1 flex items-center justify-center">
                  {data.amc_logo_url ? (
                    <img
                      src={data.amc_logo_url}
                      alt={data.amc || 'AMC'}
                      className="w-6 h-6 object-contain"
                    />
                  ) : (
                    <div className="w-6 h-6 bg-gradient-to-br from-brand/10 to-brand/5 rounded" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-medium text-gray-800 truncate">
                    {data.scheme_name}
                  </h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-xs font-semibold text-brand">
                      {fixNumberToTwoDecimal(data.p2p_returns?.year_1 || 0)}%
                    </span>
                    <span className="text-[10px] text-gray-400">(1Y)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* VS separator */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
              <span className="relative px-2 py-0.5 text-[10px] font-bold text-brand bg-white/80 backdrop-blur-sm rounded-full border border-gray-200">
                VS
              </span>
            </div>

            {/* Competitor fund */}
            <div className="p-3">
              <div className="flex items-center gap-2">
                <div className="shrink-0 w-8 h-8 bg-white rounded-lg border border-gray-100 p-1 flex items-center justify-center">
                  {fund.amc_logo_url ? (
                    <img
                      src={fund.amc_logo_url}
                      alt={fund.amc || 'AMC'}
                      className="w-6 h-6 object-contain"
                    />
                  ) : (
                    <div className="w-6 h-6 bg-gradient-to-br from-brand/10 to-brand/5 rounded" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-medium text-gray-800 truncate">
                    {fund.scheme_name}
                  </h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-xs font-semibold text-brand">
                      {fixNumberToTwoDecimal(fund.p2p_returns?.year_1 || 0)}%
                    </span>
                    <span className="text-[10px] text-gray-400">(1Y)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Compare button */}
      <div className="flex justify-center">
        <button
          onClick={handleCompare}
          className="inline-flex items-center gap-2 px-5 py-2 bg-brand text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
        >
          {exploreLabels.compareWithOtherFunds}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};