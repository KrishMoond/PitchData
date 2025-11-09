import { useState, useMemo } from 'react';
import { Container } from '../components/Container';
import { PlayerRadarChart } from '../components/RadarChart';
import { Search, X, Users, BarChart3, TrendingUp, Zap } from 'lucide-react';
import { SEO } from '../utils/seo';
import playersData from '../data/players.json';
import Fuse from 'fuse.js';

export function ComparePlayers() {
  const [selectedPlayers, setSelectedPlayers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(true);

  const fuse = useMemo(() => {
    return new Fuse(playersData, {
      keys: ['name', 'club', 'position'],
      threshold: 0.3,
    });
  }, []);

  const searchResults = useMemo(() => {
    if (!searchTerm) return playersData.slice(0, 8);
    const results = fuse.search(searchTerm);
    return results.map(result => result.item).slice(0, 8);
  }, [searchTerm, fuse]);

  const addPlayer = (player: any) => {
    if (selectedPlayers.length < 2 && !selectedPlayers.find(p => p.id === player.id)) {
      setSelectedPlayers([...selectedPlayers, player]);
      if (selectedPlayers.length === 1) {
        setShowSearch(false);
      }
    }
  };

  const removePlayer = (playerId: string) => {
    setSelectedPlayers(selectedPlayers.filter(p => p.id !== playerId));
    setShowSearch(true);
  };

  const radarData = useMemo(() => {
    if (selectedPlayers.length === 0) return [];
    
    const metrics = [
      { key: 'goals_p90', label: 'Goals' },
      { key: 'assists_p90', label: 'Assists' },
      { key: 'xg_p90', label: 'xG' },
      { key: 'shots_p90', label: 'Shots' },
      { key: 'prog_carries_p90', label: 'Prog. Carries' },
      { key: 'touches_att_3rd_p90', label: 'Att. 3rd Touches' },
      { key: 'pressures_p90', label: 'Pressures' },
      { key: 'duels_won_pct', label: 'Duels Won %' }
    ];

    return metrics.map(metric => ({
      metric: metric.label,
      player1: selectedPlayers[0]?.percentiles[metric.key] || 0,
      player2: selectedPlayers[1]?.percentiles[metric.key] || 0,
      fullMark: 100
    }));
  }, [selectedPlayers]);

  return (
    <>
      <SEO
        title="Compare Players"
        description="Compare football players side-by-side with interactive radar charts and detailed statistics. Analyze performance across multiple metrics."
        keywords="player comparison, football player stats, soccer player comparison, radar charts, player analysis"
      />
      <div className="min-h-screen py-8">
        <Container>
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl font-bold mb-4">
              <span className="gradient-text">Compare</span> Players
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
              Select up to 2 players to compare their performance across key metrics with interactive visualizations.
            </p>
          </div>

          {/* Player Selection */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Player 1 */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Player 1
                </h3>
                {selectedPlayers[0] && (
                  <button
                    onClick={() => removePlayer(selectedPlayers[0].id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              {selectedPlayers[0] ? (
                <div className="flex items-center space-x-4">
                  <img
                    src={selectedPlayers[0].photo}
                    alt={selectedPlayers[0].name}
                    className="w-16 h-16 rounded-xl object-cover border-2 border-primary-200 dark:border-primary-700"
                  />
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                      {selectedPlayers[0].name}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {selectedPlayers[0].position} • {selectedPlayers[0].club}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      {selectedPlayers[0].league}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">
                    Select first player
                  </p>
                </div>
              )}
            </div>

            {/* Player 2 */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Player 2
                </h3>
                {selectedPlayers[1] && (
                  <button
                    onClick={() => removePlayer(selectedPlayers[1].id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              {selectedPlayers[1] ? (
                <div className="flex items-center space-x-4">
                  <img
                    src={selectedPlayers[1].photo}
                    alt={selectedPlayers[1].name}
                    className="w-16 h-16 rounded-xl object-cover border-2 border-red-200 dark:border-red-700"
                  />
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                      {selectedPlayers[1].name}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {selectedPlayers[1].position} • {selectedPlayers[1].club}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      {selectedPlayers[1].league}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">
                    Select second player
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Search Players */}
          {showSearch && (
            <div className="mb-8 animate-slide-up">
              <div className="glass-card rounded-2xl p-6">
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search players to compare..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {searchResults.map((player) => (
                    <button
                      key={player.id}
                      onClick={() => addPlayer(player)}
                      disabled={selectedPlayers.find(p => p.id === player.id)}
                      className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-200 text-left disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={player.photo}
                          alt={player.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate">
                            {player.name}
                          </h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                            {player.position} • {player.club}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Comparison Results */}
          {selectedPlayers.length > 0 && (
            <div className="space-y-8">
              {/* Radar Chart */}
              {selectedPlayers.length === 2 && radarData.length > 0 && (
                <div className="animate-fade-in">
                  <PlayerRadarChart
                    data={radarData}
                    player1Name={selectedPlayers[0].name}
                    player2Name={selectedPlayers[1].name}
                    player1Color="#3b82f6"
                    player2Color="#ef4444"
                  />
                </div>
              )}

              {/* Stats Comparison */}
              <div className="glass-card rounded-2xl p-6 animate-fade-in">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  Key Statistics Comparison
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { key: 'goals_p90', label: 'Goals/90', icon: <Zap className="w-5 h-5" /> },
                    { key: 'assists_p90', label: 'Assists/90', icon: <Users className="w-5 h-5" /> },
                    { key: 'xg_p90', label: 'xG/90', icon: <TrendingUp className="w-5 h-5" /> },
                    { key: 'shots_p90', label: 'Shots/90', icon: <BarChart3 className="w-5 h-5" /> }
                  ].map((stat) => (
                    <div key={stat.key} className="text-center">
                      <div className="flex items-center justify-center space-x-2 mb-3">
                        <div className="text-primary-600">{stat.icon}</div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {stat.label}
                        </h4>
                      </div>
                      
                      <div className="space-y-2">
                        {selectedPlayers.map((player, index) => (
                          <div key={player.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {player.name}
                            </span>
                            <span className={`font-bold ${index === 0 ? 'text-primary-600' : 'text-red-600'}`}>
                              {player.metrics[stat.key]?.toFixed(2) || '0.00'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {selectedPlayers.length === 0 && (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-12 h-12 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Start Comparing Players
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                Search and select players above to see detailed comparisons with interactive charts and statistics.
              </p>
            </div>
          )}
        </Container>
      </div>
    </>
  );
}