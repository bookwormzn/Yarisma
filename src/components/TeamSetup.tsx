import { useState } from 'react';
import { Team } from '../types/game';
import { Users } from 'lucide-react';

interface TeamSetupProps {
  onStart: (teams: [Team, Team]) => void;
}

export default function TeamSetup({ onStart }: TeamSetupProps) {
  const [team1Name, setTeam1Name] = useState('');
  const [team2Name, setTeam2Name] = useState('');
  const [team1Players, setTeam1Players] = useState(['', '', '', '']);
  const [team2Players, setTeam2Players] = useState(['', '', '', '']);

  const handleTeam1PlayerChange = (index: number, value: string) => {
    const newPlayers = [...team1Players];
    newPlayers[index] = value;
    setTeam1Players(newPlayers);
  };

  const handleTeam2PlayerChange = (index: number, value: string) => {
    const newPlayers = [...team2Players];
    newPlayers[index] = value;
    setTeam2Players(newPlayers);
  };

  const handleStart = () => {
    if (
      !team1Name ||
      !team2Name ||
      team1Players.some((p) => !p) ||
      team2Players.some((p) => !p)
    ) {
      alert('Lütfen tüm alanları doldurun!');
      return;
    }

    const teams: [Team, Team] = [
      {
        name: team1Name,
        players: team1Players.map((name) => ({ name })),
        score: 0,
        color: 'bg-blue-600',
      },
      {
        name: team2Name,
        players: team2Players.map((name) => ({ name })),
        score: 0,
        color: 'bg-red-600',
      },
    ];

    onStart(teams);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Aileler Yarışıyor
          </h1>
          <p className="text-2xl text-blue-200">Takımlarınızı Oluşturun</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white text-center mb-6">
              1. Takım
            </h2>

            <input
              type="text"
              placeholder="Takım Adı"
              value={team1Name}
              onChange={(e) => setTeam1Name(e.target.value)}
              className="w-full px-4 py-3 rounded-lg mb-4 bg-white/20 border border-white/30 text-white placeholder-white/60 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {team1Players.map((player, index) => (
              <input
                key={index}
                type="text"
                placeholder={`${index + 1}. Oyuncu`}
                value={player}
                onChange={(e) =>
                  handleTeam1PlayerChange(index, e.target.value)
                }
                className="w-full px-4 py-3 rounded-lg mb-3 bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            ))}
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white text-center mb-6">
              2. Takım
            </h2>

            <input
              type="text"
              placeholder="Takım Adı"
              value={team2Name}
              onChange={(e) => setTeam2Name(e.target.value)}
              className="w-full px-4 py-3 rounded-lg mb-4 bg-white/20 border border-white/30 text-white placeholder-white/60 text-lg focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            {team2Players.map((player, index) => (
              <input
                key={index}
                type="text"
                placeholder={`${index + 1}. Oyuncu`}
                value={player}
                onChange={(e) =>
                  handleTeam2PlayerChange(index, e.target.value)
                }
                className="w-full px-4 py-3 rounded-lg mb-3 bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <button
            onClick={handleStart}
            className="px-16 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-2xl font-bold rounded-full shadow-2xl hover:scale-105 transform transition-all duration-200 hover:shadow-yellow-500/50"
          >
            Oyunu Başlat
          </button>
        </div>
      </div>
    </div>
  );
}