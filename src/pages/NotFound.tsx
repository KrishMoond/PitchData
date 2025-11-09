import { Link } from 'react-router-dom';
import { Container } from '../components/Container';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { SEO } from '../utils/seo';

export function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Return to FootballStats to explore football statistics and analysis."
        keywords="404, page not found, football statistics"
      />
      <div className="min-h-screen flex items-center justify-center py-20">
        <Container size="md" className="text-center">
          <div className="animate-fade-in">
            {/* 404 Illustration */}
            <div className="mb-8">
              <div className="text-9xl font-bold gradient-text mb-4">404</div>
              <div className="relative">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-full flex items-center justify-center">
                  <Search className="w-16 h-16 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">!</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Page Not Found
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Looks like this page has been transferred to another league! 
              The page you're looking for doesn't exist or has been moved.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <Link to="/" className="btn-primary group">
                <Home className="w-5 h-5 mr-2" />
                Back to Home
                <ArrowLeft className="ml-2 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </Link>
              <Link to="/players" className="btn-secondary group">
                <Search className="w-5 h-5 mr-2" />
                Browse Players
              </Link>
            </div>

            {/* Popular Links */}
            <div className="glass-card rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Popular Pages
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  to="/compare/players"
                  className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors group"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                    Compare Players
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Interactive player comparisons
                  </p>
                </Link>
                <Link
                  to="/compare/teams"
                  className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors group"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                    Team Analysis
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Comprehensive team stats
                  </p>
                </Link>
                <Link
                  to="/plots/teams"
                  className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors group"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                    XY Plots
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Data visualizations
                  </p>
                </Link>
                <Link
                  to="/guide"
                  className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 transition-colors group"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                    Guide
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Learn how to use the platform
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}