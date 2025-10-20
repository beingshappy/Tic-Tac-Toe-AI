export type Player = 'X' | 'O' | null;
export type Board = Player[];
export type Difficulty = 'easy' | 'hard';
export type Theme = 'light' | 'dark';

export interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player;
  winningLine: number[] | null;
  isDraw: boolean;
  isGameOver: boolean;
}

export interface Score {
  player: number;
  ai: number;
  draws: number;
}
