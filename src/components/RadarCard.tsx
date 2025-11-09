import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import metricsData from '../data/metrics.json';

interface RadarCardProps {
  player1Data?: { name: string; metrics: Record<string, number> };
  player2Data?: { name: string; metrics: Record<string, number> };
  metricKeys: string[];
  onDownload?: () => void;
  title?: string;
}

export function RadarCard({ player1Data, player2Data, metricKeys, onDownload, title }: RadarCardProps) {
  const { t } = useTranslation();

  const chartData = metricKeys.map((key) => ({
    metric: metricsData.labels[key as keyof typeof metricsData.labels] || key,
    player1: player1Data?.metrics[key] || 0,
    player2: player2Data?.metrics[key] || 0,
    fullMark: 100,
  }));

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title || 'Player Comparison'}
        </h3>
        {onDownload && (
          <button
            onClick={onDownload}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label={t('common.download')}
          >
            <Download className="w-4 h-4" />
            {t('common.download')}
          </button>
        )}
      </div>

      <div className="w-full h-[400px]" id="radar-chart">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData}>
            <PolarGrid stroke="#E5E7EB" className="dark:stroke-gray-700" />
            <PolarAngleAxis
              dataKey="metric"
              tick={{ fill: '#6B7280', fontSize: 12 }}
              className="dark:fill-gray-400"
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: '#9CA3AF', fontSize: 10 }}
            />
            {player1Data && (
              <Radar
                name={player1Data.name}
                dataKey="player1"
                stroke="#2563EB"
                fill="#2563EB"
                fillOpacity={0.3}
              />
            )}
            {player2Data && (
              <Radar
                name={player2Data.name}
                dataKey="player2"
                stroke="#22C55E"
                fill="#22C55E"
                fillOpacity={0.3}
              />
            )}
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E5E7EB',
                borderRadius: '6px',
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {!player1Data && !player2Data && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-900 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">{t('empty.selectPlayer')}</p>
        </div>
      )}
    </div>
  );
}
