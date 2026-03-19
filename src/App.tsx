import { useEffect, useMemo, useRef, useState } from 'react';
import TeamSetup from './components/TeamSetup';
import GameBoard from './components/GameBoard';
import WinnerScreen from './components/WinnerScreen';
import { Team, GameScreen, AnswerHistoryItem } from './types/game';
import { questions } from './data/questions';

function App() {
  const [screen, setScreen] = useState<GameScreen>('setup');
  const [teams, setTeams] = useState<[Team, Team]>([
    { name: '', players: [], score: 0, color: 'bg-blue-600' },
    { name: '', players: [], score: 0, color: 'bg-red-600' },
  ]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [revealedAnswers, setRevealedAnswers] = useState<number[]>([]);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [currentTurn, setCurrentTurn] = useState<0 | 1 | null>(null);
  const [teamTimers, setTeamTimers] = useState<[number, number]>([120, 120]);
  const [statusMessage, setStatusMessage] = useState(
    'İlk cevap hakkı için takımlardan biri butona bassın.'
  );

  const [activePlayerIndexes, setActivePlayerIndexes] = useState<[number, number]>([0, 0]);
  const [answerHistory, setAnswerHistory] = useState<AnswerHistoryItem[]>([]);
  const [showWrongOverlay, setShowWrongOverlay] = useState(false);
  const [lastCorrectAnswerIndex, setLastCorrectAnswerIndex] = useState<number | null>(null);

  const correctAudioRef = useRef<HTMLAudioElement | null>(null);
  const wrongAudioRef = useRef<HTMLAudioElement | null>(null);
  const buzzerAudioRef = useRef<HTMLAudioElement | null>(null);

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    correctAudioRef.current = new Audio('/sounds/correct.mp3');
    wrongAudioRef.current = new Audio('/sounds/wrong.mp3');
    buzzerAudioRef.current = new Audio('/sounds/buzzer.mp3');
  }, []);

  const playSound = (type: 'correct' | 'wrong' | 'buzzer') => {
    const map = {
      correct: correctAudioRef.current,
      wrong: wrongAudioRef.current,
      buzzer: buzzerAudioRef.current,
    };

    const audio = map[type];
    if (!audio) return;

    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  const normalizeAnswer = (text: string) => {
    return text
      .toLocaleLowerCase('tr-TR')
      .trim()
      .replace(/\s+/g, ' ');
  };

  const currentPlayerName = useMemo(() => {
    if (currentTurn === null) return '';
    const idx = activePlayerIndexes[currentTurn];
    return teams[currentTurn]?.players?.[idx]?.name || '';
  }, [currentTurn, activePlayerIndexes, teams]);

  const rotatePlayerInTeam = (teamIndex: 0 | 1) => {
    setActivePlayerIndexes((prev) => {
      const updated: [number, number] = [...prev] as [number, number];
      const playerCount = teams[teamIndex].players.length;
      updated[teamIndex] = (updated[teamIndex] + 1) % playerCount;
      return updated;
    });
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setRevealedAnswers([]);
      setWrongAnswers(0);
      setCurrentTurn(null);
      setTeamTimers([120, 120]);
      setStatusMessage('İlk cevap hakkı için takımlardan biri butona bassın.');
      setAnswerHistory([]);
      setShowWrongOverlay(false);
      setLastCorrectAnswerIndex(null);
      setActivePlayerIndexes([0, 0]);
    } else {
      setScreen('winner');
    }
  };

  const addPointsToTeam = (teamIndex: 0 | 1, points: number) => {
    setTeams((prevTeams) => {
      const updated: [Team, Team] = [...prevTeams] as [Team, Team];
      updated[teamIndex] = {
        ...updated[teamIndex],
        score: updated[teamIndex].score + points,
      };
      return updated;
    });
  };

  const switchTurnToOtherTeam = () => {
    if (currentTurn === null) return;
    const otherTeam = currentTurn === 0 ? 1 : 0;

    setCurrentTurn(otherTeam);
    setWrongAnswers(0);
    setStatusMessage(
      `3 yanlış yapıldı. Sıra artık ${teams[otherTeam].name} takımında. Oyuncu: ${
        teams[otherTeam].players[activePlayerIndexes[otherTeam]]?.name || ''
      }`
    );
  };

  const handleStartGame = (newTeams: [Team, Team]) => {
    setTeams(newTeams);
    setScreen('game');
    setCurrentQuestionIndex(0);
    setRevealedAnswers([]);
    setWrongAnswers(0);
    setCurrentTurn(null);
    setTeamTimers([120, 120]);
    setStatusMessage('İlk cevap hakkı için takımlardan biri butona bassın.');
    setActivePlayerIndexes([0, 0]);
    setAnswerHistory([]);
    setShowWrongOverlay(false);
    setLastCorrectAnswerIndex(null);
  };

  const handleTeamBuzzed = (teamIndex: 0 | 1) => {
    setCurrentTurn(teamIndex);
    setWrongAnswers(0);
    setStatusMessage(
      `${teams[teamIndex].name} ilk cevap hakkını aldı. Oyuncu: ${
        teams[teamIndex].players[activePlayerIndexes[teamIndex]]?.name || ''
      }`
    );
    playSound('buzzer');
  };

  const registerWrongAnswer = (answerText: string) => {
    if (currentTurn === null) return;

    setAnswerHistory((prev) => [
      {
        teamIndex: currentTurn,
        playerName: teams[currentTurn].players[activePlayerIndexes[currentTurn]].name,
        answer: answerText,
        isCorrect: false,
      },
      ...prev,
    ]);

    playSound('wrong');
    setShowWrongOverlay(true);
    setTimeout(() => setShowWrongOverlay(false), 900);

    const nextWrong = wrongAnswers + 1;

    rotatePlayerInTeam(currentTurn);

    if (nextWrong >= 3) {
      switchTurnToOtherTeam();
    } else {
      setWrongAnswers(nextWrong);
      setStatusMessage(
        `${teams[currentTurn].name} yanlış cevap verdi. (${nextWrong}/3) Sıradaki oyuncu: ${
          teams[currentTurn].players[
            (activePlayerIndexes[currentTurn] + 1) % teams[currentTurn].players.length
          ]?.name || ''
        }`
      );
    }
  };

  const handleSubmitAnswer = (inputAnswer: string) => {
    if (currentTurn === null) return;

    const normalizedInput = normalizeAnswer(inputAnswer);

    const matchedIndex = currentQuestion.answers.findIndex((answer, index) => {
      if (revealedAnswers.includes(index)) return false;

      const validAnswers = [answer.text, ...(answer.aliases || [])].map((item) =>
        normalizeAnswer(item)
      );

      return validAnswers.includes(normalizedInput);
    });

    if (matchedIndex === -1) {
      registerWrongAnswer(inputAnswer);
      return;
    }

    const matchedAnswer = currentQuestion.answers[matchedIndex];

    setAnswerHistory((prev) => [
      {
        teamIndex: currentTurn,
        playerName: teams[currentTurn].players[activePlayerIndexes[currentTurn]].name,
        answer: inputAnswer,
        isCorrect: true,
        matchedAnswerText: matchedAnswer.text,
      },
      ...prev,
    ]);

    setRevealedAnswers((prev) => [...prev, matchedIndex]);
    addPointsToTeam(currentTurn, matchedAnswer.points);
    setWrongAnswers(0);
    setLastCorrectAnswerIndex(matchedIndex);
    playSound('correct');

    setTimeout(() => setLastCorrectAnswerIndex(null), 1000);

    rotatePlayerInTeam(currentTurn);

    const nextPlayerName =
      teams[currentTurn].players[
        (activePlayerIndexes[currentTurn] + 1) % teams[currentTurn].players.length
      ]?.name || '';

    setStatusMessage(
      `${teams[currentTurn].name} doğru cevap verdi: "${matchedAnswer.text}" (+${matchedAnswer.points} puan). Sıradaki oyuncu: ${nextPlayerName}`
    );

    const willRevealAllAnswers =
      revealedAnswers.length + 1 === currentQuestion.answers.length;

    if (willRevealAllAnswers) {
      setTimeout(() => {
        goToNextQuestion();
      }, 1800);
    }
  };

  useEffect(() => {
    if (screen !== 'game' || currentTurn === null) return;

    const interval = setInterval(() => {
      setTeamTimers((prev) => {
        const updated: [number, number] = [...prev] as [number, number];
        if (updated[currentTurn] > 0) {
          updated[currentTurn] -= 1;
        }
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [screen, currentTurn]);

  useEffect(() => {
    if (screen !== 'game' || currentTurn === null) return;

    if (teamTimers[currentTurn] === 0) {
      const otherTeam = currentTurn === 0 ? 1 : 0;

      if (teamTimers[otherTeam] > 0) {
        setCurrentTurn(otherTeam);
        setWrongAnswers(0);
        setStatusMessage(
          `${teams[currentTurn].name} takımının süresi bitti. Sıra ${teams[otherTeam].name} takımına geçti. Oyuncu: ${
            teams[otherTeam].players[activePlayerIndexes[otherTeam]]?.name || ''
          }`
        );
      } else {
        setStatusMessage('İki takımın da süresi bitti. Sonraki soruya geçiliyor.');
        setTimeout(() => {
          goToNextQuestion();
        }, 1200);
      }
    }
  }, [teamTimers, currentTurn, screen, teams, activePlayerIndexes]);

  const handleRestart = () => {
    setScreen('setup');
    setTeams([
      { name: '', players: [], score: 0, color: 'bg-blue-600' },
      { name: '', players: [], score: 0, color: 'bg-red-600' },
    ]);
    setCurrentQuestionIndex(0);
    setRevealedAnswers([]);
    setWrongAnswers(0);
    setCurrentTurn(null);
    setTeamTimers([120, 120]);
    setStatusMessage('İlk cevap hakkı için takımlardan biri butona bassın.');
    setActivePlayerIndexes([0, 0]);
    setAnswerHistory([]);
    setShowWrongOverlay(false);
    setLastCorrectAnswerIndex(null);
  };

  return (
    <>
      {screen === 'setup' && <TeamSetup onStart={handleStartGame} />}

      {screen === 'game' && (
        <GameBoard
          teams={teams}
          currentQuestion={currentQuestion}
          revealedAnswers={revealedAnswers}
          wrongAnswers={wrongAnswers}
          currentTurn={currentTurn}
          onSubmitAnswer={handleSubmitAnswer}
          onNextQuestion={goToNextQuestion}
          onTeamBuzzed={handleTeamBuzzed}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          teamTimers={teamTimers}
          statusMessage={statusMessage}
          activePlayerIndexes={activePlayerIndexes}
          answerHistory={answerHistory}
          showWrongOverlay={showWrongOverlay}
          lastCorrectAnswerIndex={lastCorrectAnswerIndex}
          currentPlayerName={currentPlayerName}
        />
      )}

      {screen === 'winner' && (
        <WinnerScreen teams={teams} onRestart={handleRestart} />
      )}
    </>
  );
}

export default App;