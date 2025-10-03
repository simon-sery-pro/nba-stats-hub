'use client';

import { Calendar, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GameCardProps {
  game: any;
  className?: string;
}

export default function GameCard({ game, className }: GameCardProps) {
  const homeTeam = game.homeTeamName || 'Home';
  const awayTeam = game.awayTeamName || 'Away';
  const homeScore = game.homeTeamScore || 0;
  const awayScore = game.awayTeamScore || 0;
  const date = game.date ? new Date(game.date).toLocaleDateString('fr-FR') : '';
  const status = game.status || 'Scheduled';

  return (
    <div
      className={cn(
        'bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:scale-105',
        className
      )}
    >
      {/* Date and Status */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 text-slate-400 text-sm">
          <Calendar className="h-4 w-4" />
          <span>{date}</span>
        </div>
        <span
          className={cn(
            'px-3 py-1 rounded-full text-xs font-semibold',
            status === 'Final'
              ? 'bg-green-500/20 text-green-400'
              : status === 'Live'
              ? 'bg-red-500/20 text-red-400 animate-pulse'
              : 'bg-blue-500/20 text-blue-400'
          )}
        >
          {status}
        </span>
      </div>

      {/* Teams and Scores */}
      <div className="space-y-3">
        {/* Away Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-white">{awayTeam.substring(0, 3).toUpperCase()}</span>
            </div>
            <span className="text-lg font-semibold text-white">{awayTeam}</span>
          </div>
          <span className="text-3xl font-bold text-white">{awayScore}</span>
        </div>

        {/* VS Divider */}
        <div className="flex items-center justify-center">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
          <span className="px-4 text-slate-500 text-sm font-semibold">VS</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
        </div>

        {/* Home Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-white">{homeTeam.substring(0, 3).toUpperCase()}</span>
            </div>
            <span className="text-lg font-semibold text-white">{homeTeam}</span>
          </div>
          <span className="text-3xl font-bold text-white">{homeScore}</span>
        </div>
      </div>

      {/* Arena */}
      {game.arena && (
        <div className="mt-4 pt-4 border-t border-slate-700 flex items-center space-x-2 text-slate-400 text-sm">
          <MapPin className="h-4 w-4" />
          <span>{game.arena}</span>
        </div>
      )}
    </div>
  );
}
