import dayjs from 'dayjs';
import { amountToCurrecyFormatter, exploreLabels } from '@corpcare/shared-ui';
import {
  TrendingUp,
  Wallet,
  Calendar,
  Layers,
  PieChart,
  Tag,
} from 'lucide-react';

export const Overview = ({ data }) => {
  const items = [
    {
      label: exploreLabels.nav,
      sub: data?.scheme_nav?.nav_date || '',
      value: `₹${amountToCurrecyFormatter(data?.scheme_nav?.nav || 0)}`,
      icon: TrendingUp,
    },
    {
      label: exploreLabels.MinInvestmentAmount,
      value: `₹${amountToCurrecyFormatter(data?.min_investment || 0)}`,
      icon: Wallet,
    },
    {
      label: exploreLabels.inceptionDate,
      value: data?.inception_date
        ? dayjs(data.inception_date).format('DD/MM/YYYY')
        : '-',
      icon: Calendar,
    },
    {
      label: exploreLabels.fundOption,
      value: data?.options,
      icon: Layers,
    },
    {
      label: exploreLabels.fundSize,
      value: `₹${amountToCurrecyFormatter(
        data?.scheme_debtquants?.corpus_crs || 0
      )} Cr`,
      icon: PieChart,
    },
    {
      label: exploreLabels.fundType,
      value: data?.fund_type,
      icon: Tag,
    },
  ];

  return (
    <div className="relative">
      <div className="flex overflow-x-auto rounded-2xl bg-white shadow-sm border border-gray-200 divide-x divide-gray-100">
        {items.map((item, index) => (
          <div
            key={index}
            className="group flex items-center gap-3 px-5 py-4 min-w-[180px] hover:bg-gray-50 transition-all duration-200"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100 text-gray-500 group-hover:bg-brand/10 group-hover:text-brand transition-all duration-200">
              <item.icon className="w-4 h-4" />
            </div>

            {/* Content */}
            <div className="min-w-0">
              <div className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">
                {item.label}
                {item.sub && (
                  <span className="ml-1 text-gray-400 normal-case">
                    ({item.sub})
                  </span>
                )}
              </div>

              <div className="text-sm font-bold text-gray-800 truncate">
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
