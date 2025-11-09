import { useTranslation } from 'react-i18next';
import { Container } from '../components/Container';
import { SEO } from '../utils/seo';
import { Activity, TrendingUp, BarChart3 } from 'lucide-react';

export function Guide() {
  const { t } = useTranslation();

  const sections = [
    {
      icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
      title: t('guide.percentiles'),
      description: t('guide.percentilesDesc'),
    },
    {
      icon: <Activity className="w-8 h-8 text-green-600" />,
      title: t('guide.radars'),
      description: t('guide.radarsDesc'),
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-orange-600" />,
      title: t('guide.plots'),
      description: t('guide.plotsDesc'),
    },
  ];

  return (
    <>
      <SEO
        title="Guide"
        description="Learn how to read radar charts, scatter plots, and percentile rankings for football statistics analysis."
      />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('guide.title')}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
              {t('guide.intro')}
            </p>

            <div className="space-y-8">
              {sections.map((section, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">{section.icon}</div>
                    <div>
                      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                        {section.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {section.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800 p-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Glossary
              </h2>
              <dl className="space-y-4">
                <div>
                  <dt className="font-semibold text-gray-900 dark:text-white">xG (Expected Goals)</dt>
                  <dd className="text-gray-600 dark:text-gray-400 mt-1">
                    A metric that measures the quality of a scoring chance. Higher xG indicates a better chance of scoring.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900 dark:text-white">Progressive Carries</dt>
                  <dd className="text-gray-600 dark:text-gray-400 mt-1">
                    Dribbles that move the ball significantly closer to the opponent's goal.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900 dark:text-white">Pressures</dt>
                  <dd className="text-gray-600 dark:text-gray-400 mt-1">
                    Number of times a player applies pressure to an opponent who is receiving, carrying, or releasing the ball.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900 dark:text-white">Per 90</dt>
                  <dd className="text-gray-600 dark:text-gray-400 mt-1">
                    Statistics normalized to a full 90-minute match, allowing fair comparison between players with different playing time.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Note:</strong> This is an independent educational project using mock data.
                All statistics are for demonstration purposes only.
              </p>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
