'use client';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { useRouter, useSearchParams } from 'next/navigation';
import classNames from 'classnames';
import {
  useAddItemToWishlist,
  useDeleteItemFromWishlist,
  useGetAllWishlistItems,
  useGetMutualFundSchemeDetails2,
} from '@corpcare/shared-api';
import {
  fixNumberToTwoDecimal,
  apiError,
  removeFromWishlistSuccessMsg,
  removeFromWishlistErrorMsg,
  addingFundInWishlistSuccessMsg,
  addingFundInWishlistErrorMsg,
  notify,
  SectorHolding,
  InvestedTab,
  Overview,
  TopFive,
  FundManager,
  ExpenseRationAndExitLoad,
  Holding,
  HoldingAnalysis,
  CompareFund,
  MutualFundsChart,
  MutualFundsChartTable,
  exploreLabels,
  SectionCard,
  SpinnerIcon,
} from '@corpcare/shared-ui';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  TrendingUp,
  ArrowUp,
  BarChart3,
  Layers3,
  User,
  ArrowLeftRight,
  Percent,
} from 'lucide-react';
import { BsArrowLeft } from 'react-icons/bs';

type Returns = {
  month_1: number;
  month_3: number;
  month_6: number;
  year_1: number;
  year_3: number;
  year_5: number;
  since_inception?: number;
};

type Holding = {
  name: string;
  percentage: number;
  rank: number;
  exposure: number;
};

type CompanyHolding = Holding & {
  company_name: string;
  sector_name: string;
  security_class: string;
};

type SectorHolding = Holding & {
  industry_name: string;
};

type FundManagerDetail = {
  name: string;
  experience: string;
  funds_managed: string[];
};

interface FundData {
  amfi_code?: string;
  amc_logo_url?: string;
  amc?: string;
  scheme_name?: string;
  p2p_returns?: {
    year_1?: number;
  };
}

type MutualFundDetails = {
  amfi_code: string;
  amc_logo_url: string;
  amc: string;
  scheme_name: string;
  mfu_div_option: string;
  purchase_allowed: string;
  p2p_returns: Returns;
  benchmark_returns: Returns;
  category_average: Returns;
  company_holdings: CompanyHolding[];
  sector_holdings: SectorHolding[];
  is_recommended: boolean;
  amc_name: string;
  category: string;
  fund_category: string;
  investment?: {
    invested_amount: number;
  };
  fund_manager_detail: FundManagerDetail;
  top_3_funds: FundData[];
  benchmark_index: number;
};

const MFDetailPage = () => {
  const searchParams = useSearchParams();
  const amfiCode = searchParams.get('amfi_code');
  const [mfDetails, setMfdetails] = useState<MutualFundDetails | null>(null);
  const schemeViewRef = useRef<HTMLDivElement>(null);

  const router = useRouter();

  const { mutate: getMutualFundSchemeDetails2 } =
    useGetMutualFundSchemeDetails2();

  const { mutate: addItemToWishList } = useAddItemToWishlist();
  const { data: wishListData, refetch: refetchWishList } =
    useGetAllWishlistItems();

  const { mutate: deleteScheme } = useDeleteItemFromWishlist();

  useEffect(() => {
    if (!amfiCode) return;
    const getMFDetails = (mfId: string) => {
      getMutualFundSchemeDetails2(
        { mfId },
        {
          onSuccess(response) {
            if (!response.success) {
              notify(toast, response.message, 'error');
              return;
            }
            if (response.data.data) {
              setMfdetails(response.data.data);
            }
          },
        }
      );
    };
    amfiCode && getMFDetails(amfiCode as string);
  }, [amfiCode]);

  const isWishlistSelected =
    (mfDetails &&
      mfDetails?.amfi_code &&
      wishListData &&
      wishListData?.find(
        (wishlistItem) => wishlistItem?.amfi_code === mfDetails?.amfi_code
      )) ||
    null;

  const chartData = [
    {
      name: mfDetails?.scheme_name || 'Scheme',
      month_1: mfDetails?.p2p_returns?.month_1
        ? fixNumberToTwoDecimal(mfDetails.p2p_returns.month_1)
        : 0,
      month_3: mfDetails?.p2p_returns?.month_3
        ? fixNumberToTwoDecimal(mfDetails.p2p_returns.month_3)
        : 0,
      month_6: mfDetails?.p2p_returns?.month_6
        ? fixNumberToTwoDecimal(mfDetails.p2p_returns.month_6)
        : 0,
      year_1: mfDetails?.p2p_returns?.year_1
        ? fixNumberToTwoDecimal(mfDetails.p2p_returns.year_1)
        : 0,
      year_3: mfDetails?.p2p_returns?.year_3
        ? fixNumberToTwoDecimal(mfDetails.p2p_returns.year_3)
        : 0,
      year_5: mfDetails?.p2p_returns?.year_5
        ? fixNumberToTwoDecimal(mfDetails.p2p_returns.year_5)
        : 0,
      inception: mfDetails?.p2p_returns?.since_inception
        ? fixNumberToTwoDecimal(mfDetails.p2p_returns.since_inception)
        : 0,
    },
    {
      name: mfDetails?.benchmark_index || 'Benchmark',
      month_1: mfDetails?.benchmark_returns?.month_1
        ? fixNumberToTwoDecimal(mfDetails.benchmark_returns.month_1)
        : 0,
      month_3: mfDetails?.benchmark_returns?.month_3
        ? fixNumberToTwoDecimal(mfDetails.benchmark_returns.month_3)
        : 0,
      month_6: mfDetails?.benchmark_returns?.month_6
        ? fixNumberToTwoDecimal(mfDetails.benchmark_returns.month_6)
        : 0,
      year_1: mfDetails?.benchmark_returns?.year_1
        ? fixNumberToTwoDecimal(mfDetails.benchmark_returns.year_1)
        : 0,
      year_3: mfDetails?.benchmark_returns?.year_3
        ? fixNumberToTwoDecimal(mfDetails.benchmark_returns.year_3)
        : 0,
      year_5: mfDetails?.benchmark_returns?.year_5
        ? fixNumberToTwoDecimal(mfDetails.benchmark_returns.year_5)
        : 0,
      inception: mfDetails?.benchmark_returns?.since_inception
        ? fixNumberToTwoDecimal(mfDetails.benchmark_returns.since_inception)
        : 0,
    },
    {
      name: 'Category Average',
      month_1: mfDetails?.category_average?.month_1
        ? fixNumberToTwoDecimal(mfDetails.category_average.month_1)
        : 0,
      month_3: mfDetails?.category_average?.month_3
        ? fixNumberToTwoDecimal(mfDetails.category_average.month_3)
        : 0,
      month_6: mfDetails?.category_average?.month_6
        ? fixNumberToTwoDecimal(mfDetails.category_average.month_6)
        : 0,
      year_1: mfDetails?.category_average?.year_1
        ? fixNumberToTwoDecimal(mfDetails.category_average.year_1)
        : 0,
      year_3: mfDetails?.category_average?.year_3
        ? fixNumberToTwoDecimal(mfDetails.category_average.year_3)
        : 0,
      year_5: mfDetails?.category_average?.year_5
        ? fixNumberToTwoDecimal(mfDetails.category_average.year_5)
        : 0,
      inception: mfDetails?.category_average?.since_inception
        ? fixNumberToTwoDecimal(mfDetails.category_average.since_inception)
        : 0,
    },
  ];

  const topFiveStocks =
    mfDetails && mfDetails?.company_holdings
      ? mfDetails.company_holdings
          ?.sort((a, b) => a.rank - b.rank)
          ?.map((val) => ({
            name: val.company_name,
            value: val.exposure,
            sector_name: val.sector_name,
            security_class: val.security_class,
          }))
      : [];

  const topFiveSectors =
    mfDetails && mfDetails?.sector_holdings
      ? mfDetails.sector_holdings
          ?.sort((a, b) => a.rank - b.rank)
          ?.map((val) => ({ name: val.industry_name, value: val.exposure }))
      : [];

  const scrollToSchemeData = () => {
    if (schemeViewRef.current) {
      schemeViewRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const wishlistFundAction = (isWishlistSelected, amfiCode) => {
    if (isWishlistSelected && isWishlistSelected?.amfi_code) {
      deleteScheme(amfiCode, {
        onSuccess(res) {
          if (!res.success) {
            notify(toast, res.message, 'error');
            return;
          }
          refetchWishList();
          showToastMessage('success', removeFromWishlistSuccessMsg);
        },
      });
    } else {
      addItemToWishList(amfiCode, {
        onSuccess(res) {
          if (!res.success) {
            notify(toast, res.message, 'error');
            return;
          }
          refetchWishList();
          showToastMessage('success', addingFundInWishlistSuccessMsg);
        },
      });
    }
  };

  const showToastMessage = (type, message) => {
    notify(toast, message, type);
  };

  return (
    <div className="p-2">
      {mfDetails && mfDetails?.amfi_code ? (
        <div ref={schemeViewRef}>
          <div className="py-3 px-4 lg:px-6 -mx-4 lg:-mx-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative bg-gradient-to-br from-white/90 via-white/80 to-lighter/30 
      rounded-2xl shadow-2xl border border-white/60 px-4 py-4 backdrop-blur-xl
      overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer" />
              {mfDetails?.is_recommended && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="absolute -top-1 -right-1 flex items-center gap-1 px-4 py-1.5 
          bg-brand text-white text-xs 
          font-semibold shadow-lg rounded-bl-xl rounded-tr-xl z-10"
                >
                  {exploreLabels.recommended}
                </motion.div>
              )}
              <div className="flex items-start gap-3">
                <button
                  onClick={() => router.back()}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Go back"
                >
                  <BsArrowLeft className="w-5 h-5" />
                </button>
                <div className="shrink-0 bg-gradient-to-br from-brand/20 to-brand/5 p-2.5 rounded-xl border border-brand/30 shadow-lg backdrop-blur-sm">
                  <img
                    className="w-9 h-9 object-contain drop-shadow-md"
                    src={mfDetails?.amc_logo_url}
                    alt={mfDetails?.amc_name || 'AMC'}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-wide text-gray-500 font-medium mb-0.5">
                    Mutual Fund Details
                  </div>
                  <h2 className="text-sm sm:text-base font-bold text-gray-900 break-words sm:line-clamp-2 leading-tight">
                    {mfDetails?.scheme_name}
                  </h2>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    <span className="px-3 py-1 bg-brand/10 text-brand text-xs font-medium rounded-full border border-brand/20 shadow-sm">
                      {mfDetails?.category}
                    </span>
                    <span className="px-3 py-1 bg-gray-100/80 text-gray-600 text-xs font-medium rounded-full border border-gray-200/60">
                      {mfDetails?.fund_category}
                    </span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() =>
                    wishlistFundAction(isWishlistSelected, mfDetails?.amfi_code)
                  }
                  className="relative w-10 h-10 flex items-center justify-center rounded-xl 
          bg-white shadow-lg hover:shadow-2xl border border-gray-200/80
          transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 shrink-0 self-center"
                >
                  <motion.div
                    className={classNames(
                      'absolute inset-0 rounded-xl bg-gradient-to-br from-brand to-brand/80',
                      isWishlistSelected?.amfi_code ? 'scale-100' : 'scale-0'
                    )}
                    transition={{ duration: 0.2 }}
                  />
                  <Bookmark
                    className={classNames(
                      'w-5 h-5 relative z-10 transition-all duration-300',
                      isWishlistSelected?.amfi_code
                        ? 'text-white fill-white'
                        : 'text-brand'
                    )}
                  />
                </motion.button>
              </div>
            </motion.div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative mt-2">
            <div className="lg:col-span-12 space-y-8">
              <SectionCard title="Performance" icon={TrendingUp}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <MutualFundsChart
                    chartData={chartData[0]}
                    categoryAverage={chartData[2]}
                    benchmarkData={chartData[1]}
                  />
                  <MutualFundsChartTable data={chartData} />
                </div>
              </SectionCard>
              {mfDetails?.investment?.invested_amount || 0 > 0 ? (
                <SectionCard title="Your Investment" icon={null}>
                  <InvestedTab data={mfDetails?.investment} />
                </SectionCard>
              ) : (
                ''
              )}
              <SectionCard title="Overview" icon={BarChart3}>
                <Overview data={mfDetails} />
              </SectionCard>
              {(topFiveStocks?.length > 0 || topFiveSectors?.length > 0) && (
                <SectionCard title="Top Holdings" icon={Layers3}>
                  <TopFive
                    topFiveStocks={topFiveStocks}
                    topFiveSectors={topFiveSectors}
                  />
                </SectionCard>
              )}
              <SectionCard title="Holding Analysis" icon={Layers3}>
                <HoldingAnalysis data={mfDetails} />
              </SectionCard>
              {topFiveStocks?.length > 0 && (
                <Holding stockList={topFiveStocks} title="Company Holdings" />
              )}
              {topFiveSectors?.length > 0 && (
                <SectorHolding
                  stockList={topFiveSectors}
                  title="Sector Holdings"
                />
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <SectionCard title="Expense Ratio & Exit Load" icon={Percent}>
                  <ExpenseRationAndExitLoad data={mfDetails} />
                </SectionCard>
                <SectionCard title="Fund Manager" icon={User}>
                  <FundManager data={mfDetails?.fund_manager_detail} />
                </SectionCard>
              </div>

              {mfDetails?.top_3_funds?.length || 0 > 0 ? (
                <SectionCard title="Compare Funds" icon={ArrowLeftRight}>
                  <CompareFund data={mfDetails} />
                </SectionCard>
              ) : (
                ''
              )}
            </div>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={scrollToSchemeData}
            className=" fixed bottom-24 right-5 z-20 group cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Scroll to top"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-brand/30 rounded-full animate-ping" />
              <div className="absolute inset-0 bg-brand/20 rounded-full animate-pulse" />
              <div className="relative w-14 h-14 flex items-center justify-center bg-gradient-to-br from-brand to-brand-dark text-white rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all duration-300">
                <ArrowUp className="w-6 h-6" />
              </div>
              <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900/90 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none backdrop-blur-sm border border-white/20">
                Back to top
              </span>
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="col-span-3 p-4 lg:p-6 flex items-center justify-center h-96">
          <SpinnerIcon className="w-24 h-24 text-white animate-spin fill-brand" />
        </div>
      )}
    </div>
  );
};

export default MFDetailPage;
