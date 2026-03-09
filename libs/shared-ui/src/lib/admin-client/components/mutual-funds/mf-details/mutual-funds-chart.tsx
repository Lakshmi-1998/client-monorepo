'use client';
import { useWindowDimensions } from '@corpcare/shared-ui';
import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface CharData {
  name: string | number;
  month_1: number;
  month_3: number;
  month_6: number;
  year_1: number;
  year_3: number;
  year_5: number;
  inception: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-2xl border border-white/30 p-3">
        <p className="text-gray-800 font-semibold text-sm mb-2">{label}</p>
        {payload.map((entry: any, index: number) => {
          const colors = ['#c5a265', '#eadf83', '#706698'];
          return (
            <div key={index} className="flex items-center gap-2 text-sm">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors[index % colors.length] }}
              />
              <span className="text-gray-600">{entry.name}:</span>
              <span className="font-mono font-medium text-gray-900">
                {entry.value}%
              </span>
            </div>
          );
        })}
      </div>
    );
  }
  return null;
};

export const MutualFundsChart = ({
  chartData,
  categoryAverage,
  benchmarkData,
}: {
  chartData?: CharData;
  categoryAverage?: CharData | null;
  benchmarkData?: CharData | null;
}) => {
  const { width } = useWindowDimensions();
  const [hoveredLine, setHoveredLine] = useState<string | null>(null);

  const chartDataRef = [
    {
      name: '1M',
      Scheme: chartData?.month_1,
      Benchmark: benchmarkData?.month_1,
      'Category Average': categoryAverage?.month_1,
    },
    {
      name: '3M',
      Scheme: chartData?.month_3,
      Benchmark: benchmarkData?.month_3,
      'Category Average': categoryAverage?.month_3,
    },
    {
      name: '6M',
      Scheme: chartData?.month_6,
      Benchmark: benchmarkData?.month_6,
      'Category Average': categoryAverage?.month_6,
    },
    {
      name: '1Y',
      Scheme: chartData?.year_1,
      Benchmark: benchmarkData?.year_1,
      'Category Average': categoryAverage?.year_1,
    },
    {
      name: '3Y',
      Scheme: chartData?.year_3,
      Benchmark: benchmarkData?.year_3,
      'Category Average': categoryAverage?.year_3,
    },
    {
      name: '5Y',
      Scheme: chartData?.year_5,
      Benchmark: benchmarkData?.year_5,
      'Category Average': categoryAverage?.year_5,
    },
    {
      name: width < 1000 ? 'S.I.' : 'Since Inception',
      Scheme: chartData?.inception,
      Benchmark: benchmarkData?.inception,
      'Category Average': categoryAverage?.inception,
    },
  ];

  const colors = {
    Scheme: '#c5a265',
    Benchmark: '#eadf83',
    'Category Average': '#706698',
  };

  const getLineOpacity = (dataKey: string) => {
    if (!hoveredLine) return 1;
    return hoveredLine === dataKey ? 1 : 0.2;
  };

  const CustomizedDot = (props: any) => {
    const { cx, cy, stroke } = props;
    return (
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
  };

  return (
    <div className="w-full outline-none focus:outline-none">
      <div className="flex flex-wrap gap-6 mb-4 justify-center lg:justify-start">
        {Object.entries(colors).map(([key, color]) => (
          <div
            key={key}
            className="flex items-center gap-2 cursor-pointer"
            onMouseEnter={() => setHoveredLine(key)}
            onMouseLeave={() => setHoveredLine(null)}
            style={{ opacity: hoveredLine && hoveredLine !== key ? 0.5 : 1 }}
          >
            <span
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-sm font-medium text-gray-700">
              {key === 'Scheme'
                ? chartData?.name
                : key === 'Benchmark'
                ? benchmarkData?.name
                : categoryAverage?.name}
            </span>
          </div>
        ))}
      </div>

      {/* Chart Container — Focus Removed */}
      <div
        className="relative -ml-2 outline-none focus:outline-none"
        style={{ width: '100%', height: 320, outline: 'none' }}
      >
        <ResponsiveContainer>
          <AreaChart
            data={chartDataRef}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            style={{ outline: 'none' }}
          >
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />

            <YAxis
              width={40}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />

            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: '#aaa', strokeWidth: 1 }}
            />

            <Area
              type="monotone"
              dataKey="Scheme"
              stroke={colors.Scheme}
              strokeWidth={hoveredLine === 'Scheme' ? 3 : 2}
              fill="url(#colorScheme)"
              dot={false}
              activeDot={<CustomizedDot stroke={colors.Scheme} />}
              opacity={getLineOpacity('Scheme')}
            />

            <Area
              type="monotone"
              dataKey="Benchmark"
              stroke={colors.Benchmark}
              strokeWidth={hoveredLine === 'Benchmark' ? 3 : 2}
              fill="url(#colorBenchmark)"
              dot={false}
              activeDot={<CustomizedDot stroke={colors.Benchmark} />}
              opacity={getLineOpacity('Benchmark')}
            />

            <Area
              type="monotone"
              dataKey="Category Average"
              stroke={colors['Category Average']}
              strokeWidth={
                hoveredLine === 'Category Average' ? 3 : 2
              }
              fill="url(#colorCategory)"
              dot={false}
              activeDot={
                <CustomizedDot stroke={colors['Category Average']} />
              }
              opacity={getLineOpacity('Category Average')}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Global Fix (Important for Recharts SVG Focus) */}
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