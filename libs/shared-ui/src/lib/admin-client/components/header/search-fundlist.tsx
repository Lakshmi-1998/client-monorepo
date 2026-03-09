'use client';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import Link from 'next/link';
import classNames from 'classnames';
import { useSearchCommonFundsList } from '@corpcare/shared-api';
import { AiOutlineClose } from 'react-icons/ai';
import { Routes, exploreLabels } from '@corpcare/shared-ui';

type FundData = {
  amfi_code: string;
  scheme_name: string;
  category: string;
  fund_category: string;
  amc_logo_url?: string;
  amc_name?: string;
  plan: 'Regular' | 'Direct Plan';
};

export const SearchFundList = ({
  text,
  showSearchData,
  user_data,
  setSearchText,
}: {
  text: string;
  showSearchData: boolean;
  user_data: { entity_type: string } | null;
  setSearchText: Dispatch<SetStateAction<string>>;
}) => {
  const loadingARR = [1, 2, 3, 4];
  const [fundListData, setFundListData] = useState<FundData[]>([]);
  const [fundLoad, setFundLoad] = useState(false);
  const fundType = 'A';
  const { mutate: searchCommonFundsList, isLoading: searchLoadStatus } =
    useSearchCommonFundsList();

  useEffect(() => {
    if (text.length > 0) {
      setFundLoad(true);
      const timer = setTimeout(() => {
        searchCommonFundsList(
          { text, fundType },
          {
            onSuccess(response) {
              if (!response.success) {
                setFundLoad(false);
                setFundListData([]);
                return;
              }
              setFundLoad(false);
              if (response?.data.data?.length) {
                setFundListData(
                  response.data.data.filter(
                    (val) =>
                      (val.plan === 'Regular' &&
                        user_data?.entity_type === 'distributory') ||
                      (val.plan === 'Direct Plan' &&
                        user_data?.entity_type === 'advisory')
                  )
                );
              } else {
                setFundListData([]);
              }
            },
          }
        );
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [text, fundType, user_data, searchCommonFundsList]);

  const getCategoryClass = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('equity')) return 'bg-blue-50 text-blue-700';
    if (lower.includes('debt')) return 'bg-green-50 text-green-700';
    if (lower.includes('hybrid')) return 'bg-purple-50 text-purple-700';
    if (lower.includes('solution')) return 'bg-amber-50 text-amber-700';
    return 'bg-gray-50 text-gray-700';
  };

  const getFundCategoryClass = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('large')) return 'bg-blue-50 text-blue-700';
    if (lower.includes('mid')) return 'bg-purple-50 text-purple-700';
    if (lower.includes('small')) return 'bg-amber-50 text-amber-700';
    if (lower.includes('flexi')) return 'bg-green-50 text-green-700';
    return 'bg-gray-50 text-gray-700';
  };

  return (
    <div
      className={classNames(
        'absolute z-[9999] w-[360px] bg-white rounded-xl shadow-lg border border-gray-200',
        showSearchData ? 'block animate-fadeIn' : 'hidden'
      )}
      style={{ top: 'calc(100% + 8px)', left: 0 }}
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100">
        <span className="text-sm font-medium text-gray-700">
          {fundListData.length > 0
            ? `${fundListData.length} funds`
            : 'Search funds'}
        </span>
        {text.length > 0 && (
          <button
            onClick={() => setSearchText('')}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <AiOutlineClose className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="max-h-[340px] overflow-y-auto">
        {(fundLoad || searchLoadStatus) && (
          <div className="p-3 space-y-2">
            {loadingARR.map((i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-2 animate-pulse"
              >
                <div className="w-10 h-10 rounded-lg bg-gray-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-3/4" />
                  <div className="h-2 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!fundLoad && !searchLoadStatus && text.length === 0 && (
          <div className="p-6 text-center text-gray-500">
            <p className="text-sm">{exploreLabels.searchType}</p>
          </div>
        )}

        {!fundLoad &&
          !searchLoadStatus &&
          text.length > 0 &&
          fundListData.length === 0 && (
            <div className="p-6 text-center">
              <p className="text-sm text-gray-700 mb-1">
                {exploreLabels.noFunds}
              </p>
              <p className="text-xs text-gray-500">
                {exploreLabels.tryDifferentKeyword}
              </p>
            </div>
          )}

        {!fundLoad && !searchLoadStatus && fundListData.length > 0 && (
          <>
            <div className="py-1">
              {fundListData.slice(0, 5).map((val) => (
                <Link
                  key={val.amfi_code}
                  href={`/explore/mutual-funds/mf-details?amfi_code=${val.amfi_code}`}
                  onClick={() => setSearchText('')}
                  className="flex items-start gap-3 p-3 hover:bg-gray-50 border-b border-gray-100 last:border-0"
                >
                  <div className="w-10 h-10 rounded-lg border border-gray-200 bg-white flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {val.amc_logo_url ? (
                      <img
                        src={val.amc_logo_url}
                        alt=""
                        className="w-6 h-6 object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.parentElement!.innerHTML = `
                            <div class="w-full h-full flex items-center justify-center bg-gray-100">
                              <span class="text-xs font-bold text-gray-600">${
                                val.amc_name?.charAt(0) || 'F'
                              }</span>
                            </div>
                          `;
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        <span className="text-xs font-bold text-gray-600">
                          {val.amc_name?.charAt(0) || 'F'}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 leading-snug line-clamp-2">
                      {val.scheme_name}
                    </h4>
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <span
                        className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${getCategoryClass(
                          val.category
                        )}`}
                      >
                        {val.category}
                      </span>
                      <span
                        className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${getFundCategoryClass(
                          val.fund_category
                        )}`}
                      >
                        {val.fund_category}
                      </span>
                      <span
                        className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${
                          val.plan === 'Regular'
                            ? 'bg-green-50 text-green-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {val.plan}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="border-t border-gray-100 p-3 text-center">
              <Link
                href={Routes.exploreMutualFundsAllRoute}
                className="text-sm text-brand hover:text-brandDark font-medium"
                onClick={() => setSearchText('')}
              >
                {exploreLabels.exploreAllMutualFunds}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
