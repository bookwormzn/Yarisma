import { Team, AnswerHistoryItem } from '../types/game';
import { Question } from '../data/questions';
import { X, Zap, Clock, CheckCircle2, History } from 'lucide-react';
import { useState } from 'react';

interface GameBoardProps {
  teams: [Team, Team];
  currentQuestion: Question;
  revealedAnswers: number[];
  wrongAnswers: number;
  currentTurn: 0 | 1 | null;
  onSubmitAnswer: (answer: string) => void;
  onNextQuestion: () => void;
  onTeamBuzzed: (teamIndex: 0 | 1) => void;
  questionNumber: number;
  totalQuestions: number;
  teamTimers: [number, number];
  statusMessage: string;
  activePlayerIndexes: [number, number];
  answerHistory: AnswerHistoryItem[];
  showWrongOverlay: boolean;
  lastCorrectAnswerIndex: number | null;
  currentPlayerName: string;
}


export default function GameBoard({
  teams,
  currentQuestion,
  revealedAnswers,
  wrongAnswers,
  currentTurn,
  onSubmitAnswer,
  onNextQuestion,
  onTeamBuzzed,
  questionNumber,
  totalQuestions,
  teamTimers,
  statusMessage,
  activePlayerIndexes,
  answerHistory,
  showWrongOverlay,
  lastCorrectAnswerIndex,
  currentPlayerName,
}: GameBoardProps) {
  const [answerInput, setAnswerInput] = useState('');

  const currentPoints = revealedAnswers.reduce((sum, index) => {
    return sum + currentQuestion.answers[index].points;
  }, 0);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerInput.trim()) return;
    onSubmitAnswer(answerInput);
    setAnswerInput('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4 relative overflow-hidden">
      {showWrongOverlay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-red-900/40 backdrop-blur-sm animate-pulse">
          <div className="text-[200px] md:text-[300px] font-black text-red-500 drop-shadow-[0_0_30px_rgba(255,0,0,0.8)]">
            X
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <button
                onClick={() => currentTurn === null && onTeamBuzzed(0)}
                disabled={currentTurn !== null}
                className={`${teams[0].color} rounded-2xl p-6 text-white transform transition-all cursor-pointer hover:scale-105 disabled:cursor-not-allowed ${
                  currentTurn === 0 ? 'scale-105 ring-4 ring-yellow-400' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold">{teams[0].name}</h2>
                  {currentTurn === null ? (
                    <Zap className="w-6 h-6 animate-pulse" />
                  ) : (
                    <Clock className="w-6 h-6" />
                  )}
                </div>

                <div className="text-4xl font-bold mb-2">{teams[0].score}</div>
                <div className="text-lg font-semibold mb-3">
                  Süre: {formatTime(teamTimers[0])}
                </div>

                <div className="space-y-1">
                  {teams[0].players.map((player, i) => (
                    <div
                      key={i}
                      className={`text-sm rounded px-2 py-1 ${
                        currentTurn === 0 && activePlayerIndexes[0] === i
                          ? 'bg-white/30 font-bold'
                          : 'opacity-90'
                      }`}
                    >
                      {player.name}
                    </div>
                  ))}
                </div>

                {currentTurn === null && (
                  <div className="mt-4 text-sm font-semibold bg-white/30 py-2 rounded text-center">
                    BASILIN!
                  </div>
                )}
              </button>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-white flex flex-col items-center justify-center border border-white/20">
                <div className="text-sm text-blue-200 mb-1">
                  Soru {questionNumber}/{totalQuestions}
                </div>

                <div className="flex gap-2 mb-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        i < wrongAnswers ? 'bg-red-500' : 'bg-white/20'
                      }`}
                    >
                      {i < wrongAnswers && <X className="w-8 h-8" />}
                    </div>
                  ))}
                </div>

                <div className="text-3xl font-bold text-yellow-400">
                  {currentPoints}
                </div>
                <div className="text-xs text-blue-200 mb-3">Açılan Toplam Puan</div>

                <div className="text-center text-sm text-white/90 min-h-[60px] px-2">
                  {statusMessage}
                </div>
              </div>

              <button
                onClick={() => currentTurn === null && onTeamBuzzed(1)}
                disabled={currentTurn !== null}
                className={`${teams[1].color} rounded-2xl p-6 text-white transform transition-all cursor-pointer hover:scale-105 disabled:cursor-not-allowed ${
                  currentTurn === 1 ? 'scale-105 ring-4 ring-yellow-400' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold">{teams[1].name}</h2>
                  {currentTurn === null ? (
                    <Zap className="w-6 h-6 animate-pulse" />
                  ) : (
                    <Clock className="w-6 h-6" />
                  )}
                </div>

                <div className="text-4xl font-bold mb-2">{teams[1].score}</div>
                <div className="text-lg font-semibold mb-3">
                  Süre: {formatTime(teamTimers[1])}
                </div>

                <div className="space-y-1">
                  {teams[1].players.map((player, i) => (
                    <div
                      key={i}
                      className={`text-sm rounded px-2 py-1 ${
                        currentTurn === 1 && activePlayerIndexes[1] === i
                          ? 'bg-white/30 font-bold'
                          : 'opacity-90'
                      }`}
                    >
                      {player.name}
                    </div>
                  ))}
                </div>

                {currentTurn === null && (
                  <div className="mt-4 text-sm font-semibold bg-white/30 py-2 rounded text-center">
                    BASILIN!
                  </div>
                )}
              </button>
            </div>

            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 mb-6 text-center shadow-2xl">
              <div className="text-white text-sm font-semibold mb-2">
                100 KİŞİYE SORDUK
              </div>
              <h1 className="text-4xl font-bold text-white drop-shadow-lg">
                {currentQuestion.question}
              </h1>
            </div>

            <div className="grid gap-3 mb-6">
              {currentQuestion.answers.map((answer, index) => {
                const isRevealed = revealedAnswers.includes(index);
                const isLastCorrect = lastCorrectAnswerIndex === index;

                return (
                  <div
                    key={index}
                    className={`p-6 rounded-xl text-left transition-all transform ${
                      isRevealed
                        ? 'bg-green-500 text-white'
                        : 'bg-white/10 backdrop-blur-lg border border-white/20 text-white'
                    } ${isLastCorrect ? 'scale-105 ring-4 ring-yellow-300 animate-pulse' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold ${
                            isRevealed ? 'bg-white/20' : 'bg-white/10'
                          }`}
                        >
                          {index + 1}
                        </div>
                        <div className="text-2xl font-semibold">
                          {isRevealed ? answer.text : '????'}
                        </div>
                      </div>

                      {isRevealed && (
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-8 h-8" />
                          <div className="text-4xl font-bold">{answer.points}</div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {currentTurn !== null && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="text-center text-white text-xl font-bold mb-2">
                  Sıra: {teams[currentTurn].name}
                </div>
                <div className="text-center text-yellow-300 text-lg font-semibold mb-4">
                  Oyuncu: {currentPlayerName}
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col md:flex-row gap-4 items-center justify-center"
                >
                  <input
                    type="text"
                    value={answerInput}
                    onChange={(e) => setAnswerInput(e.target.value)}
                    placeholder="Oyuncunun cevabını yazın"
                    className="w-full md:w-[500px] px-4 py-4 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                  <button
                    type="submit"
                    className="px-8 py-4 bg-green-600 text-white text-xl font-bold rounded-xl hover:bg-green-700 transition-all"
                  >
                    Cevabı Kontrol Et
                  </button>
                  <button
                    type="button"
                    onClick={onNextQuestion}
                    className="px-8 py-4 bg-gray-600 text-white text-xl font-bold rounded-xl hover:bg-gray-700 transition-all"
                  >
                    Soruyu Geç
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="xl:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 sticky top-4">
              <div className="flex items-center gap-2 text-white text-xl font-bold mb-4">
                <History className="w-5 h-5" />
                Cevap Geçmişi
              </div>

              <div className="space-y-3 max-h-[700px] overflow-y-auto">
                {answerHistory.length === 0 && (
                  <div className="text-white/70 text-sm">
                    Henüz cevap girilmedi.
                  </div>
                )}

                {answerHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl p-3 border ${
                      item.isCorrect
                        ? 'bg-green-500/20 border-green-400/40 text-white'
                        : 'bg-red-500/20 border-red-400/40 text-white'
                    }`}
                  >
                    <div className="text-sm font-bold mb-1">
                      {teams[item.teamIndex].name} - {item.playerName}
                    </div>
                    <div className="text-base">
                      Yazılan: <span className="font-semibold">{item.answer}</span>
                    </div>
                    <div className="text-sm mt-1">
                      Durum:{' '}
                      {item.isCorrect
                        ? `Doğru (${item.matchedAnswerText})`
                        : 'Yanlış'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}