import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../components/Container';
import { RadarCard } from '../components/RadarCard';
import { ArrowLeftRight } from 'lucide-react';
import { exportChartToImage } from '../utils/export';
import { SEO } from '../utils/seo';
import teamsData from '../data/teams.json';
import metricsData from '../data/metrics.json';

export function CompareTeams() {
  const { t } = useTranslation();
  const [team1Id, setTeam1Id] = useState<string>('');
  const [team2Id, setTeam2Id] = useState<string>('');
  const [selectedGroup, setSelectedGroup] = useState<string>('Attacking');

  const team1 = teamsData.find((t) => t.id === team1Id);
  const team2 = teamsData.find((t) => t.id === team2Id);

  const metricKeys = metricsData.teamGroups[selectedGroup as keyof typeof metricsData.teamGroups] || [];

  const getTeamData = (team: typeof team1) => {
    if (!team) return undefined;
    return {
      name: team.name,
      metrics: metricKeys.reduce((acc, key) => {
        const value = team.metrics[key as keyof typeof team.metrics] || 0;
        acc[key] = Math.min(((value as number) / 3) * 100, 100);
        return acc;
      }, {} as Record<string, number>),
    };
  };

  const swapTeams = () => {
    const temp = team1Id;
    setTeam1Id(team2Id);
    setTeam2Id(temp);
  };

  const handleDownload = () => {
    exportChartToImage('radar-chart', 'team-comparison.png');
  };

  return (
    <>
      <SEO
        title="Compare Teams"
        description="Compare football teams side-by-side with interactive radar charts across attacking, defending, and possession metrics."
      />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
        <Container>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            {t('nav.compare')} {t('nav.teams')}
          </h1>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                  Teams
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Team 1
                    </label>
                    <select
                      value={team1Id}
                      onChange={(e) => setTeam1Id(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">{t('common.selectTeam')}</option>
                      {teamsData.map((team) => (
                        <option key={team.id} value={team.id}>
                          {team.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={swapTeams}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    disabled={!team1Id || !team2Id}
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                    {t('common.swap')}
                  </button>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Team 2
                    </label>
                    <select
                      value={team2Id}
                      onChange={(e) => setTeam2Id(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">{t('common.selectTeam')}</option>
                      {teamsData.map((team) => (
                        <option key={team.id} value={team.id}>
                          {team.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                  Metric Groups
                </h3>
                <div className="space-y-2">
                  {Object.keys(metricsData.teamGroups).map((group) => (
                    <button
                      key={group}
                      onClick={() => setSelectedGroup(group)}
                      className={`w-full px-3 py-2 text-sm font-medium rounded-md transition-colors text-left ${
                        selectedGroup === group
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-9">
              <RadarCard
                player1Data={getTeamData(team1)}
                player2Data={getTeamData(team2)}
                metricKeys={metricKeys}
                onDownload={handleDownload}
                title="Team Comparison"
              />

              {team1 && team2 && (
                <div className="mt-6 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Team Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    {[team1, team2].map((team) => (
                      <div key={team.id}>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                          {team.name}
                        </h4>
                        <dl className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <dt className="text-gray-500 dark:text-gray-400">League:</dt>
                            <dd className="text-gray-900 dark:text-white font-medium">
                              {team.league}
                            </dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-gray-500 dark:text-gray-400">Coach:</dt>
                            <dd className="text-gray-900 dark:text-white font-medium">
                              {team.coach}
                            </dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-gray-500 dark:text-gray-400">Season:</dt>
                            <dd className="text-gray-900 dark:text-white font-medium">
                              {team.season}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
