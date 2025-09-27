import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import useScrollReveal from '../hooks/useScrollReveal';
import { useTheme } from './ThemeContext';
import { useLanguage } from './LanguageContext';

interface TooltipPayload {
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
  manualProcessKey: string;
  withFoundlabKey: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
  manualProcessKey,
  withFoundlabKey,
}) => {
  if (active && payload && payload.length) {
    const manualData = payload.find((p) => p.name === manualProcessKey);
    const foundlabData = payload.find((p) => p.name === withFoundlabKey);

    if (!manualData || !foundlabData) {
      return null;
    }

    const manualTime = manualData.value;
    const foundlabTime = foundlabData.value;
    const timeSaved = manualTime - foundlabTime;
    const reduction =
      manualTime > 0 ? ((manualTime - foundlabTime) / manualTime) * 100 : 0;

    return (
      <div className="glass-effect p-4 rounded-lg border border-white/20 text-sm shadow-lg">
        <p className="font-bold text-[var(--text-primary)] mb-2 text-base">
          {label}
        </p>
        <div className="space-y-1">
          <p
            style={{ color: manualData.color }}
          >{`${manualProcessKey}: ${manualTime} min`}</p>
          <p
            style={{ color: foundlabData.color }}
          >{`${withFoundlabKey}: ${foundlabTime} min`}</p>
        </div>
        <div className="border-t border-[var(--glass-border)] my-2"></div>
        <div className="space-y-1">
          <p className="text-[var(--text-secondary)]">{`Time Saved: ${timeSaved} min`}</p>
          <p className="font-bold text-[var(--accent-secondary)]">{`Efficiency Gain: ${reduction.toFixed(0)}%`}</p>
        </div>
      </div>
    );
  }
  return null;
};

const PerformanceChart: React.FC = () => {
  useScrollReveal('.performance-chart-reveal');
  const { theme } = useTheme();
  const { t } = useLanguage();

  const manualProcessKey = t('performanceChart.manualProcess');
  const withFoundlabKey = t('performanceChart.withFoundlab');

  const chartData = [
    {
      name: t('performanceChart.tasks.compliance'),
      [manualProcessKey]: 480,
      [withFoundlabKey]: 15,
    },
    {
      name: t('performanceChart.tasks.dueDiligence'),
      [manualProcessKey]: 960,
      [withFoundlabKey]: 60,
    },
    {
      name: t('performanceChart.tasks.regulatoryReport'),
      [manualProcessKey]: 120,
      [withFoundlabKey]: 5,
    },
  ];

  const axisColor = theme === 'dark' ? '#888888' : '#6B7280';
  const gridColor =
    theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';
  const legendColor = theme === 'dark' ? '#EAEAEA' : '#1F2937';

  return (
    <section className="section-container py-20 md:py-32">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-16 scroll-reveal">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent-primary)] mb-4">
            {t('performanceChart.supertitle')}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">
            {t('performanceChart.title')}
          </h3>
          <p className="max-w-3xl mx-auto text-lg text-[var(--text-subtle)] mt-4">
            {t('performanceChart.subtitle')}
          </p>
        </div>
        <div
          className="glass-effect p-8 rounded-2xl performance-chart-reveal"
          style={{ transitionDelay: '0.2s' }}
        >
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={chartData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="name"
                stroke={axisColor}
                tick={{ fill: axisColor, fontSize: 12 }}
              />
              <YAxis
                stroke={axisColor}
                tick={{ fill: axisColor }}
                label={{
                  value: t('performanceChart.yAxisLabel'),
                  angle: -90,
                  position: 'insideLeft',
                  fill: axisColor,
                }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(0, 255, 209, 0.05)' }}
                content={
                  <CustomTooltip
                    manualProcessKey={manualProcessKey}
                    withFoundlabKey={withFoundlabKey}
                  />
                }
              />
              <Legend
                wrapperStyle={{ color: legendColor, paddingTop: '20px' }}
              />
              <Bar
                dataKey={manualProcessKey}
                fill="var(--accent-primary)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey={withFoundlabKey}
                fill="var(--accent-secondary)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default PerformanceChart;
