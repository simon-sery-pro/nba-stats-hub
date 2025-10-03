'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Star, TrendingUp, Target, BarChart3, Calendar } from 'lucide-react';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import StatsTable from '@/components/StatsTable';
import { nbaApi, userApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

export default function PlayerDetailPage() {
  return (
    <ProtectedRoute>
      <PlayerDetailContent />
    </ProtectedRoute>
  );
}

function PlayerDetailContent() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const playerId = params.playerId as string;

  const [playerStats, setPlayerStats] = useState<any>(null);
  const [playerAdvancedStats, setPlayerAdvancedStats] = useState<any>(null);
  const [recentGames, setRecentGames] = useState<any[]>([]);
  const [shotChartData, setShotChartData] = useState<any[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(new Date().getFullYear());

  useEffect(() => {
    const fetchPlayerData = async () => {
      setLoading(true);
      try {
        // Fetch all player data in parallel
        const [statsRes, advStatsRes, gamesRes, shotRes, profileRes] = await Promise.allSettled([
          nbaApi.getPlayerTotals({ playerId, season: selectedSeason, pageSize: 1 }),
          nbaApi.getPlayerAdvancedStats({ playerId, season: selectedSeason, pageSize: 1 }),
          nbaApi.getGames({ playerId, pageSize: 10 }),
          nbaApi.getPlayerShotChart({ playerId, season: selectedSeason, pageSize: 50 }),
          userApi.getProfile().catch(() => null),
        ]);

        // Set stats
        if (statsRes.status === 'fulfilled' && statsRes.value.data?.data?.[0]) {
          setPlayerStats(statsRes.value.data.data[0]);
        }

        if (advStatsRes.status === 'fulfilled' && advStatsRes.value.data?.data?.[0]) {
          setPlayerAdvancedStats(advStatsRes.value.data.data[0]);
        }

        if (gamesRes.status === 'fulfilled' && gamesRes.value.data?.games) {
          setRecentGames(gamesRes.value.data.games);
        }

        if (shotRes.status === 'fulfilled' && shotRes.value.data?.data) {
          setShotChartData(shotRes.value.data.data);
        }

        // Check if player is in favorites
        if (profileRes.status === 'fulfilled' && profileRes.value?.data?.preferences?.favorite_players) {
          const favoritePlayers = profileRes.value.data.preferences.favorite_players;
          setIsFavorite(favoritePlayers.includes(playerId));
        }
      } catch (error) {
        console.error('Error fetching player data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (playerId) {
      fetchPlayerData();
    }
  }, [playerId, selectedSeason]);

  const toggleFavorite = async () => {
    setFavoriteLoading(true);
    try {
      if (isFavorite) {
        await userApi.removeFavoritePlayer(playerId);
      } else {
        await userApi.addFavoritePlayer(playerId);
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setFavoriteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!playerStats) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-2xl text-white mb-4">Joueur non trouvé</p>
          <Link href="/players" className="text-blue-400 hover:text-blue-300">
            ← Retour à la liste des joueurs
          </Link>
        </div>
      </div>
    );
  }

  const playerName = playerStats.playerName || 'Joueur';
  const team = playerStats.team || playerStats.teamName || 'N/A';

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          href="/players"
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Retour aux joueurs</span>
        </Link>

        {/* Player Header */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 shadow-2xl border border-slate-700 mb-8">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-4xl font-bold text-white">
                  {playerName.split(' ').map((n: string) => n[0]).join('')}
                </span>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">{playerName}</h1>
                <p className="text-xl text-slate-400">{team}</p>
                <p className="text-sm text-slate-500 mt-1">ID: {playerId}</p>
              </div>
            </div>

            {/* Favorite Button */}
            <button
              onClick={toggleFavorite}
              disabled={favoriteLoading}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                isFavorite
                  ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <Star className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}</span>
            </button>
          </div>

          {/* Season Selector */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-slate-300 mb-2">Saison</label>
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(parseInt(e.target.value))}
              className="bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value={2025}>2024-2025</option>
              <option value={2024}>2023-2024</option>
              <option value={2023}>2022-2023</option>
              <option value={2022}>2021-2022</option>
            </select>
          </div>
        </div>

        {/* Main Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-800 to-green-900 rounded-xl p-6 shadow-xl border border-green-700">
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="h-8 w-8 text-green-400" />
              <h3 className="text-xl font-bold text-white">Points</h3>
            </div>
            <p className="text-5xl font-bold text-white mb-2">{playerStats.points || '0'}</p>
            <p className="text-green-200">Points totaux cette saison</p>
          </div>

          <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-xl p-6 shadow-xl border border-blue-700">
            <div className="flex items-center space-x-3 mb-4">
              <Target className="h-8 w-8 text-blue-400" />
              <h3 className="text-xl font-bold text-white">Rebonds</h3>
            </div>
            <p className="text-5xl font-bold text-white mb-2">{playerStats.rebounds || '0'}</p>
            <p className="text-blue-200">Rebonds totaux cette saison</p>
          </div>

          <div className="bg-gradient-to-br from-purple-800 to-purple-900 rounded-xl p-6 shadow-xl border border-purple-700">
            <div className="flex items-center space-x-3 mb-4">
              <BarChart3 className="h-8 w-8 text-purple-400" />
              <h3 className="text-xl font-bold text-white">Passes</h3>
            </div>
            <p className="text-5xl font-bold text-white mb-2">{playerStats.assists || '0'}</p>
            <p className="text-purple-200">Passes décisives cette saison</p>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Standard Stats */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-green-400" />
              Statistiques standard
            </h2>
            <div className="space-y-3">
              <StatRow label="Matchs joués" value={playerStats.gamesPlayed || 0} />
              <StatRow label="Minutes par match" value={(playerStats.minutes / (playerStats.gamesPlayed || 1)).toFixed(1)} />
              <StatRow label="PPG" value={(playerStats.points / (playerStats.gamesPlayed || 1)).toFixed(1)} />
              <StatRow label="RPG" value={(playerStats.rebounds / (playerStats.gamesPlayed || 1)).toFixed(1)} />
              <StatRow label="APG" value={(playerStats.assists / (playerStats.gamesPlayed || 1)).toFixed(1)} />
              <StatRow label="Interceptions" value={playerStats.steals || 0} />
              <StatRow label="Contres" value={playerStats.blocks || 0} />
              <StatRow label="FG%" value={playerStats.fieldGoalPct ? `${(playerStats.fieldGoalPct * 100).toFixed(1)}%` : 'N/A'} />
              <StatRow label="3P%" value={playerStats.threePointPct ? `${(playerStats.threePointPct * 100).toFixed(1)}%` : 'N/A'} />
              <StatRow label="FT%" value={playerStats.freeThrowPct ? `${(playerStats.freeThrowPct * 100).toFixed(1)}%` : 'N/A'} />
            </div>
          </div>

          {/* Advanced Stats */}
          {playerAdvancedStats && (
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-blue-400" />
                Statistiques avancées
              </h2>
              <div className="space-y-3">
                <StatRow label="PER" value={playerAdvancedStats.per?.toFixed(1) || 'N/A'} />
                <StatRow label="True Shooting %" value={playerAdvancedStats.trueShootingPct ? `${(playerAdvancedStats.trueShootingPct * 100).toFixed(1)}%` : 'N/A'} />
                <StatRow label="Usage Rate" value={playerAdvancedStats.usageRate ? `${(playerAdvancedStats.usageRate * 100).toFixed(1)}%` : 'N/A'} />
                <StatRow label="Offensive Rating" value={playerAdvancedStats.offensiveRating?.toFixed(1) || 'N/A'} />
                <StatRow label="Defensive Rating" value={playerAdvancedStats.defensiveRating?.toFixed(1) || 'N/A'} />
                <StatRow label="Win Shares" value={playerAdvancedStats.winShares?.toFixed(1) || 'N/A'} />
                <StatRow label="Box Plus/Minus" value={playerAdvancedStats.boxPlusMinus?.toFixed(1) || 'N/A'} />
                <StatRow label="VORP" value={playerAdvancedStats.valueOverReplacement?.toFixed(1) || 'N/A'} />
              </div>
            </div>
          )}
        </div>

        {/* Shot Chart Summary */}
        {shotChartData.length > 0 && (
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-orange-400" />
              Statistiques de tirs ({shotChartData.length} tentatives)
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-700/50 rounded-lg p-4">
                <p className="text-sm text-slate-400 mb-1">Total</p>
                <p className="text-3xl font-bold text-white">{shotChartData.length}</p>
              </div>
              <div className="bg-green-500/20 rounded-lg p-4 border border-green-500/30">
                <p className="text-sm text-green-300 mb-1">Réussis</p>
                <p className="text-3xl font-bold text-green-400">
                  {shotChartData.filter(s => s.shotMade).length}
                </p>
              </div>
              <div className="bg-red-500/20 rounded-lg p-4 border border-red-500/30">
                <p className="text-sm text-red-300 mb-1">Ratés</p>
                <p className="text-3xl font-bold text-red-400">
                  {shotChartData.filter(s => !s.shotMade).length}
                </p>
              </div>
              <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/30">
                <p className="text-sm text-blue-300 mb-1">Pourcentage</p>
                <p className="text-3xl font-bold text-blue-400">
                  {((shotChartData.filter(s => s.shotMade).length / shotChartData.length) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-700 last:border-0">
      <span className="text-slate-400">{label}</span>
      <span className="text-white font-semibold">{value}</span>
    </div>
  );
}
