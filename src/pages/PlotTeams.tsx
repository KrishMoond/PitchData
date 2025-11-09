import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../components/Container';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';
import { Download } from 'lucide-react';
import { exportChartToImage } from '../utils/export';
import { SEO } from '../utils/seo';
import teamsData from '../data/teams.json';
import metricsData from '../data/metrics.json';

export function PlotTeams() {
  const { t } = useTranslation();
  const [xMetric, setXMetric] = useState('xg_p90');
  const [yMetric, setYMetric] = useState('goals_p90');
  const [showMedian, setShowMedian] = useState(true);
  const [selectedLeagues, setSelectedLeagues] = useState<string[]>(['Premier League', 'La Liga']);

  const allMetrics = Object.keys(teamsData[0].metrics);
  const leagues = Array.from(new Set(teamsData.map((t) => t.league)));

  const filteredTeams = teamsData.filter((team) =>
    selectedLeagues.length === 0 || selectedLeagues.includes(team.league)
  );

  const chartData = filteredTeams.map((team) => ({
    name: team.name,
    x: team.metrics[xMetric as keyof typeof team.metrics] || 0,
    y: team.metrics[yMetric as keyof typeof team.metrics] || 0,
    league: team.league,
  }));

  const xValues = chartData.map((d) => d.x);
  const yValues = chartData.map((d) => d.y);
  const medianX = xValues.length > 0 ? xValues.sort((a, b) => a - b)[Math.floor(xValues.length / 2)] : 0;
  const medianY = yValues.length > 0 ? yValues.sort((a, b) => a - b)[Math.floor(yValues.length / 2)] : 0;

  const handleDownload = () => {
    exportChartToImage('scatter-chart', 'team-plot.png');
  };

  const toggleLeague = (league: string) => {
    setSelectedLeagues((prev) =>
      prev.includes(league) ? prev.filter((l) => l !== league) : [...prev, league]
    );
  };

  return (
    <>
      <SEO
        title="Plot Teams"
        description="Visualize football team performance with interactive XY scatter plots showing relationships between key metrics."
      />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
        <Container>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            {t('nav.plots')} - {t('nav.teams')}
          </h1>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                  Axes
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      X-Axis
                    </label>
                    <select
                      value={xMetric}
                      onChange={(e) => setXMetric(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {allMetrics.map((metric) => (
                        <option key={metric} value={metric}>
                          {metricsData.labels[metric as keyof typeof metricsData.labels] || metric}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Y-Axis
                    </label>
                    <select
                      value={yMetric}
                      onChange={(e) => setYMetric(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {allMetrics.map((metric) => (
                        <option key={metric} value={metric}>
                          {metricsData.labels[metric as keyof typeof metricsData.labels] || metric}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                  Leagues
                </h3>
                <div className="space-y-2">
                  {leagues.map((league) => (
                    <label key={league} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedLeagues.includes(league)}
                        onChange={() => toggleLeague(league)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{league}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                  Options
                </h3>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showMedian}
                    onChange={(e) => setShowMedian(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {t('common.showMedian')}
                  </span>
                </label>
              </div>
            </div>

            <div className="lg:col-span-9">
              <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Team Performance Plot
                  </h3>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    aria-label={t('common.download')}
                  >
                    <Download className="w-4 h-4" />
                    {t('common.download')}
                  </button>
                </div>

                <div className="w-full h-[500px]" id="scatter-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 60 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-gray-700" />
                      <XAxis
                        type="number"
                        dataKey="x"
                        name={metricsData.labels[xMetric as keyof typeof metricsData.labels] || xMetric}
                        label={{
                          value: metricsData.labels[xMetric as keyof typeof metricsData.labels] || xMetric,
                          position: 'insideBottom',
                          offset: -40,
                          style: { fill: '#6B7280' }
                        }}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                      />
                      <YAxis
                        type="number"
                        dataKey="y"
                        name={metricsData.labels[yMetric as keyof typeof metricsData.labels] || yMetric}
                        label={{
                          value: metricsData.labels[yMetric as keyof typeof metricsData.labels] || yMetric,
                          angle: -90,
                          position: 'insideLeft',
                          offset: -40,
                          style: { fill: '#6B7280' }
                        }}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                      />
                      {showMedian && (
                        <>
                          <ReferenceLine x={medianX} stroke="#9CA3AF" strokeDasharray="3 3" />
                          <ReferenceLine y={medianY} stroke="#9CA3AF" strokeDasharray="3 3" />
                        </>
                      )}
                      <Tooltip
                        cursor={{ strokeDasharray: '3 3' }}
                        contentStyle={{
                          backgroundColor: 'rgba(255, 255, 255, 0.95)',
                          border: '1px solid #E5E7EB',
                          borderRadius: '6px',
                        }}
                      />
                      <Legend />
                      <Scatter
                        name="Teams"
                        data={chartData}
                        fill="#2563EB"
                      />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>

                {chartData.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">{t('empty.selectLeague')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
