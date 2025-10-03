'use client';

import { useEffect, useState } from 'react';
import { Users, Search, Filter } from 'lucide-react';
import PlayerCard from '@/components/PlayerCard';
import ProtectedRoute from '@/components/ProtectedRoute';
import { nbaApi } from '@/lib/api';

export default function PlayersPage() {
  return (
    <ProtectedRoute>
      <PlayersPageContent />
    </ProtectedRoute>
  );
}

function PlayersPageContent() {
  const [players, setPlayers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('');
  const [season, setSeason] = useState(new Date().getFullYear());
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchTerm);
      setPage(1); // Reset to page 1 when searching
    }, 500); // Wait 500ms after user stops typing

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchPlayers = async () => {
      setLoading(true);
      try {
        const params: any = { page, pageSize: 50, season, sortBy: 'points', ascending: false };
        if (selectedTeam) params.team = selectedTeam;

        const response = await nbaApi.getPlayerTotals(params);
        const allPlayers = response.data?.data || [];

        setTotalPages(response.data?.totalPages || 1);

        // Filter by search term on client side for better UX
        if (searchQuery) {
          const filtered = allPlayers.filter((player: any) =>
            player.playerName?.toLowerCase().includes(searchQuery.toLowerCase())
          );
          setPlayers(filtered);
          setTotalResults(filtered.length);
        } else {
          setPlayers(allPlayers);
          setTotalResults(allPlayers.length);
        }
      } catch (error) {
        console.error('Error fetching players:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayers();
  }, [selectedTeam, season, page, searchQuery]);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Users className="h-10 w-10 text-purple-400" />
            Joueurs NBA
          </h1>
          <p className="text-slate-400">Découvrez les statistiques de tous les joueurs</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700 mb-8">
          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher un joueur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-700 text-white rounded-lg pl-12 pr-4 py-3 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-3 mb-4">
            <Filter className="h-5 w-5 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Filtres</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Team Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Équipe</label>
              <select
                value={selectedTeam}
                onChange={(e) => {
                  setSelectedTeam(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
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

            {/* Season Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Saison</label>
              <select
                value={season}
                onChange={(e) => {
                  setSeason(parseInt(e.target.value));
                  setPage(1);
                }}
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value={2025}>2024-2025</option>
                <option value={2024}>2023-2024</option>
                <option value={2023}>2022-2023</option>
                <option value={2022}>2021-2022</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <div className="mb-4 text-slate-400">
            {searchQuery ? (
              <p>{totalResults} joueur{totalResults > 1 ? 's' : ''} trouvé{totalResults > 1 ? 's' : ''} pour "{searchQuery}"</p>
            ) : (
              <p>{totalResults} joueur{totalResults > 1 ? 's' : ''} (Page {page}/{totalPages})</p>
            )}
          </div>
        )}

        {/* Players Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            <p className="text-slate-400 mt-4">Chargement des joueurs...</p>
          </div>
        ) : players.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {players.map((player, index) => (
                <PlayerCard key={player.playerId || index} player={player} />
              ))}
            </div>

            {/* Pagination */}
            {!searchQuery && totalPages > 1 && (
              <div className="flex flex-col items-center space-y-4">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    ← Précédent
                  </button>
                  <span className="text-white font-medium">
                    Page {page} sur {totalPages}
                  </span>
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Suivant →
                  </button>
                </div>
                <p className="text-slate-400 text-sm">
                  50 joueurs par page • Triés par points décroissants
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700">
            <Users className="h-16 w-16 text-slate-600 mx-auto mb-4" />
            <p className="text-xl text-slate-400 mb-2">Aucun joueur trouvé</p>
            {searchQuery && (
              <p className="text-slate-500">Essayez une autre recherche ou changez les filtres</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
