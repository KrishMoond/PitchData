import { Link } from 'react-router-dom';
import { MapPin, Calendar, Ruler, Users } from 'lucide-react';

interface Player {
  id: string;
  name: string;
  position: string;
  club: string;
  league: string;
  nation: string;
  age: number;
  height?: number;
  photo: string;
  metrics: {
    goals_p90: number;
    assists_p90: number;
    xg_p90: number;
  };
}

interface PlayerCardProps {
  player: Player;
  showComparison?: boolean;
  onCompare?: (player: Player) => void;
  isSelected?: boolean;
}

export function PlayerCard({ player, showComparison, onCompare, isSelected }: PlayerCardProps) {
  const positionColors = {
    'GK': 'bg-yellow-500',
    'CB': 'bg-blue-500', 
    'FB': 'bg-green-500',
    'CM': 'bg-purple-500',
    'AM': 'bg-orange-500',
    'FW': 'bg-red-500',
    'ST': 'bg-red-600'
  };

  const positionColor = positionColors[player.position as keyof typeof positionColors] || 'bg-gray-500';

  return (
    <div className={`glass-card rounded-2xl p-6 hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-1 group ${isSelected ? 'ring-2 ring-primary-500' : ''}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img
              src={player.photo}
              alt={player.name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-white dark:border-gray-700 shadow-lg"
            />
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 ${positionColor} rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-lg`}>
              {player.position}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {player.name}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Users className="w-4 h-4" />
              <span>{player.club}</span>
            </div>
          </div>
        </div>
        
        {showComparison && (
          <button
            onClick={() => onCompare?.(player)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              isSelected 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
            }`}
          >
            {isSelected ? 'Selected' : 'Compare'}
          </button>
        )}
      </div>

      {/* Player Info */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
          <MapPin className="w-4 h-4" />
          <span>{player.nation}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>{player.age} years</span>
        </div>
        {player.height && (
          <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
            <Ruler className="w-4 h-4" />
            <span>{player.height}cm</span>
          </div>
        )}
        <div className="text-gray-600 dark:text-gray-400">
          <span className="font-medium">{player.league}</span>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-3 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-xl">
          <div className="text-lg font-bold text-primary-700 dark:text-primary-300">
            {player.metrics.goals_p90.toFixed(2)}
          </div>
          <div className="text-xs text-primary-600 dark:text-primary-400">Goals/90</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20 rounded-xl">
          <div className="text-lg font-bold text-success-700 dark:text-success-300">
            {player.metrics.assists_p90.toFixed(2)}
          </div>
          <div className="text-xs text-success-600 dark:text-success-400">Assists/90</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900/20 dark:to-warning-800/20 rounded-xl">
          <div className="text-lg font-bold text-warning-700 dark:text-warning-300">
            {player.metrics.xg_p90.toFixed(2)}
          </div>
          <div className="text-xs text-warning-600 dark:text-warning-400">xG/90</div>
        </div>
      </div>

      {/* Action Button */}
      <Link
        to={`/players/${player.id}`}
        className="w-full btn-secondary justify-center text-sm"
      >
        View Profile
      </Link>
    </div>
  );
}