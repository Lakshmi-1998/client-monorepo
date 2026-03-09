'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RxCross2 } from 'react-icons/rx';
import { BsPlus, BsArrowLeft } from 'react-icons/bs';
import { useSelector, useDispatch } from 'react-redux';
import Link from 'next/link';
import Head from 'next/head';
import {
  exploreLabels,
  amountToCurrecyFormatter,
  fixNumberToTwoDecimal,
  CompareChart,
  CompareModal,
  SectionCard,
} from '@corpcare/shared-ui';
import {
  deleteEmfiCode,
  useGetMFCompareData,
  IMFComparisonSchema,
} from '@corpcare/shared-api';
import {
  TrendingUp,
  User,
  Layers3,
  Gauge,
  Info,
  ClipboardList,
  PieChart,
  Briefcase,
  ArrowRight,
} from 'lucide-react';

interface userData {
  userReducer: { user_data: { entity_type: string } };
}

interface compareData {
  compareReducer: { amfi_code: string };
}

const MfCompare = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const { amfi_code } = useSelector(
    (store: compareData) => store.compareReducer
  );
  const { user_data } = useSelector((store: userData) => store.userReducer);
  const { mutate } = useGetMFCompareData();
  const dispatch = useDispatch();
  const [firstScheme, setFirstScheme] = useState<
    IMFComparisonSchema | undefined | null
  >(undefined);
  const [secondScheme, setSecondScheme] = useState<
    IMFComparisonSchema | undefined | null
  >(undefined);
  const [thirdScheme, setThirdScheme] = useState<
    IMFComparisonSchema | undefined | null
  >(undefined);

  useEffect(() => {
    mutate(
      {
        amfi_code: amfi_code,
      },
      {
        onSuccess(data) {
          if (data?.data?.scheme_1_details) {
            setFirstScheme(data?.data?.scheme_1_details);
          } else {
            setFirstScheme(undefined);
          }
          if (data?.data?.scheme_2_details) {
            setSecondScheme(data?.data?.scheme_2_details);
          } else {
            setSecondScheme(undefined);
          }
          if (data?.data?.scheme_3_details) {
            setThirdScheme(data?.data?.scheme_3_details);
          } else {
            setThirdScheme(undefined);
          }
        },
      }
    );
  }, [amfi_code]);

  return (
    <>
      <div className="flex items-center gap-4 p-2 border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Go back"
        >
          <BsArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-brand dark:text-white">
            {exploreLabels.compareFunds}
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {exploreLabels.depthComparisons}
          </p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <FundCard
            scheme={firstScheme}
            onRemove={() => {
              dispatch(deleteEmfiCode(firstScheme!.amfi_code));
              setFirstScheme(undefined);
            }}
            onAdd={() => setIsOpen(true)}
            showInvest
          />
          <FundCard
            scheme={secondScheme}
            onRemove={() => {
              dispatch(deleteEmfiCode(secondScheme!.amfi_code));
              setSecondScheme(undefined);
            }}
            onAdd={() => setIsOpen(true)}
            showInvest
          />
          <div className="hidden lg:block">
            <FundCard
              scheme={thirdScheme}
              onRemove={() => {
                dispatch(deleteEmfiCode(thirdScheme!.amfi_code));
                setThirdScheme(undefined);
              }}
              onAdd={() => setIsOpen(true)}
              showInvest
            />
          </div>
        </div>
        <SectionCard title="Performance" icon={TrendingUp}>
          <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl backdrop-blur-sm">
            <CompareChart
              firstMfCharData={firstScheme?.p2p_returns}
              firstSchemeName={firstScheme?.scheme_name || ''}
              secondMfCharData={secondScheme?.p2p_returns}
              secondSchemeName={secondScheme?.scheme_name || ''}
              thirdMfCharData={thirdScheme?.p2p_returns}
              thirdSchemeName={thirdScheme?.scheme_name || ''}
            />
          </div>
        </SectionCard>
        <SectionCard title="Fund Details" icon={ClipboardList}>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            <ComparisonRow
              label={exploreLabels.expenseRatio}
              value1={
                firstScheme?.scheme_debtquants?.expense_ratio
                  ? `${firstScheme.scheme_debtquants.expense_ratio}%`
                  : '-'
              }
              value2={
                secondScheme?.scheme_debtquants?.expense_ratio
                  ? `${secondScheme.scheme_debtquants.expense_ratio}%`
                  : '-'
              }
              value3={
                thirdScheme?.scheme_debtquants?.expense_ratio
                  ? `${thirdScheme.scheme_debtquants.expense_ratio}%`
                  : '-'
              }
            />
            <ComparisonRow
              label={exploreLabels.nav}
              value1={
                firstScheme?.scheme_nav?.nav ? (
                  <>
                    <span className="font-mono">
                      ₹{amountToCurrecyFormatter(firstScheme.scheme_nav.nav)}
                    </span>
                    {firstScheme.scheme_nav.nav_date && (
                      <span className="text-gray-500 text-xs ml-1">
                        ({firstScheme.scheme_nav.nav_date})
                      </span>
                    )}
                  </>
                ) : (
                  '-'
                )
              }
              value2={
                secondScheme?.scheme_nav?.nav ? (
                  <>
                    <span className="font-mono">
                      ₹{amountToCurrecyFormatter(secondScheme.scheme_nav.nav)}
                    </span>
                    {secondScheme.scheme_nav.nav_date && (
                      <span className="text-gray-500 text-xs ml-1">
                        ({secondScheme.scheme_nav.nav_date})
                      </span>
                    )}
                  </>
                ) : (
                  '-'
                )
              }
              value3={
                thirdScheme?.scheme_nav?.nav ? (
                  <>
                    <span className="font-mono">
                      ₹{amountToCurrecyFormatter(thirdScheme.scheme_nav.nav)}
                    </span>
                    {thirdScheme.scheme_nav.nav_date && (
                      <span className="text-gray-500 text-xs ml-1">
                        ({thirdScheme.scheme_nav.nav_date})
                      </span>
                    )}
                  </>
                ) : (
                  '-'
                )
              }
            />
            <ComparisonRow
              label={exploreLabels.fundStarted}
              value1={firstScheme?.inception_date || '-'}
              value2={secondScheme?.inception_date || '-'}
              value3={thirdScheme?.inception_date || '-'}
            />
            <ComparisonRow
              label={exploreLabels.fundSize}
              value1={
                firstScheme?.fund_size
                  ? `₹${amountToCurrecyFormatter(firstScheme.fund_size)} Cr`
                  : '-'
              }
              value2={
                secondScheme?.fund_size
                  ? `₹${amountToCurrecyFormatter(secondScheme.fund_size)} Cr`
                  : '-'
              }
              value3={
                thirdScheme?.fund_size
                  ? `₹${amountToCurrecyFormatter(thirdScheme.fund_size)} Cr`
                  : '-'
              }
            />
            <ComparisonRow
              label={exploreLabels.exitload}
              value1={firstScheme?.exit_load || '-'}
              value2={secondScheme?.exit_load || '-'}
              value3={thirdScheme?.exit_load || '-'}
              isLast
            />
          </div>
        </SectionCard>
        <SectionCard title={exploreLabels.returns} icon={TrendingUp}>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            <ComparisonRow
              label={exploreLabels.yr1}
              value1={
                firstScheme?.p2p_returns?.year_1
                  ? `${fixNumberToTwoDecimal(firstScheme.p2p_returns.year_1)}%`
                  : '-'
              }
              value2={
                secondScheme?.p2p_returns?.year_1
                  ? `${fixNumberToTwoDecimal(secondScheme.p2p_returns.year_1)}%`
                  : '-'
              }
              value3={
                thirdScheme?.p2p_returns?.year_1
                  ? `${fixNumberToTwoDecimal(thirdScheme.p2p_returns.year_1)}%`
                  : '-'
              }
            />
            <ComparisonRow
              label={exploreLabels.yr3}
              value1={
                firstScheme?.p2p_returns?.year_3
                  ? `${fixNumberToTwoDecimal(firstScheme.p2p_returns.year_3)}%`
                  : '-'
              }
              value2={
                secondScheme?.p2p_returns?.year_3
                  ? `${fixNumberToTwoDecimal(secondScheme.p2p_returns.year_3)}%`
                  : '-'
              }
              value3={
                thirdScheme?.p2p_returns?.year_3
                  ? `${fixNumberToTwoDecimal(thirdScheme.p2p_returns.year_3)}%`
                  : '-'
              }
            />
            <ComparisonRow
              label={exploreLabels.yr5}
              value1={
                firstScheme?.p2p_returns?.year_5
                  ? `${fixNumberToTwoDecimal(firstScheme.p2p_returns.year_5)}%`
                  : '-'
              }
              value2={
                secondScheme?.p2p_returns?.year_5
                  ? `${fixNumberToTwoDecimal(secondScheme.p2p_returns.year_5)}%`
                  : '-'
              }
              value3={
                thirdScheme?.p2p_returns?.year_5
                  ? `${fixNumberToTwoDecimal(thirdScheme.p2p_returns.year_5)}%`
                  : '-'
              }
              isLast
            />
          </div>
        </SectionCard>
        <SectionCard title={exploreLabels.holdingAnalysis} icon={Layers3}>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            <div className="py-3 grid grid-cols-1 lg:grid-cols-4 gap-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 lg:col-span-1">
                <PieChart className="w-4 h-4" />
                <span>{exploreLabels.top3Sectors}</span>
              </div>
              <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-4">
                <FundHoldingsList holdings={firstScheme?.sector_holdings} />
                <FundHoldingsList holdings={secondScheme?.sector_holdings} />
                <div className="hidden lg:block">
                  <FundHoldingsList holdings={thirdScheme?.sector_holdings} />
                </div>
              </div>
            </div>
            <div className="py-3 grid grid-cols-1 lg:grid-cols-4 gap-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 lg:col-span-1">
                <Briefcase className="w-4 h-4" />
                <span>{exploreLabels.top5Holdings}</span>
              </div>
              <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-4">
                <FundHoldingsList holdings={firstScheme?.company_holdings} />
                <FundHoldingsList holdings={secondScheme?.company_holdings} />
                <div className="hidden lg:block">
                  <FundHoldingsList holdings={thirdScheme?.company_holdings} />
                </div>
              </div>
            </div>
          </div>
        </SectionCard>
        <SectionCard title={exploreLabels.riskMeasures} icon={Gauge}>
          <div className="divide-y divide-gray-200 ">
            <ComparisonRow
              label={exploreLabels.standardDeviation}
              value1={
                firstScheme?.risk_ratios?.standard_deviation
                  ? fixNumberToTwoDecimal(
                      firstScheme.risk_ratios.standard_deviation
                    )
                  : '-'
              }
              value2={
                secondScheme?.risk_ratios?.standard_deviation
                  ? fixNumberToTwoDecimal(
                      secondScheme.risk_ratios.standard_deviation
                    )
                  : '-'
              }
              value3={
                thirdScheme?.risk_ratios?.standard_deviation
                  ? fixNumberToTwoDecimal(
                      thirdScheme.risk_ratios.standard_deviation
                    )
                  : '-'
              }
            />
            <ComparisonRow
              label={exploreLabels.sharp}
              value1={
                firstScheme?.risk_ratios?.sharpe_ratio
                  ? fixNumberToTwoDecimal(firstScheme.risk_ratios.sharpe_ratio)
                  : '-'
              }
              value2={
                secondScheme?.risk_ratios?.sharpe_ratio
                  ? fixNumberToTwoDecimal(secondScheme.risk_ratios.sharpe_ratio)
                  : '-'
              }
              value3={
                thirdScheme?.risk_ratios?.sharpe_ratio
                  ? fixNumberToTwoDecimal(thirdScheme.risk_ratios.sharpe_ratio)
                  : '-'
              }
            />
            <ComparisonRow
              label={exploreLabels.beta}
              value1={
                firstScheme?.risk_ratios?.beta
                  ? fixNumberToTwoDecimal(firstScheme.risk_ratios.beta)
                  : '-'
              }
              value2={
                secondScheme?.risk_ratios?.beta
                  ? fixNumberToTwoDecimal(secondScheme.risk_ratios.beta)
                  : '-'
              }
              value3={
                thirdScheme?.risk_ratios?.beta
                  ? fixNumberToTwoDecimal(thirdScheme.risk_ratios.beta)
                  : '-'
              }
            />
            <ComparisonRow
              label={exploreLabels.upsideCapture}
              value1={
                firstScheme?.risk_ratios?.upside_capture_ratio
                  ? fixNumberToTwoDecimal(
                      firstScheme.risk_ratios.upside_capture_ratio
                    )
                  : '-'
              }
              value2={
                secondScheme?.risk_ratios?.upside_capture_ratio
                  ? fixNumberToTwoDecimal(
                      secondScheme.risk_ratios.upside_capture_ratio
                    )
                  : '-'
              }
              value3={
                thirdScheme?.risk_ratios?.upside_capture_ratio
                  ? fixNumberToTwoDecimal(
                      thirdScheme.risk_ratios.upside_capture_ratio
                    )
                  : '-'
              }
            />
            <ComparisonRow
              label={exploreLabels.downsideCapture}
              value1={
                firstScheme?.risk_ratios?.downside_capture_ratio
                  ? fixNumberToTwoDecimal(
                      firstScheme.risk_ratios.downside_capture_ratio
                    )
                  : '-'
              }
              value2={
                secondScheme?.risk_ratios?.downside_capture_ratio
                  ? fixNumberToTwoDecimal(
                      secondScheme.risk_ratios.downside_capture_ratio
                    )
                  : '-'
              }
              value3={
                thirdScheme?.risk_ratios?.downside_capture_ratio
                  ? fixNumberToTwoDecimal(
                      thirdScheme.risk_ratios.downside_capture_ratio
                    )
                  : '-'
              }
              isLast
            />
          </div>
        </SectionCard>
        <SectionCard title={exploreLabels.fundManager} icon={User}>
          <ComparisonRow
            label={exploreLabels.name}
            value1={firstScheme?.fund_manager || '-'}
            value2={secondScheme?.fund_manager || '-'}
            value3={thirdScheme?.fund_manager || '-'}
            isLast
          />
        </SectionCard>
        <SectionCard title={exploreLabels.aboutFund} icon={Info}>
          <ComparisonRow
            label={exploreLabels.launchDate}
            value1={firstScheme?.inception_date || '-'}
            value2={secondScheme?.inception_date || '-'}
            value3={thirdScheme?.inception_date || '-'}
            isLast
          />
        </SectionCard>
      </div>

      <CompareModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        user_data={user_data || null}
      />
    </>
  );
};

export default MfCompare;

interface FundCardProps {
  scheme?: IMFComparisonSchema | null;
  onRemove: () => void;
  onAdd: () => void;
  showInvest?: boolean;
}

const FundCard = ({
  scheme,
  onRemove,
  onAdd,
  showInvest = false,
}: FundCardProps) => {
  if (!scheme) {
    return <EmptyState onClick={onAdd} label={exploreLabels.addFund} />;
  }
  return (
    <div className="group relative h-full perspective">
      <div className="absolute -inset-[1px] rounded-3xl bg-brand opacity-0  transition-all duration-700" />
      <div className="relative h-full rounded-3xl overflow-hidden backdrop-blur-2xl bg-white/70 border-brand  shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] group-hover:-translate-y-1 flex flex-col">
        <div className="h-[3px] w-full bg-brand animate-pulse" />
        <div className="p-6 flex-1">
          <div className="flex justify-between items-start gap-3">
            <h3 className="font-bold text-brand text-sm leading-snug">
              {scheme.scheme_name}
            </h3>
            <button
              onClick={onRemove}
              className="text-gray-400 hover:text-red-500  transition-all duration-300 shrink-0"
              aria-label="Remove fund"
            >
              <RxCross2 className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="px-3 py-1 rounded-full bg-gray-100  text-gray-600 ">
              {scheme?.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primaryColor/10 to-secondaryColor/10 text-primaryColor ">
              {scheme?.fund_category}
            </span>
          </div>
        </div>
        {showInvest && (
          <Link
            href={`/explore/mutual-funds/mf-details?amfi_code=${scheme.amfi_code}`}
            className="relative overflow-hidden group/invest"
          >
            <div className="absolute inset-0 bg-brand  opacity-90 group-hover/invest:opacity-100 transition duration-500" />
            <div className="absolute inset-0 translate-x-[-100%] group-hover/invest:translate-x-[100%] bg-brand skew-x-12 transition-transform duration-1000" />
            <div className="relative py-3 flex items-center justify-center gap-2 text-white font-bold tracking-widest text-xs uppercase backdrop-blur-md group cursor-pointer">
              {exploreLabels.investNow}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Link>
        )}
      </div>
    </div>
  );
};

const EmptyState = ({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) => (
  <div
    onClick={onClick}
    className="relative group h-full rounded-3xl border border-dashed border-gray-300/50  flex flex-col items-center justify-center p-10 cursor-pointer overflow-hidden transition-all duration-500 hover:border-primaryColor"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-primaryColor/5 via-transparent to-secondaryColor/10 opacity-0 group-hover:opacity-100 transition duration-700" />
    <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-primaryColor to-secondaryColor flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
      <BsPlus className="w-8 h-8  transition-transform duration-700" />
    </div>
    <h4 className="mt-5 text-sm font-semibold text-gray-600  group-hover:text-primaryColor transition-colors duration-300">
      {label}
    </h4>
    <p className="text-xs text-gray-400 mt-1">
      {exploreLabels.comparingPerformance}
    </p>
  </div>
);

const ComparisonRow = ({
  label,
  value1,
  value2,
  value3,
  isLast = false,
}: {
  label: React.ReactNode;
  value1: React.ReactNode;
  value2: React.ReactNode;
  value3: React.ReactNode;
  isLast?: boolean;
}) => (
  <div
    className={`py-3 grid grid-cols-1 lg:grid-cols-4 gap-2 text-sm ${
      !isLast ? 'border-b border-gray-200 ' : ''
    }`}
  >
    <div className="flex items-center gap-2 text-gray-600  lg:col-span-1">
      {label}
    </div>
    <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="text-gray-900  font-mono">{value1}</div>
      <div className="text-gray-900  font-mono">{value2}</div>
      <div className="hidden lg:block text-gray-900  font-mono">{value3}</div>
    </div>
  </div>
);

const FundHoldingsList = ({ holdings }: { holdings?: any[] }) => {
  if (!holdings || holdings.length === 0)
    return <span className="text-gray-400">-</span>;
  return (
    <div className="space-y-1">
      {holdings.slice(0, 3).map((item, idx) => (
        <div key={idx} className="text-sm">
          <span className="text-gray-900 ">
            {item.industry_name || item.company_name}
          </span>{' '}
          <span className="text-gray-600  font-mono">
            ({fixNumberToTwoDecimal(item.exposure)}%)
          </span>
        </div>
      ))}
    </div>
  );
};
