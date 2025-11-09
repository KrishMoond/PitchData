import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Globe, BarChart3 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Container } from './Container';

export function TopNav() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { theme, toggleTheme } = useStore();

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/players', label: t('nav.players') },
    { to: '/teams', label: t('nav.teams') },
    { to: '/compare/players', label: t('nav.compare') },
    { to: '/plots/teams', label: t('nav.plots') },
    { to: '/guide', label: t('nav.guide') },
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="glass-card sticky top-0 z-50 border-0 border-b border-white/10 dark:border-gray-700/50">
      <Container>
        <div className="flex items-center justify-between h-18 py-2">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg group-hover:shadow-glow transition-all duration-300">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl gradient-text">
                FootballStats
              </span>
            </Link>
            <div className="hidden md:flex space-x-2">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nav-link ${
                    isActive(link.to) ? 'nav-link-active' : 'nav-link-inactive'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <select
                value={i18n.language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="appearance-none bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-xl px-4 py-2 pr-10 text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-200 hover:bg-white/70 dark:hover:bg-gray-800/70"
                aria-label="Select language"
              >
                <option value="en">🇺🇸 EN</option>
                <option value="fr">🇫🇷 FR</option>
                <option value="es">🇪🇸 ES</option>
                <option value="tr">🇹🇷 TR</option>
              </select>
              <Globe className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-500 dark:text-gray-400" />
            </div>

            <button
              onClick={toggleTheme}
              className="p-3 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:bg-white/70 dark:hover:bg-gray-800/70 transition-all duration-200 group"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-primary-600 transition-colors" />
              ) : (
                <Sun className="w-5 h-5 text-gray-300 group-hover:text-yellow-500 transition-colors" />
              )}
            </button>
          </div>
        </div>
      </Container>
    </nav>
  );
}
