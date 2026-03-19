import { Team } from '../types/game';
import { Trophy, Sparkles, Medal, RotateCcw } from 'lucide-react';

interface WinnerScreenProps {
  teams: [Team, Team];
  onRestart: () => void;
}

export default function WinnerScreen({ teams, onRestart }: WinnerScreenProps) {
  const winner = teams[0].score >= teams[1].score ? teams[0] : teams[1];
  const loser = teams[0].score >= teams[1].score ? teams[1] : teams[0];
  const isTie = teams[0].score === teams[1].score;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full text-center">
        <div className="mb-8 animate-bounce">
          <Sparkles className="w-24 h-24 text-yellow-400 mx-auto mb-4" />
        </div>

        <h1 className="text-6xl md:text-7xl font-bold text-white mb-8 drop-shadow-lg">
          {isTie ? 'Beraberlik!' : 'Kazanan Takım!'}
        </h1>

        {isTie ? (
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {teams.map((team, i) => (
              <div
                key={i}
                className={`${team.color} rounded-3xl p-10 shadow-2xl`}
              >
                <Medal className="w-24 h-24 text-yellow-300 mx-auto mb-5" />
                <h2 className="text-4xl font-bold text-white mb-4">{team.name}</h2>
                <div className="text-7xl font-bold text-yellow-300 mb-4">
                  {team.score}
                </div>
                <div className="text-xl text-white/90 mb-6">PUAN</div>

                <div className="grid grid-cols-2 gap-3">
                  {team.players.map((player, index) => (
                    <div
                      key={index}
                      className="bg-white/20 rounded-lg p-3 text-lg text-white font-semibold"
                    >
                      {player.name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div
              className={`${winner.color} rounded-3xl p-12 mb-8 transform scale-105 shadow-2xl`}
            >
              <Trophy className="w-32 h-32 text-yellow-300 mx-auto mb-6" />
              <h2 className="text-5xl font-bold text-white mb-4">{winner.name}</h2>
              <div className="text-8xl font-bold text-yellow-300 mb-6">
                {winner.score}
              </div>
              <div className="text-2xl text-white/90">PUAN</div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {winner.players.map((player, i) => (
                  <div
                    key={i}
                    className="bg-white/20 rounded-lg p-3 text-xl text-white font-semibold"
                  >
                    {player.name}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">{loser.name}</h3>
              <div className="text-4xl font-bold text-white/70">
                {loser.score} Puan
              </div>
            </div>
          </>
        )}

        <button
          onClick={onRestart}
          className="inline-flex items-center gap-3 px-16 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-2xl font-bold rounded-full shadow-2xl hover:scale-105 transform transition-all duration-200"
        >
          <RotateCcw className="w-6 h-6" />
          Yeni Oyun
        </button>
      </div>
    </div>
  );
}