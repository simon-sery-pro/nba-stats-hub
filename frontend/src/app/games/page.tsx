'use client';

import { useEffect, useState } from 'react';
import { Calendar, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import GameCard from '@/components/GameCard';
import { nbaApi } from '@/lib/api';

export default function GamesPage() {
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true);
      try {
        const params: any = { page, pageSize: 12 };
        if (date) params.date = date;
        if (selectedTeam) params.team = selectedTeam;

        const response = await nbaApi.getGames(params);
        setGames(response.data?.games || []);
        setTotalPages(response.data?.totalPages || 1);
      } catch (error) {
        console.error('Error fetching games:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, [date, selectedTeam, page]);

  const handlePreviousDay = () => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() - 1);
    setDate(newDate.toISOString().split('T')[0]);
    setPage(1);
  };

  const handleNextDay = () => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + 1);
    setDate(newDate.toISOString().split('T')[0]);
    setPage(1);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Calendar className="h-10 w-10 text-blue-400" />
            Calendrier des matchs
          </h1>
          <p className="text-slate-400">Consultez tous les matchs NBA</p>
        </div>

        {/* Filters */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Filter className="h-5 w-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Filtres</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Date</label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePreviousDay}
                  className="bg-slate-700 text-white p-2 rounded-lg hover:bg-slate-600 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setPage(1);
                  }}
                  className="flex-1 bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleNextDay}
                  className="bg-slate-700 text-white p-2 rounded-lg hover:bg-slate-600 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Team Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Équipe</label>
              <select
                value={selectedTeam}
                onChange={(e) => {
                  setSelectedTeam(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Toutes les équipes</option>
                <option value="LAL">Los Angeles Lakers</option>
                <option value="GSW">Golden State Warriors</option>
                <option value="BOS">Boston Celtics</option>
                <option value="MIA">Miami Heat</option>
                <option value="MIL">Milwaukee Bucks</option>
                <option value="PHX">Phoenix Suns</option>
                <option value="BKN">Brooklyn Nets</option>
                {/* Add more teams */}
              </select>
            </div>
          </div>
        </div>

        {/* Games Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : games.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {games.map((game, index) => (
                <GameCard key={index} game={game} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-4">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Précédent
                </button>
                <span className="text-white font-medium">
                  Page {page} sur {totalPages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Suivant
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700">
            <Calendar className="h-16 w-16 text-slate-600 mx-auto mb-4" />
            <p className="text-xl text-slate-400">Aucun match trouvé pour cette date</p>
          </div>
        )}
      </div>
    </div>
  );
}
