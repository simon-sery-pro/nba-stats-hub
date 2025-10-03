'use client';

import Link from 'next/link';
import { TrendingUp, Target, Activity, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PlayerCardProps {
  player: any;
  className?: string;
  onFavorite?: () => void;
  isFavorite?: boolean;
}

export default function PlayerCard({ player, className, onFavorite, isFavorite }: PlayerCardProps) {
  const playerId = player.playerId || player.id;

  return (
    <div
      className={cn(
        'bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700 hover:border-purple-500 transition-all duration-300 hover:shadow-2xl hover:scale-105 relative group',
        className
      )}
    >
      {/* Player Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl font-bold text-white">
              {player.playerName?.split(' ').map((n: string) => n[0]).join('') || 'P'}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{player.playerName || 'Player'}</h3>
            <p className="text-sm text-slate-400">{player.teamName || player.team || 'Team'}</p>
          </div>
        </div>
        {onFavorite && (
          <button
            onClick={onFavorite}
            className={cn(
              'p-2 rounded-lg transition-all',
              isFavorite
                ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
            )}
          >
            ★
          </button>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700">
          <div className="flex items-center space-x-2 mb-1">
            <TrendingUp className="h-4 w-4 text-green-400" />
            <span className="text-xs text-slate-400">PPG</span>
          </div>
          <p className="text-2xl font-bold text-white">{player.points || player.ppg || '0.0'}</p>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700">
          <div className="flex items-center space-x-2 mb-1">
            <Target className="h-4 w-4 text-blue-400" />
            <span className="text-xs text-slate-400">RPG</span>
          </div>
          <p className="text-2xl font-bold text-white">{player.rebounds || player.rpg || '0.0'}</p>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700">
          <div className="flex items-center space-x-2 mb-1">
            <Activity className="h-4 w-4 text-purple-400" />
            <span className="text-xs text-slate-400">APG</span>
          </div>
          <p className="text-2xl font-bold text-white">{player.assists || player.apg || '0.0'}</p>
        </div>
      </div>

      {/* Additional Stats */}
      {(player.fieldGoalPct || player.threePointPct) && (
        <div className="mt-4 pt-4 border-t border-slate-700">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">FG%</span>
            <span className="text-white font-semibold">
              {player.fieldGoalPct ? `${(player.fieldGoalPct * 100).toFixed(1)}%` : 'N/A'}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-slate-400">3P%</span>
            <span className="text-white font-semibold">
              {player.threePointPct ? `${(player.threePointPct * 100).toFixed(1)}%` : 'N/A'}
            </span>
          </div>
        </div>
      )}

      {/* View Details Link */}
      {playerId && (
        <Link
          href={`/players/${playerId}`}
          className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <span>Voir la fiche</span>
          <ExternalLink className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
