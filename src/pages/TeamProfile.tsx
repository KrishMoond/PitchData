import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container } from '../components/Container';
import { RadarCard } from '../components/RadarCard';
import { SEO, generateTeamStructuredData } from '../utils/seo';
import { ArrowRight } from 'lucide-react';
import teamsData from '../data/teams.json';
import metricsData from '../data/metrics.json';

export function TeamProfile() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();

  const team = teamsData.find((t) => t.id === slug);

  if (!team) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
        <Container>
          <p className="text-center text-gray-500 dark:text-gray-400">Team not found</p>
        </Container>
      </div>
    );
  }

  const metricKeys = metricsData.teamGroups['Attacking'];

  const normalizedMetrics = metricKeys.reduce((acc, key) => {
    const value = team.metrics[key as keyof typeof team.metrics] || 0;
    acc[key] = Math.min(((value as number) / 3) * 100, 100);
    return acc;
  }, {} as Record<string, number>);

  return (
    <>
      <SEO
        title={team.name}
        description={`${team.name} - ${team.league}. View detailed team statistics and performance metrics.`}
        structuredData={generateTeamStructuredData(team)}
      />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
        <Container>
          <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white text-4xl font-bold">
                  {team.name.split(' ').map((n) => n[0]).join('')}
                </div>
              </div>

              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {team.name}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                  {team.league} • {team.coach}
                </p>

                <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">Goals For/90</dt>
                    <dd className="text-lg font-semibold text-gray-900 dark:text-white">
                      {team.metrics.goals_p90.toFixed(2)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">Goals Against/90</dt>
                    <dd className="text-lg font-semibold text-gray-900 dark:text-white">
                      {team.metrics.ga_p90.toFixed(2)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">xG/90</dt>
                    <dd className="text-lg font-semibold text-gray-900 dark:text-white">
                      {team.metrics.xg_p90.toFixed(2)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">xGA/90</dt>
                    <dd className="text-lg font-semibold text-gray-900 dark:text-white">
                      {team.metrics.xga_p90.toFixed(2)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Team Stats
              </h2>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">Possession</dt>
                  <dd className="font-semibold text-gray-900 dark:text-white">
                    {team.metrics.possession_pct.toFixed(1)}%
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">Shots/90</dt>
                  <dd className="font-semibold text-gray-900 dark:text-white">
                    {team.metrics.shots_p90.toFixed(1)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">Shots Against/90</dt>
                  <dd className="font-semibold text-gray-900 dark:text-white">
                    {team.metrics.shots_against_p90.toFixed(1)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Advanced Metrics
              </h2>
              <dl className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Progressive Passes/90
                  </dt>
                  <dd className="text-xl font-semibold text-gray-900 dark:text-white">
                    {team.metrics.passes_prog_p90.toFixed(1)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Progressive Carries/90
                  </dt>
                  <dd className="text-xl font-semibold text-gray-900 dark:text-white">
                    {team.metrics.prog_carries_p90.toFixed(1)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">Pressures/90</dt>
                  <dd className="text-xl font-semibold text-gray-900 dark:text-white">
                    {team.metrics.pressures_p90.toFixed(1)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500 dark:text-gray-400 mb-1">Tackles/90</dt>
                  <dd className="text-xl font-semibold text-gray-900 dark:text-white">
                    {team.metrics.tackles_p90.toFixed(1)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mb-8">
            <RadarCard
              player1Data={{ name: team.name, metrics: normalizedMetrics }}
              metricKeys={metricKeys}
              title={`${team.name} - Team Metrics`}
            />
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Compare with Other Teams
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              See how {team.name} stacks up against other teams
            </p>
            <Link
              to={`/compare/teams?team1=${team.id}`}
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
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
