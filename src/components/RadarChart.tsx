import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

interface RadarData {
  metric: string;
  player1: number;
  player2?: number;
  fullMark: number;
}

interface RadarChartProps {
  data: RadarData[];
  player1Name: string;
  player2Name?: string;
  player1Color?: string;
  player2Color?: string;
}

export function PlayerRadarChart({ 
  data, 
  player1Name, 
  player2Name, 
  player1Color = '#3b82f6',
  player2Color = '#ef4444' 
}: RadarChartProps) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Performance Radar
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          Percentile rankings across key metrics
        </p>
      </div>
      
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
            <PolarGrid 
              stroke="#e5e7eb" 
              className="dark:stroke-gray-700"
            />
            <PolarAngleAxis 
              dataKey="metric" 
              tick={{ 
                fontSize: 12, 
                fill: '#6b7280',
                fontWeight: 500
              }}
              className="dark:fill-gray-300"
            />
            <PolarRadiusAxis 
              angle={90} 
              domain={[0, 100]} 
              tick={{ 
                fontSize: 10, 
                fill: '#9ca3af' 
              }}
              className="dark:fill-gray-400"
            />
            <Radar
              name={player1Name}
              dataKey="player1"
              stroke={player1Color}
              fill={player1Color}
              fillOpacity={0.1}
              strokeWidth={2}
              dot={{ fill: player1Color, strokeWidth: 2, r: 4 }}
            />
            {player2Name && (
              <Radar
                name={player2Name}
                dataKey="player2"
                stroke={player2Color}
                fill={player2Color}
                fillOpacity={0.1}
                strokeWidth={2}
                dot={{ fill: player2Color, strokeWidth: 2, r: 4 }}
              />
            )}
            <Legend 
              wrapperStyle={{
                paddingTop: '20px',
                fontSize: '14px',
                fontWeight: '500'
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="mt-4 flex justify-center space-x-6">
        <div className="flex items-center space-x-2">
          <div 
            className="w-4 h-4 rounded-full" 
            style={{ backgroundColor: player1Color }}
          />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {player1Name}
          </span>
        </div>
        {player2Name && (
          <div className="flex items-center space-x-2">
            <div 
              className="w-4 h-4 rounded-full" 
              style={{ backgroundColor: player2Color }}
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {player2Name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}