export interface Player {
  name: string;
}

export interface Team {
  name: string;
  players: Player[];
  score: number;
  color: string;
}

export type GameScreen = 'setup' | 'game' | 'winner';

export interface AnswerHistoryItem {
  teamIndex: 0 | 1;
  playerName: string;
  answer: string;
  isCorrect: boolean;
  matchedAnswerText?: string;
}

export interface GameState {
  teams: [Team, Team];
  currentQuestionIndex: number;
  revealedAnswers: number[];
  currentTurn: 0 | 1 | null;
  wrongAnswers: number;
  screen: GameScreen;
}