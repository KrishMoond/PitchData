import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../components/Container';
import { PlayerCard } from '../components/PlayerCard';
import { Search, Filter, Users, Grid, List, SlidersHorizontal } from 'lucide-react';
import { SEO } from '../utils/seo';
import playersData from '../data/players.json';
import Fuse from 'fuse.js';

export function Players() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLeague, setSelectedLeague] = useState('all');
  const [selectedPosition, setSelectedPosition] = useState('all');
  const [selectedClub, setSelectedClub] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);

  const fuse = useMemo(() => {
    return new Fuse(playersData, {
      keys: ['name', 'club', 'nation', 'position'],
      threshold: 0.3,
    });
  }, []);

  const filteredPlayers = useMemo(() => {
    let players = playersData;

    if (searchTerm) {
      const results = fuse.search(searchTerm);
      players = results.map(result => result.item);
    }

    if (selectedLeague !== 'all') {
      players = players.filter(player => player.league === selectedLeague);
    }

    if (selectedPosition !== 'all') {
      players = players.filter(player => player.position === selectedPosition);
    }

    if (selectedClub !== 'all') {
      players = players.filter(player => player.club === selectedClub);
    }

    return players;
  }, [searchTerm, selectedLeague, selectedPosition, selectedClub, fuse]);

  const leagues = [...new Set(playersData.map(player => player.league))];
  const positions = [...new Set(playersData.map(player => player.position))];
  const clubs = [...new Set(playersData.map(player => player.club))];

  const handlePlayerSelect = (player: any) => {
    setSelectedPlayers(prev => {
      if (prev.includes(player.id)) {
        return prev.filter(id => id !== player.id);
      } else if (prev.length < 2) {
        return [...prev, player.id];
      } else {
        return [prev[1], player.id];
      }
    });
  };

  return (
    <>
      <SEO
        title="Players"
        description="Browse and compare football players from Europe's top leagues. Detailed statistics and performance metrics for every player."
        keywords="football players, soccer players, player stats, player comparison, Premier League players, La Liga players"
      />
      <div className="min-h-screen py-8">
        <Container>
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl font-bold mb-4">
              <span className="gradient-text">Players</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
              Discover and compare football players from Europe's top leagues with comprehensive statistics and performance metrics.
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
                  placeholder="Search players by name, club, or nation..."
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                      Position
                    </label>
                    <select
                      value={selectedPosition}
                      onChange={(e) => setSelectedPosition(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                    >
                      <option value="all">All Positions</option>
                      {positions.map(position => (
                        <option key={position} value={position}>{position}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Club
                    </label>
                    <select
                      value={selectedClub}
                      onChange={(e) => setSelectedClub(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                    >
                      <option value="all">All Clubs</option>
                      {clubs.map(club => (
                        <option key={club} value={club}>{club}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
              <Users className="w-5 h-5" />
              <span className="font-medium">{filteredPlayers.length} players found</span>
            </div>
            
            {selectedPlayers.length > 0 && (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedPlayers.length} selected for comparison
                </span>
                <button
                  onClick={() => setSelectedPlayers([])}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {/* Players Grid */}
          {filteredPlayers.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1 lg:grid-cols-2'
            }`}>
              {filteredPlayers.map((player, index) => (
                <div
                  key={player.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <PlayerCard
                    player={player}
                    showComparison
                    onCompare={handlePlayerSelect}
                    isSelected={selectedPlayers.includes(player.id)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                No players found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                Try adjusting your search criteria or filters to find the players you're looking for.
              </p>
            </div>
          )}
        </Container>
      </div>
    </>
  );
}