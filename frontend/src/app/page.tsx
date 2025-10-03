'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, Calendar, Users, Zap } from 'lucide-react';
import GameCard from '@/components/GameCard';
import PlayerCard from '@/components/PlayerCard';
import { nbaApi, userApi } from '@/lib/api';

export default function Home() {
  const [todayGames, setTodayGames] = useState<any[]>([]);
  const [favoritePlayersStats, setFavoritePlayersStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch today's games
        const gamesResponse = await nbaApi.getTodayGames();
        setTodayGames(gamesResponse.data?.games || []);

        // Try to fetch user preferences and favorite players stats
        try {
          const profileResponse = await userApi.getProfile();
          const favoritePlayers = profileResponse.data?.preferences?.favorite_players || [];

          if (favoritePlayers.length > 0) {
            const statsPromises = favoritePlayers.map((playerId: string) =>
              nbaApi.getPlayerSeasonStats(playerId).catch(() => null)
            );
            const statsResults = await Promise.all(statsPromises);
            setFavoritePlayersStats(statsResults.filter(Boolean).map(r => r.data?.data?.[0]).filter(Boolean));
          }
        } catch (error) {
          // User not logged in or error fetching preferences
          console.log('User preferences not available');
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-purple-900 to-slate-900 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
            NBA Stats Hub
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8">
            Toutes les statistiques NBA dont vous avez besoin, en temps réel
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 min-w-[200px] border border-white/20">
              <Calendar className="h-8 w-8 text-orange-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">{todayGames.length}</p>
              <p className="text-slate-300">Matchs aujourd'hui</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 min-w-[200px] border border-white/20">
              <Users className="h-8 w-8 text-purple-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">450+</p>
              <p className="text-slate-300">Joueurs suivis</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 min-w-[200px] border border-white/20">
              <TrendingUp className="h-8 w-8 text-green-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">∞</p>
              <p className="text-slate-300">Statistiques</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 min-w-[200px] border border-white/20">
              <Zap className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">Live</p>
              <p className="text-slate-300">Temps réel</p>
            </div>
          </div>
        </div>
      </section>

      {/* Today's Games */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <Calendar className="h-8 w-8 text-orange-400" />
            Matchs du jour
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : todayGames.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {todayGames.slice(0, 6).map((game, index) => (
              <GameCard key={index} game={game} />
            ))}
          </div>
        ) : (
          <div className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700">
            <Calendar className="h-16 w-16 text-slate-600 mx-auto mb-4" />
            <p className="text-xl text-slate-400">Aucun match prévu aujourd'hui</p>
          </div>
        )}
      </section>

      {/* Favorite Players */}
      {favoritePlayersStats.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Users className="h-8 w-8 text-purple-400" />
              Vos joueurs favoris
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoritePlayersStats.map((player, index) => (
              <PlayerCard key={index} player={player} />
            ))}
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Explorez toutes les fonctionnalités
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <a
            href="/games"
            className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-xl p-8 shadow-xl border border-blue-700 hover:scale-105 transition-all duration-300"
          >
            <Calendar className="h-12 w-12 text-blue-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Calendrier</h3>
            <p className="text-blue-200">Consultez tous les matchs passés et à venir</p>
          </a>
          <a
            href="/players"
            className="bg-gradient-to-br from-purple-800 to-purple-900 rounded-xl p-8 shadow-xl border border-purple-700 hover:scale-105 transition-all duration-300"
          >
            <Users className="h-12 w-12 text-purple-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Joueurs</h3>
            <p className="text-purple-200">Découvrez les stats de tous les joueurs</p>
          </a>
          <a
            href="/stats"
            className="bg-gradient-to-br from-green-800 to-green-900 rounded-xl p-8 shadow-xl border border-green-700 hover:scale-105 transition-all duration-300"
          >
            <TrendingUp className="h-12 w-12 text-green-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Statistiques</h3>
            <p className="text-green-200">Analysez les performances en détail</p>
          </a>
        </div>
      </section>
    </div>
  );
}
