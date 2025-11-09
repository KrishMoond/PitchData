import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../components/Container';
import { TeamCard } from '../components/TeamCard';
import { Search, Filter, Users, Grid, List, SlidersHorizontal, Trophy } from 'lucide-react';
import { SEO } from '../utils/seo';
import teamsData from '../data/teams.json';
import Fuse from 'fuse.js';

export function Teams() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLeague, setSelectedLeague] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('position');

  const fuse = useMemo(() => {
    return new Fuse(teamsData, {
      keys: ['name', 'league', 'country', 'manager'],
      threshold: 0.3,
    });
  }, []);

  const filteredTeams = useMemo(() => {
    let teams = teamsData;

    if (searchTerm) {
      const results = fuse.search(searchTerm);
      teams = results.map(result => result.item);
    }

    if (selectedLeague !== 'all') {
      teams = teams.filter(team => team.league === selectedLeague);
    }

    if (selectedCountry !== 'all') {
      teams = teams.filter(team => team.country === selectedCountry);
    }

    // Sort teams
    teams.sort((a, b) => {
      switch (sortBy) {
        case 'position':
          return a.league_position - b.league_position;
        case 'points':
          return b.points - a.points;
        case 'goals_for':
          return b.metrics.goals_for - a.metrics.goals_for;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return teams;
  }, [searchTerm, selectedLeague, selectedCountry, sortBy, fuse]);

  const leagues = [...new Set(teamsData.map(team => team.league))];
  const countries = [...new Set(teamsData.map(team => team.country))];

  const handleTeamSelect = (team: any) => {
    setSelectedTeams(prev => {
      if (prev.includes(team.id)) {
        return prev.filter(id => id !== team.id);
      } else if (prev.length < 2) {
        return [...prev, team.id];
      } else {
        return [prev[1], team.id];
      }
    });
  };

  return (
    <>
      <SEO
        title="Teams"
        description="Browse and compare football teams from Europe's top leagues. Detailed statistics and performance metrics for every team."
        keywords="football teams, soccer teams, team stats, team comparison, Premier League teams, La Liga teams"
      />
      <div className="min-h-screen py-8">
        <Container>
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl font-bold mb-4">
              <span className="gradient-text">Teams</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
              Explore and compare football teams from Europe's most competitive leagues with comprehensive performance analytics.
            </p>
          </div>

          {/* Search and Controls */}
          <div className="mb-8 space-y-4 animate-slide-up">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search teams by name, league, or manager..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 glass-card rounded-xl border-0 focus:ring-2 focus:ring-primary-500/50 transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
              
              {/* Controls */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`p-4 rounded-xl transition-all duration-200 ${
                    showFilters 
                      ? 'bg-primary-600 text-white shadow-lg' 
                      : 'glass-card hover:bg-white/70 dark:hover:bg-gray-800/70'
                  }`}
                >
                  <SlidersHorizontal className="w-5 h-5" />
                </button>
                
                <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'grid' 
                        ? 'bg-white dark:bg-gray-700 shadow-sm' 
                        : 'hover:bg-white/50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'list' 
                        ? 'bg-white dark:bg-gray-700 shadow-sm' 
                        : 'hover:bg-white/50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Filters */}
            {showFilters && (
              <div className="glass-card rounded-xl p-6 animate-slide-up">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      League
                    </label>
                    <select
                      value={selectedLeague}
                      onChange={(e) => setSelectedLeague(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                    >
                      <option value="all">All Leagues</option>
                      {leagues.map(league => (
                        <option key={league} value={league}>{league}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Country
                    </label>
                    <select
                      value={selectedCountry}
                      onChange={(e) => setSelectedCountry(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                    >
                      <option value="all">All Countries</option>
                      {countries.map(country => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                    >
                      <option value="position">League Position</option>
                      <option value="points">Points</option>
                      <option value="goals_for">Goals Scored</option>
                      <option value="name">Name (A-Z)</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedLeague('all');
                        setSelectedCountry('all');
                        setSortBy('position');
                      }}
                      className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
              <Trophy className="w-5 h-5" />
              <span className="font-medium">{filteredTeams.length} teams found</span>
            </div>
            
            {selectedTeams.length > 0 && (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedTeams.length} selected for comparison
                </span>
                <button
                  onClick={() => setSelectedTeams([])}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {/* Teams Grid */}
          {filteredTeams.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1 lg:grid-cols-2'
            }`}>
              {filteredTeams.map((team, index) => (
                <div
                  key={team.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <TeamCard
                    team={team}
                    showComparison
                    onCompare={handleTeamSelect}
                    isSelected={selectedTeams.includes(team.id)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                No teams found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                Try adjusting your search criteria or filters to find the teams you're looking for.
              </p>
            </div>
          )}
        </Container>
      </div>
    </>
  );
}