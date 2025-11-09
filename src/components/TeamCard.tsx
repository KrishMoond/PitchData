import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, Trophy, Target, Shield } from 'lucide-react';

interface Team {
  id: string;
  name: string;
  league: string;
  country: string;
  founded: number;
  stadium: string;
  manager: string;
  logo: string;
  metrics: {
    goals_for: number;
    goals_against: number;
    xg_for: number;
    possession_pct: number;
  };
  league_position: number;
  points: number;
  wins: number;
  draws: number;
  losses: number;
}

interface TeamCardProps {
  team: Team;
  showComparison?: boolean;
  onCompare?: (team: Team) => void;
  isSelected?: boolean;
}

export function TeamCard({ team, showComparison, onCompare, isSelected }: TeamCardProps) {
  const positionColor = team.league_position <= 4 ? 'text-success-600' : 
                       team.league_position <= 10 ? 'text-warning-600' : 'text-red-600';

  return (
    <div className={`glass-card rounded-2xl p-6 hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-1 group ${isSelected ? 'ring-2 ring-primary-500' : ''}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img
              src={team.logo}
              alt={team.name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-white dark:border-gray-700 shadow-lg"
            />
            <div className={`absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-lg`}>
              {team.league_position}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {team.name}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Trophy className="w-4 h-4" />
              <span>{team.league}</span>
            </div>
          </div>
        </div>
        
        {showComparison && (
          <button
            onClick={() => onCompare?.(team)}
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

      {/* Team Info */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
          <MapPin className="w-4 h-4" />
          <span>{team.country}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>Est. {team.founded}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
          <Users className="w-4 h-4" />
          <span>{team.manager}</span>
        </div>
        <div className={`flex items-center space-x-2 font-medium ${positionColor}`}>
          <Trophy className="w-4 h-4" />
          <span>{team.points} pts</span>
        </div>
      </div>

      {/* Record */}
      <div className="flex justify-between items-center mb-4 p-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-700/50 rounded-xl">
        <div className="text-center">
          <div className="text-lg font-bold text-success-600">{team.wins}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">W</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-warning-600">{team.draws}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">D</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-red-600">{team.losses}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">L</div>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="text-center p-3 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-xl">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Target className="w-4 h-4 text-primary-600" />
            <span className="text-lg font-bold text-primary-700 dark:text-primary-300">
              {team.metrics.goals_for}
            </span>
          </div>
          <div className="text-xs text-primary-600 dark:text-primary-400">Goals For</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-xl">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Shield className="w-4 h-4 text-red-600" />
            <span className="text-lg font-bold text-red-700 dark:text-red-300">
              {team.metrics.goals_against}
            </span>
          </div>
          <div className="text-xs text-red-600 dark:text-red-400">Goals Against</div>
        </div>
      </div>

      {/* Action Button */}
      <Link
        to={`/teams/${team.id}`}
        className="w-full btn-secondary justify-center text-sm"
      >
        View Profile
      </Link>
    </div>
  );
}