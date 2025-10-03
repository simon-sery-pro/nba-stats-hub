'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Star, Save, Heart, Lock } from 'lucide-react';
import { userApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

const NBA_TEAMS = [
  'ATL', 'BOS', 'BKN', 'CHA', 'CHI', 'CLE', 'DAL', 'DEN', 'DET', 'GSW',
  'HOU', 'IND', 'LAC', 'LAL', 'MEM', 'MIA', 'MIL', 'MIN', 'NOP', 'NYK',
  'OKC', 'ORL', 'PHI', 'PHX', 'POR', 'SAC', 'SAS', 'TOR', 'UTA', 'WAS'
];

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [favoriteTeams, setFavoriteTeams] = useState<string[]>([]);
  const [favoritePlayers, setFavoritePlayers] = useState<string[]>([]);
  const [theme, setTheme] = useState<string>('dark');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
      return;
    }

    if (!user) return;

    const fetchProfile = async () => {
      try {
        const response = await userApi.getProfile();
        setProfile(response.data.user);
        const prefs = response.data.preferences;
        setFavoriteTeams(prefs?.favorite_teams || []);
        setFavoritePlayers(prefs?.favorite_players || []);
        setTheme(prefs?.theme || 'dark');
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user, authLoading, router]);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      await userApi.updatePreferences({
        favorite_teams: favoriteTeams,
        favorite_players: favoritePlayers,
        theme,
      });
      setMessage('✅ Préférences enregistrées avec succès !');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error saving preferences:', error);
      setMessage('❌ Erreur lors de l\'enregistrement');
    } finally {
      setSaving(false);
    }
  };

  const toggleTeam = (team: string) => {
    setFavoriteTeams(prev =>
      prev.includes(team) ? prev.filter(t => t !== team) : [...prev, team]
    );
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 shadow-xl border border-slate-700 mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="Avatar" className="w-24 h-24 rounded-full" />
              ) : (
                <User className="h-12 w-12 text-white" />
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{profile?.name || 'Utilisateur'}</h1>
              <p className="text-slate-400">{profile?.email}</p>
              <p className="text-sm text-slate-500 mt-1">
                Membre depuis {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('fr-FR') : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-6 text-center">
            <p className="text-white">{message}</p>
          </div>
        )}

        {/* Favorite Teams */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 shadow-xl border border-slate-700 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <Heart className="h-6 w-6 text-red-400" />
            <h2 className="text-2xl font-bold text-white">Équipes favorites</h2>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-3">
            {NBA_TEAMS.map(team => (
              <button
                key={team}
                onClick={() => toggleTeam(team)}
                className={`p-3 rounded-lg text-sm font-bold transition-all duration-200 ${
                  favoriteTeams.includes(team)
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-110'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {team}
              </button>
            ))}
          </div>
        </div>

        {/* Favorite Players */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 shadow-xl border border-slate-700 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <Star className="h-6 w-6 text-yellow-400" />
            <h2 className="text-2xl font-bold text-white">Joueurs favoris</h2>
          </div>
          <p className="text-slate-400 mb-4">
            Ajoutez vos joueurs favoris en parcourant les pages de statistiques des joueurs
          </p>
          {favoritePlayers.length > 0 ? (
            <div className="space-y-2">
              {favoritePlayers.map(playerId => (
                <div key={playerId} className="bg-slate-700 rounded-lg p-3 flex items-center justify-between">
                  <span className="text-white">{playerId}</span>
                  <button
                    onClick={() => setFavoritePlayers(prev => prev.filter(p => p !== playerId))}
                    className="text-red-400 hover:text-red-300"
                  >
                    Retirer
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              Aucun joueur favori pour le moment
            </div>
          )}
        </div>

        {/* Theme Settings */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 shadow-xl border border-slate-700 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Préférences d'affichage</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Thème</label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-3 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="dark">Sombre</option>
                <option value="light">Clair</option>
                <option value="auto">Automatique</option>
              </select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl flex items-center justify-center space-x-2"
        >
          <Save className="h-5 w-5" />
          <span>{saving ? 'Enregistrement...' : 'Enregistrer les préférences'}</span>
        </button>
      </div>
    </div>
  );
}
