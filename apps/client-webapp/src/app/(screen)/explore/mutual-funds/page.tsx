'use client';
import { useEffect,  useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { useGetMFCollections, ImfScehmes } from '@corpcare/shared-api';
import classNames from 'classnames';
import {
  AggressiveHybridFundsIcon,
  ArbitrageFundsIcon,
  BalancedAdvantageFundsIcon,
  BalancedHybridFundsIcon,
  BalanceIcon,
  ChildrensFundsIcon,
  ConservativeHybridFundsIcon,
  DynamicAssetAllocationFundsIcon,
  ELSSFundsIcon,
  EquityOtherFundsIcon,
  EquitySavingsFundsIcon,
  exploreLabels,
  FilterArrow,
  FloaterFundsIcon,
  FundOfFundsIcon,
  GiltFundsIcon,
  IndexFundsIcon,
  Insight,
  LargeMidFundsIcon,
  MediumLongDurationFundsIcon,
  MultiAssetAllocationFundsIcon,
  MultiSmallFundsIcon,
  NoContentIcon,
  OtherDebtFundsIcon,
  RetirementFundsIcon,
  Routes,
  SectoralThematicFundsIcon,
  ShortDurationFundsIcon,
  SpinnerIcon,
} from '@corpcare/shared-ui';
import { FaChartPie, FaArrowRight } from 'react-icons/fa';
import { fixNumberToTwoDecimal } from '@corpcare/shared-ui';
import { Zap } from 'lucide-react';

const TopPerforming = ({ data }: { data: ImfScehmes }) => {
  const router = useRouter();
  const year1 = Number(data?.p2p_returns?.year_1);
  const isPositive = !isNaN(year1) && year1 >= 0;
  const oneYearReturn = data?.p2p_returns?.year_1 || 0;

  return (
    <div
      onClick={() =>
        router.push(
          `/explore/mutual-funds/mf-details?amfi_code=${data?.amfi_code}`
        )
      }
      className="cursor-pointer"
    >
      <div
        className="
          w-[240px]
          rounded-2xl
          border border-gray-200
          bg-white
          p-5
          shadow-sm
          transition-all duration-300
          hover:shadow-md
          hover:-translate-y-1
        "
      >
        {/* Logo */}
        <div className="mb-4">
          {data?.amc_logo_url ? (
            <img
              src={data.amc_logo_url}
              alt="logo"
              className="w-10 h-10 object-contain rounded-md"
            />
          ) : (
            <div className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-600">
              {data?.amc?.charAt(0) || 'MF'}
            </div>
          )}
        </div>

        {/* Scheme Name */}
        <h3 className="text-sm font-medium text-gray-700 line-clamp-2">
          {data?.scheme_name || 'Scheme Name'}
        </h3>
        <div
          className={`mt-1 text-sm font-medium ${
            isPositive ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {fixNumberToTwoDecimal(oneYearReturn)}% (1Y)
        </div>
      </div>
    </div>
  );
};

const mfCollectionData = [
  {
    key: 'equity',
    title: 'Equity',
    list: [
      {
        url: 'large_mid_cap',
        title: 'Large & Mid Cap Funds',
        logo: <LargeMidFundsIcon />,
      },
      {
        url: 'flexi_small_cap',
        title: 'Flexi & Small Cap Funds',
        logo: <MultiSmallFundsIcon className="w-8 h-8 text-brand" />,
      },
      {
        url: 'elss',
        title: 'ELSS',
        logo: <ELSSFundsIcon className="w-8 h-8 text-brand" />,
      },
      {
        url: 'sectoral_thematic',
        title: 'Sectoral/Thematic funds',
        logo: <SectoralThematicFundsIcon className="w-8 h-8 text-brand" />,
      },
      {
        url: 'equity_others',
        title: 'Other',
        logo: <EquityOtherFundsIcon className="w-8 h-8 text-brand" />,
      },
    ],
  },
  {
    key: 'debt',
    title: 'Debt',
    list: [
      {
        url: 'short_duration',
        title: 'Short duration',
        logo: <ShortDurationFundsIcon />,
      },
      {
        url: 'medium_long_duration',
        title: 'Medium & Long duration',
        logo: <MediumLongDurationFundsIcon className="w-8 h-8 text-brand" />,
      },
      {
        url: 'gilt_fund',
        title: 'Gilt',
        logo: <GiltFundsIcon className="w-8 h-8 text-brand" />,
      },
      {
        url: 'floater',
        title: 'Floater',
        logo: <FloaterFundsIcon className="w-8 h-8 text-brand" />,
      },
      {
        url: 'liquid_fund',
        title: 'Liquid funds',
        logo: <OtherDebtFundsIcon className="w-8 h-8 text-brand" />,
      },
      {
        url: 'debt_others',
        title: 'Other',
        logo: <OtherDebtFundsIcon className="w-8 h-8 text-brand" />,
      },
    ],
  },
  {
    key: 'hybrid',
    title: 'Hybrid',
    list: [
      {
        url: 'conservative_hybrid',
        title: 'Conservative Hybrid',
        logo: <ConservativeHybridFundsIcon className="w-9 h-9 text-brand" />,
      },
      {
        url: 'balanced_hybrid',
        title: 'Balanced Hybrid',
        logo: <BalancedHybridFundsIcon className="w-9 h-9 text-brand" />,
      },
      {
        url: 'aggresive_hybrid',
        title: 'Aggressive Hybrid',
        logo: <AggressiveHybridFundsIcon className="w-9 h-9 text-brand" />,
      },
      {
        url: 'balanced_advantage',
        title: 'Balanced Advantage',
        logo: <BalancedAdvantageFundsIcon className="w-9 h-9 text-brand" />,
      },
      {
        url: 'dynamic_asset_allocation',
        title: 'Dynamic Asset Allocation',
        logo: (
          <DynamicAssetAllocationFundsIcon className="w-9 h-9 text-brand" />
        ),
      },
      {
        url: 'multi_asset_allocation',
        title: 'Multi Asset Allocation',
        logo: <MultiAssetAllocationFundsIcon className="w-9 h-9 text-brand" />,
      },
      {
        url: 'arbitrage_fund',
        title: 'Arbitrage',
        logo: <ArbitrageFundsIcon className="w-9 h-9 text-brand" />,
      },
      {
        url: 'equity_savings',
        title: 'Equity Savings',
        logo: <EquitySavingsFundsIcon className="w-9 h-9 text-brand" />,
      },
    ],
  },
  {
    key: 'solution-oriented-funds',
    title: 'Solution Oriented Funds',
    list: [
      {
        url: 'retirement_fund',
        title: 'Retirement',
        logo: <RetirementFundsIcon className="w-9 h-9 text-brand" />,
      },
      {
        url: 'childrens_fund',
        title: "Children's fund",
        logo: <ChildrensFundsIcon className="w-9 h-9 text-brand" />,
      },
    ],
  },
  {
    key: 'index-funds-and-fofs',
    title: 'Index funds and FoFs',
    list: [
      {
        url: 'index_fund',
        title: 'Index Funds',
        logo: <IndexFundsIcon className="w-9 h-9 text-brand" />,
      },
      {
        url: 'fund_of_funds',
        title: 'Fund of Funds',
        logo: <FundOfFundsIcon className="w-9 h-9 text-brand" />,
      },
    ],
  },
];

const quickAccess = [
  {
    url: Routes.compareMfCompareRoute,
    title: 'Compare Funds',
    target: '',
    gtag: 'compare_funds',
    logo: <BalanceIcon className="w-8 h-8 text-brand" />,
  },
  {
    url: 'https://corpcare.co.in/market-insights',
    title: 'Insights',
    target: '_blank',
    gtag: 'insights',
    logo: <Insight className="w-8 h-8 text-brand" />,
  },
];

interface userData {
  userReducer: {
    user_data: {
      user_journey: { status: string }[];
      entity_type: string;
      account_type: string;
    };
    is_user_data_loading: boolean;
  };
}

const ExploreMutualFunds = () => {
  const router = useRouter();
  const [expanded, setExpanded] = useState<string>('panel0');
  const [userEntityType, setUserEntityType] = useState<string>('');
  const { user_data } = useSelector((store: userData) => store.userReducer);

  const { mutate: getCollectionData, data: highLightFunds } =
    useGetMFCollections();

  useEffect(() => {
    if (userEntityType === '' && user_data?.entity_type) {
      setUserEntityType(
        user_data?.entity_type === 'advisory' ? 'recommended' : 'high_returns'
      );
    }
  }, [user_data]);

  useEffect(() => {
    if (userEntityType !== '') {
      getCollectionData({
        collection: userEntityType,
        limit: 6,
        offset: 0,
        sort_by_year: 1,
        sort_by_order: 'desc',
        amc: null,
        fund_size: null,
        fund_category: null,
      });
    }
  }, [userEntityType]);

  const redirectToUrl = (url: string) => {
    router.push(url);
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div className="col-span-1 lg:col-span-8">
        <div className="sticky top-4">
          <div className="relative bg-white/90 rounded-3xl border border-white/40 dark:border-gray-800/60 shadow-2xl transition-all duration-500 ease-spring hover:-translate-y-1 p-6">
            {highLightFunds === undefined ? (
              <div className="flex items-center justify-center h-[360px]">
                <SpinnerIcon className="w-16 sm:w-24 h-16 sm:h-24 text-brand/30 animate-spin fill-brand" />
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {userEntityType === 'recommended' ? (
                    <h3 className="text-lg text-brand font-display font-bold flex items-center gap-2 mb-4">
                      {exploreLabels.recommended}
                    </h3>
                  ) : (
                    <h3 className="text-lg text-brand font-display font-bold flex items-center gap-2 mb-4">
                      {exploreLabels.topPerformers}
                    </h3>
                  )}

                  {highLightFunds?.data?.length > 0 &&
                    userEntityType === 'recommended' && (
                      <Link
                        href={Routes.recommendedRoute}
                        className="group relative inline-flex items-center gap-2 
             px-3 py-1.5 rounded-lg
             text-xs font-semibold tracking-wide
             text-brand dark:text-gray-200
             transition-all duration-300 ease-out
             hover:-translate-y-0.5"
                      >
                        <span className="relative overflow-hidden">
                          {exploreLabels.viewAll}
                          <span
                            className="absolute left-0 bottom-0 h-[2px] w-0 
                     bg-gradient-to-r from-brand to-brandLight
                     transition-all duration-300 ease-out
                     group-hover:w-full"
                          />
                        </span>
                        <span
                          className="relative flex items-center justify-center
                   h-6 w-6 rounded-full
                   bg-brand/10 dark:bg-brand/20
                   transition-all duration-300 ease-out
                   group-hover:bg-brand
                   group-hover:scale-110
                   group-hover:shadow-lg
                   group-hover:shadow-brand/30"
                        >
                          <FaArrowRight
                            className="text-[10px] text-brand 
                             transition-all duration-300
                             group-hover:text-white
                             group-hover:translate-x-0.5"
                          />
                        </span>
                        <span
                          className="absolute inset-0 rounded-lg
                   bg-brand/10 blur-xl opacity-0
                   transition-all duration-300
                   group-hover:opacity-100
                   -z-10"
                        />
                      </Link>
                    )}
                </div>
                {userEntityType === 'recommended' && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 font-light tracking-wide">
                    {exploreLabels.corpCareRecommendations}
                  </p>
                )}
                {highLightFunds?.data?.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                    {highLightFunds.data.map((scheme) => (
                      <TopPerforming key={scheme.amfi_code} data={scheme} />
                    ))}
                  </div>
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center text-center">
                    <NoContentIcon className="w-20 sm:w-24 h-20 sm:h-24 text-gray-300 dark:text-gray-700 mb-4" />
                    <h4 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-400">
                      {exploreLabels.noFundsAvailable}
                    </h4>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <div className="col-span-1 lg:col-span-4">
        <div className="sticky top-4 space-y-4 lg:space-y-6">
          <div className="transform transition-all duration-300 hover:-translate-y-1">
            <div className="relative bg-white/90 dark:bg-gray-900/90 rounded-3xl border border-white/40 dark:border-gray-800/60 shadow-2xl p-5 sm:p-6 transition-all duration-500 ease-spring group/section overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/section:translate-x-full transition-transform duration-1000 ease-in-out" />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/50 dark:ring-white/10 pointer-events-none" />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 ">
                <h3 className="text-lg font-display font-bold flex items-center gap-2">
                  <FaChartPie className="w-5 h-5 text-brand animate-rotate-slow" />
                  <span className="bg-gradient-to-r from-brand via-brandDark to-brand bg-clip-text text-transparent animate-gradient-slow">
                    {exploreLabels.assetClass}
                  </span>
                </h3>
                <Link
                  href="/explore/mutual-funds/all"
                  className="group relative inline-flex items-center gap-2 
             px-3 py-1.5 rounded-lg
             text-xs font-semibold tracking-wide
             text-brand dark:text-gray-200
             transition-all duration-300 ease-out
             hover:-translate-y-0.5"
                >
                  <span className="relative overflow-hidden">
                    {exploreLabels.exploreAll}
                    <span
                      className="absolute left-0 bottom-0 h-[2px] w-0 
                     bg-gradient-to-r from-brand to-brandLight
                     transition-all duration-300 ease-out
                     group-hover:w-full"
                    />
                  </span>
                  <span
                    className="relative flex items-center justify-center
                   h-6 w-6 rounded-full
                   bg-brand/10 dark:bg-brand/20
                   transition-all duration-300 ease-out
                   group-hover:bg-brand
                   group-hover:scale-110
                   group-hover:shadow-lg
                   group-hover:shadow-brand/30"
                  >
                    <FaArrowRight
                      className="text-[10px] text-brand 
                             transition-all duration-300
                             group-hover:text-white
                             group-hover:translate-x-0.5"
                    />
                  </span>
                  <span
                    className="absolute inset-0 rounded-lg
                   bg-brand/10 blur-xl opacity-0
                   transition-all duration-300
                   group-hover:opacity-100
                   -z-10"
                  />
                </Link>
              </div>
              <div className="space-y-3">
                {mfCollectionData.map((val, index) => {
                  const isExpanded = expanded === `panel${index}`;
                  return (
                    <div
                      key={val.key}
                      className="rounded-2xl border border-gray-200/50 dark:border-gray-800/50 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm overflow-hidden transition-all duration-300 ease-spring hover:border-brand/30 hover:shadow-lg"
                    >
                      <div
                        className="flex items-center justify-between p-4 cursor-pointer group"
                        onClick={() =>
                          setExpanded(isExpanded ? '' : `panel${index}`)
                        }
                      >
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-brand transition-colors">
                          {val.title}
                        </p>
                        <FilterArrow
                          className={classNames(
                            'w-4 h-4 text-gray-500 transition-all duration-300 flex-shrink-0 group-hover:text-brand',
                            isExpanded ? 'rotate-180' : 'rotate-0'
                          )}
                        />
                      </div>
                      <div
                        className={classNames(
                          'grid transition-all duration-500 ease-in-out',
                          isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        )}
                      >
                        <div className="overflow-hidden">
                          <div className="p-4 pt-0 grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {val.list.map((listData) => (
                              <div
                                key={`${val.key}-${listData.url}`}
                                onClick={() =>
                                  redirectToUrl(
                                    '/explore/mutual-funds/collections/' +
                                      listData.url
                                  )
                                }
                                className="group/item flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-200/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm cursor-pointer hover:shadow-xl hover:scale-105 hover:border-brand/40 transition-all duration-300 ease-spring"
                              >
                                <div className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300">
                                  {listData.logo}
                                </div>
                                <h3 className="text-xs text-gray-700 dark:text-gray-300 font-medium text-center group-hover/item:text-brand transition-colors">
                                  {listData.title}
                                </h3>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="transform transition-all duration-300 hover:-translate-y-1">
            <div className="relative backdrop-blur-2xl bg-white/90 dark:bg-gray-900/90 rounded-3xl border border-white/40 dark:border-gray-800/60 shadow-2xl p-5 sm:p-6 transition-all duration-500 ease-spring hover:shadow-3xl hover:-translate-y-1 group/section overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/section:translate-x-full transition-transform duration-1000 ease-in-out" />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/50 dark:ring-white/10 pointer-events-none" />
              <h3 className="text-lg font-display font-bold flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-brand animate-rotate-slow" />
                <span className="bg-gradient-to-r from-brand via-brandDark to-brand bg-clip-text text-transparent animate-gradient-slow">
                  {exploreLabels.quickAccess}
                </span>
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {quickAccess.map((val, index) => (
                  <Link
                    key={index}
                    href={val.url}
                    target={val.target}
                    className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm hover:shadow-2xl hover:scale-105 hover:border-brand/40 transition-all duration-300 ease-spring"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-brand/30 to-brand/10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      {val.logo}
                    </div>
                    <h3 className="text-xs text-gray-700 dark:text-gray-300 font-medium text-center group-hover:text-brand transition-colors">
                      {val.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreMutualFunds;
