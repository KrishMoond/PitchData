import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container } from '../components/Container';
import { ArrowRight, BarChart3, Users, TrendingUp, Zap, Target, Trophy } from 'lucide-react';
import { SEO } from '../utils/seo';

export function Home() {
  const { t } = useTranslation();

  const leagues = [
    { name: 'Premier League', logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', color: 'from-purple-500 to-pink-500' },
    { name: 'La Liga', logo: '🇪🇸', color: 'from-red-500 to-yellow-500' },
    { name: 'Bundesliga', logo: '🇩🇪', color: 'from-red-600 to-black' },
    { name: 'Serie A', logo: '🇮🇹', color: 'from-green-500 to-red-500' },
    { name: 'Ligue 1', logo: '🇫🇷', color: 'from-blue-500 to-red-500' },
    { name: 'Eredivisie', logo: '🇳🇱', color: 'from-orange-500 to-red-500' },
  ];

  const features = [
    {
      icon: <Users className="w-10 h-10 text-primary-600 group-hover:text-primary-500 transition-colors" />,
      title: 'Player Comparison',
      description: 'Compare players side-by-side with interactive radar charts and advanced metrics',
      link: '/compare/players',
      gradient: 'from-primary-500 to-blue-600',
    },
    {
      icon: <BarChart3 className="w-10 h-10 text-success-600 group-hover:text-success-500 transition-colors" />,
      title: 'Team Analysis',
      description: 'Analyze team performance across multiple metrics with detailed insights',
      link: '/compare/teams',
      gradient: 'from-success-500 to-emerald-600',
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-warning-600 group-hover:text-warning-500 transition-colors" />,
      title: 'XY Plots',
      description: 'Visualize relationships between performance metrics with interactive plots',
      link: '/plots/teams',
      gradient: 'from-warning-500 to-orange-600',
    },
  ];

  const stats = [
    { icon: <Trophy className="w-8 h-8" />, value: '5+', label: 'Top Leagues' },
    { icon: <Users className="w-8 h-8" />, value: '500+', label: 'Players' },
    { icon: <Target className="w-8 h-8" />, value: '50+', label: 'Metrics' },
  ];

  return (
    <>
      <SEO
        title="Home"
        description="Compare football players and teams across Europe's top leagues with interactive radars, plots, and insights for data-driven football analysis. Get comprehensive statistics for Premier League, La Liga, Bundesliga, Serie A, and Ligue 1."
        keywords="football statistics, soccer stats, player comparison, team analysis, xG, expected goals, football data, radar charts, Premier League, La Liga, Bundesliga, Serie A, Ligue 1, football analytics, soccer analysis, player stats, team stats"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'FootballStats',
          alternateName: 'Football Statistics & Analysis Platform',
          description: 'Interactive football statistics and analysis platform for comparing players and teams across Europe\'s top leagues',
          url: typeof window !== 'undefined' ? window.location.origin : 'https://footballstats.com',
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${typeof window !== 'undefined' ? window.location.origin : 'https://footballstats.com'}/search?q={search_term_string}`
            },
            'query-input': 'required name=search_term_string'
          },
          publisher: {
            '@type': 'Organization',
            name: 'FootballStats',
            logo: {
              '@type': 'ImageObject',
              url: `${typeof window !== 'undefined' ? window.location.origin : 'https://footballstats.com'}/logo.png`
            }
          }
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-transparent to-success-600/10 dark:from-primary-900/20 dark:to-success-900/20" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-success-400/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
          
          <Container>
            <div className="relative text-center max-w-5xl mx-auto">
              <div className="animate-fade-in">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8">
                  <span className="gradient-text text-shadow">
                    {t('hero.title') || 'Football'}
                  </span>
                  <br />
                  <span className="text-gray-900 dark:text-white">
                    Analytics
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                  {t('hero.subtitle') || 'Compare players and teams across Europe\'s top leagues with interactive visualizations and data-driven insights'}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16 animate-slide-up">
                <Link to="/compare/players" className="btn-primary group">
                  <Zap className="w-5 h-5 mr-2 group-hover:animate-bounce-gentle" />
                  {t('hero.comparePlayers') || 'Compare Players'}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/compare/teams" className="btn-secondary group">
                  <BarChart3 className="w-5 h-5 mr-2 group-hover:animate-bounce-gentle" />
                  {t('hero.compareTeams') || 'Compare Teams'}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl text-white mb-3 shadow-lg">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Features Section */}
        <section className="py-20 relative">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Powerful <span className="gradient-text">Analytics</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Discover insights with our comprehensive suite of analysis tools
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Link
                  key={index}
                  to={feature.link}
                  className="feature-card group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl text-white shadow-lg group-hover:shadow-xl transition-shadow`}>
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-6 flex items-center text-primary-600 dark:text-primary-400 font-medium group-hover:translate-x-2 transition-transform">
                    Explore <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Leagues Section */}
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-50/50 to-transparent dark:via-primary-900/10" />
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                <span className="gradient-text">Top</span> Leagues Covered
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Comprehensive data from Europe's most competitive leagues
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {leagues.map((league, index) => (
                <div
                  key={index}
                  className="group glass-card rounded-2xl p-6 text-center hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-5xl mb-4 animate-float group-hover:scale-110 transition-transform duration-300">
                    {league.logo}
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {league.name}
                  </h3>
                  <div className={`h-1 bg-gradient-to-r ${league.color} rounded-full mt-3 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
                </div>
              ))}
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
