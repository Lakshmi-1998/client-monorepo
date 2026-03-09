'use client';
import { FunctionComponent, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { p2pReturnSchema } from '@corpcare/shared-api';
import {
  fixNumberToTwoDecimal,
  useWindowDimensions,
} from '@corpcare/shared-ui';

const CustomizedDot: any = ({ cx, cy, stroke }) => (
  <g>
    <circle
      cx={cx}
      cy={cy}
      r={8}
      fill="white"
      stroke={stroke}
      strokeWidth={2}
    />
    <circle cx={cx} cy={cy} r={4} fill={stroke} />
  </g>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-2xl border border-white/30 p-3">
        <p className="text-gray-800 font-semibold text-sm mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-gray-600">{entry.name}:</span>
            <span className="font-mono font-medium text-gray-900">
              {entry.value}%
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const CompareChart = ({
  firstMfCharData,
  secondMfCharData,
  thirdMfCharData,
  firstSchemeName,
  secondSchemeName,
  thirdSchemeName,
}: {
  firstMfCharData?: p2pReturnSchema;
  secondMfCharData?: p2pReturnSchema;
  thirdMfCharData?: p2pReturnSchema;
  firstSchemeName: string;
  secondSchemeName: string;
  thirdSchemeName: string;
}) => {
  const { width } = useWindowDimensions();
  const [hoveredSeries, setHoveredSeries] = useState<string | null>(null);

  const visibleSeries = {
    first: !!firstMfCharData,
    second: !!secondMfCharData,
    third: !!thirdMfCharData,
  };

  const compareChartData = [
    {
      name: '1M',
      first: fixNumberToTwoDecimal(firstMfCharData?.month_1 || 0),
      second: fixNumberToTwoDecimal(secondMfCharData?.month_1 || 0),
      third: fixNumberToTwoDecimal(thirdMfCharData?.month_1 || 0),
    },
    {
      name: '3M',
      first: fixNumberToTwoDecimal(firstMfCharData?.month_3 || 0),
      second: fixNumberToTwoDecimal(secondMfCharData?.month_3 || 0),
      third: fixNumberToTwoDecimal(thirdMfCharData?.month_3 || 0),
    },
    {
      name: '6M',
      first: fixNumberToTwoDecimal(firstMfCharData?.month_6 || 0),
      second: fixNumberToTwoDecimal(secondMfCharData?.month_6 || 0),
      third: fixNumberToTwoDecimal(thirdMfCharData?.month_6 || 0),
    },
    {
      name: '1Y',
      first: fixNumberToTwoDecimal(firstMfCharData?.year_1 || 0),
      second: fixNumberToTwoDecimal(secondMfCharData?.year_1 || 0),
      third: fixNumberToTwoDecimal(thirdMfCharData?.year_1 || 0),
    },
    {
      name: '3Y',
      first: fixNumberToTwoDecimal(firstMfCharData?.year_3 || 0),
      second: fixNumberToTwoDecimal(secondMfCharData?.year_3 || 0),
      third: fixNumberToTwoDecimal(thirdMfCharData?.year_3 || 0),
    },
    {
      name: '5Y',
      first: fixNumberToTwoDecimal(firstMfCharData?.year_5 || 0),
      second: fixNumberToTwoDecimal(secondMfCharData?.year_5 || 0),
      third: fixNumberToTwoDecimal(thirdMfCharData?.year_5 || 0),
    },
    {
      name: width < 1000 ? 'S.I.' : 'Since Inception',
      first: fixNumberToTwoDecimal(firstMfCharData?.since_inception || 0),
      second: fixNumberToTwoDecimal(secondMfCharData?.since_inception || 0),
      third: fixNumberToTwoDecimal(thirdMfCharData?.since_inception || 0),
    },
  ];

  const colors = {
    first: '#c5a265',
    second: '#EADF83',
    third: '#706698',
  };

  const getOpacity = (key: string) => {
    if (!hoveredSeries) return 1;
    return hoveredSeries === key ? 1 : 0.2;
  };

  return (
    <div className="w-full outline-none focus:outline-none">
      <div className="flex flex-wrap gap-6 mb-4 justify-center lg:justify-start">
        {visibleSeries.first && (
          <div
            className="flex items-center gap-2 cursor-pointer"
            onMouseEnter={() => setHoveredSeries('first')}
            onMouseLeave={() => setHoveredSeries(null)}
            style={{ opacity: getOpacity('first') }}
          >
            <span
              className="w-4 h-4 rounded-full"
              style={{ background: colors.first }}
            />
            <span className="text-sm font-medium text-gray-700">
              {firstSchemeName}
            </span>
          </div>
        )}

        {visibleSeries.second && (
          <div
            className="flex items-center gap-2 cursor-pointer"
            onMouseEnter={() => setHoveredSeries('second')}
            onMouseLeave={() => setHoveredSeries(null)}
            style={{ opacity: getOpacity('second') }}
          >
            <span
              className="w-4 h-4 rounded-full"
              style={{ background: colors.second }}
            />
            <span className="text-sm font-medium text-gray-700">
              {secondSchemeName}
            </span>
          </div>
        )}

        {visibleSeries.third && (
          <div
            className="flex items-center gap-2 cursor-pointer"
            onMouseEnter={() => setHoveredSeries('third')}
            onMouseLeave={() => setHoveredSeries(null)}
            style={{ opacity: getOpacity('third') }}
          >
            <span
              className="w-4 h-4 rounded-full"
              style={{ background: colors.third }}
            />
            <span className="text-sm font-medium text-gray-700">
              {thirdSchemeName}
            </span>
          </div>
        )}
      </div>
      <div className="relative -ml-2" style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer>
          <AreaChart
            data={compareChartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#f0f0f0"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickMargin={10}
            />

            <YAxis
              tickFormatter={(value) => `${value}%`}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
              width={40}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: '#aaa', strokeWidth: 1 }}
            />

            {visibleSeries.first && (
              <Area
                type="monotone"
                dataKey="first"
                stroke={colors.first}
                strokeWidth={hoveredSeries === 'first' ? 3 : 2}
                fillOpacity={0}
                dot={false}
                activeDot={<CustomizedDot stroke={colors.first} />}
                opacity={getOpacity('first')}
              />
            )}

            {visibleSeries.second && (
              <Area
                type="monotone"
                dataKey="second"
                stroke={colors.second}
                strokeWidth={hoveredSeries === 'second' ? 3 : 2}
                fillOpacity={0}
                dot={false}
                activeDot={<CustomizedDot stroke={colors.second} />}
                opacity={getOpacity('second')}
              />
            )}

            {visibleSeries.third && (
              <Area
                type="monotone"
                dataKey="third"
                stroke={colors.third}
                strokeWidth={hoveredSeries === 'third' ? 3 : 2}
                fillOpacity={0}
                dot={false}
                activeDot={<CustomizedDot stroke={colors.third} />}
                opacity={getOpacity('third')}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <style jsx global>{`
        .recharts-wrapper:focus,
        .recharts-surface:focus,
        svg:focus {
          outline: none !important;
        }
      `}</style>
    </div>
  );
};
