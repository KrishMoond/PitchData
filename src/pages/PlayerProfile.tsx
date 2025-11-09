import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container } from '../components/Container';
import { RadarCard } from '../components/RadarCard';
import { SEO, generatePlayerStructuredData } from '../utils/seo';
import { ArrowRight } from 'lucide-react';
import playersData from '../data/players.json';
import metricsData from '../data/metrics.json';

export function PlayerProfile() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();

  const player = playersData.find((p) => p.id === slug);

  if (!player) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
        <Container>
          <p className="text-center text-gray-500 dark:text-gray-400">Player not found</p>
        </Container>
      </div>
    );
  }

  const metricKeys = metricsData.positionPresets[player.position as keyof typeof metricsData.positionPresets] || [];

  const topMetrics = Object.entries(player.percentiles)
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 6);

  return (
    <>
      <SEO
        title={player.name}
        description={`${player.name} - ${player.position} for ${player.club}. View detailed statistics and performance metrics.`}
        structuredData={generatePlayerStructuredData(player)}
      />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
        <Container>
          <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-4xl font-bold">
                  {player.name.split(' ').map((n) => n[0]).join('')}
                </div>
              </div>

              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {player.name}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                  {player.position} • {player.club} • {player.league}
                </p>

                <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">Age</dt>
                    <dd className="text-lg font-semibold text-gray-900 dark:text-white">
                      {player.age}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">Nation</dt>
                    <dd className="text-lg font-semibold text-gray-900 dark:text-white">
                      {player.nation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">Minutes</dt>
                    <dd className="text-lg font-semibold text-gray-900 dark:text-white">
                      {player.minutes}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">Matches</dt>
                    <dd className="text-lg font-semibold text-gray-900 dark:text-white">
                      {player.matches}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Key Stats
              </h2>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">Goals/90</dt>
                  <dd className="font-semibold text-gray-900 dark:text-white">
                    {player.metrics.goals_p90.toFixed(2)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">xG/90</dt>
                  <dd className="font-semibold text-gray-900 dark:text-white">
                    {player.metrics.xg_p90.toFixed(2)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">Assists/90</dt>
                  <dd className="font-semibold text-gray-900 dark:text-white">
                    {player.metrics.assists_p90.toFixed(2)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Top Percentiles
              </h2>
              <div className="space-y-3">
                {topMetrics.map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 dark:text-gray-300">
                        {metricsData.labels[key as keyof typeof metricsData.labels] || key}
                      </span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {value}th percentile
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-8">
            <RadarCard
              player1Data={{ name: player.name, metrics: player.percentiles }}
              metricKeys={metricKeys}
              title={`${player.name} - ${player.position} Metrics`}
            />
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Compare with Other Players
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              See how {player.name} stacks up against other players
            </p>
            <Link
              to={`/compare/players?player1=${player.id}`}
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Go to Compare
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </Container>
      </div>
    </>
  );
}
