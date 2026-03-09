import { useState } from 'react';
import { PieChart, Pie, Sector, Tooltip, Cell } from 'recharts';
import {
  amountToCurrecyFormatter,
  fixNumberToTwoDecimal,
  exploreLabels,
} from '@corpcare/shared-ui';
import {
  PieChart as PieChartIcon,
  TrendingUp,
  Scale,
  Wallet,
  Activity,
  BarChart3,
} from 'lucide-react';

// Color palette (kept from original but can be adjusted)
const colors = [
  '#4D4471',
  '#D17DA3',
  '#D1B27B',
  '#77C3A8',
  '#EAE083',
  '#9fc3c3',
  '#79abac',
  '#d9e7e7',
  '#9FACC1',
  '#b3cfcf',
  '#597194',
  '#d2d9e3',
  '#7C8FAB',
  '#FF9933',
  '#30D26F',
];

// Custom active shape for pie chart with percentage
const renderActiveShape = (props: any) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
    percent,
  } = props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        className="transition-all duration-300"
      />
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        fillOpacity={0.8}
      />
      <text
        x={cx}
        y={cy - 10}
        dy={8}
        textAnchor="middle"
        fill="#1f2937"
        className="text-sm font-semibold"
      >
        {payload.name}
      </text>
      <text
        x={cx}
        y={cy + 10}
        dy={8}
        textAnchor="middle"
        fill="#6b7280"
        className="text-xs"
      >
        {(percent * 100).toFixed(2)}%
      </text>
    </g>
  );
};

// Custom tooltip with better styling
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-xl border border-gray-100 p-3">
        <p className="text-gray-800 font-medium text-sm">{payload[0].name}</p>
        <p className="text-gray-900 font-bold text-base">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

// Reusable ratio item component
const RatioItem = ({ label, value, icon: Icon, className = '' }) => (
  <div
    className={`flex items-center justify-between p-3 border-b border-gray-100 last:border-0 ${className}`}
  >
    <div className="flex items-center gap-2">
      {Icon && <Icon className="w-4 h-4 text-gray-400" />}
      <span className="text-sm text-gray-600">{label}</span>
    </div>
    <span className="text-sm font-semibold text-gray-900 font-mono">
      {typeof value === 'number'
        ? fixNumberToTwoDecimal(value)
        : value !== '' && value !== null && value !== undefined
        ? value
        : '-'}
    </span>
  </div>
);

export const HoldingAnalysis = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Prepare pie data
  const pieData = data?.asset_class_composition
    ? data.asset_class_composition.map((val, index) => ({
        name: val.security_class,
        value: fixNumberToTwoDecimal(val.exposure),
        fill: colors[index % colors.length],
      }))
    : [];

  const onPieEnter = (_, index) => setActiveIndex(index);

  // Advanced ratios data array for mapping
  const advancedRatios = [
    {
      label: 'Sharpe',
      value: data?.risk_ratios?.sharpe_ratio,
      icon: TrendingUp,
    },
    {
      label: exploreLabels.information,
      value: data?.risk_ratios?.information_ratio,
      icon: Activity,
    },
    {
      label: exploreLabels.treynor,
      value: data?.risk_ratios?.treynor_ratio,
      icon: Scale,
    },
    {
      label: exploreLabels.upCapture,
      value: data?.risk_ratios?.upside_capture_ratio,
      icon: TrendingUp,
    },
    {
      label: exploreLabels.downCapture,
      value: data?.risk_ratios?.downside_capture_ratio,
      icon: TrendingUp,
    },
    {
      label: exploreLabels.standardDeviation,
      value: data?.risk_ratios?.standard_deviation,
      icon: BarChart3,
    },
    { label: 'Beta', value: data?.risk_ratios?.beta, icon: Activity },
    {
      label: exploreLabels.portfolioTurnover,
      value: data?.scheme_debtquants?.portfolio_turnover,
      icon: TrendingUp,
    },
    {
      label: exploreLabels.modifiedDuration,
      value: data?.scheme_debtquants?.m_duration_years,
      icon: Scale,
    },
    {
      label: exploreLabels.averageTenor,
      value: data?.scheme_debtquants?.avg_tenor_years,
      icon: Scale,
    },
    {
      label: exploreLabels.yieldtoMaturity,
      value: data?.scheme_debtquants?.ytm,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main grid: left column for pie chart + legend, right column for advanced ratios */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Equity/Debt/Cash Split Card */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              {exploreLabels.equityDebtCashSplit}
            </h3>
          </div>
          <div className="p-4">
            <div className="flex justify-center">
              <PieChart width={260} height={260}>
                <Tooltip content={<CustomTooltip />} />
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  innerRadius={70}
                  outerRadius={90}
                  onMouseEnter={onPieEnter}
                  dataKey="value"
                  paddingAngle={2}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </div>
            {/* Legend below pie */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.fill }}
                  />
                  <span className="text-gray-700 truncate" title={item.name}>
                    {item.name}
                  </span>
                  <span className="ml-auto font-mono text-gray-900">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column - Advanced Ratios Card (spans 2 columns) */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              {exploreLabels.advancedRatios}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="divide-y divide-gray-100">
              {advancedRatios.slice(0, 6).map((ratio, idx) => (
                <RatioItem key={idx} {...ratio} />
              ))}
            </div>
            <div className="divide-y divide-gray-100">
              {advancedRatios.slice(6).map((ratio, idx) => (
                <RatioItem key={idx} {...ratio} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row - Minimum Investment Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            {exploreLabels.minimumInvestmentAmounts}
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          <RatioItem
            label={exploreLabels.minFor1stInvestment}
            value={`₹${amountToCurrecyFormatter(data?.min_investment || 0)}`}
            icon={Wallet}
            className="border-b sm:border-b-0"
          />
          <RatioItem
            label={exploreLabels.minFor2ndInvestmentOnwards}
            value={`₹${amountToCurrecyFormatter(
              data?.min_second_invsetment || 0
            )}`}
            icon={Wallet}
          />
        </div>
      </div>
    </div>
  );
};
