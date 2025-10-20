import { useState, useCallback, useEffect } from 'react';
import { Board, Player, GameState, Difficulty, Score } from '../types/game';
import { checkWinner, checkDraw, getBestMove, getRandomMove } from '../utils/gameLogic';

const INITIAL_BOARD: Board = Array(9).fill(null);

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: INITIAL_BOARD,
    currentPlayer: 'X',
    winner: null,
    winningLine: null,
    isDraw: false,
    isGameOver: false,
  });

  const [difficulty, setDifficulty] = useState<Difficulty>('hard');
  const [score, setScore] = useState<Score>({ player: 0, ai: 0, draws: 0 });
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [moveHistory, setMoveHistory] = useState<number[]>([]);
  const [isReplaying, setIsReplaying] = useState(false);

  const makeMove = useCallback((index: number, player: Player) => {
    setGameState(prev => {
      if (prev.board[index] !== null || prev.isGameOver) return prev;

      const newBoard = [...prev.board];
      newBoard[index] = player;

      const { winner, line } = checkWinner(newBoard);
      const isDraw = checkDraw(newBoard);
      const isGameOver = winner !== null || isDraw;

      return {
        board: newBoard,
        currentPlayer: player === 'X' ? 'O' : 'X',
        winner,
        winningLine: line,
        isDraw,
        isGameOver,
      };
    });

    setMoveHistory(prev => [...prev, index]);
  }, []);

  const handlePlayerMove = useCallback((index: number) => {
    if (gameState.board[index] === null && !gameState.isGameOver && !isAiThinking) {
      makeMove(index, 'X');
    }
  }, [gameState.board, gameState.isGameOver, isAiThinking, makeMove]);

  const resetGame = useCallback(() => {
    setGameState({
      board: INITIAL_BOARD,
      currentPlayer: 'X',
      winner: null,
      winningLine: null,
      isDraw: false,
      isGameOver: false,
    });
    setMoveHistory([]);
    setIsReplaying(false);
  }, []);

  const resetScore = useCallback(() => {
    setScore({ player: 0, ai: 0, draws: 0 });
  }, []);

  const replayGame = useCallback(() => {
    if (moveHistory.length === 0) return;

    setIsReplaying(true);
    setGameState({
      board: INITIAL_BOARD,
      currentPlayer: 'X',
      winner: null,
      winningLine: null,
      isDraw: false,
      isGameOver: false,
    });

    let currentPlayer: Player = 'X';
    moveHistory.forEach((move, index) => {
      setTimeout(() => {
        setGameState(prev => {
          const newBoard = [...prev.board];
          newBoard[move] = currentPlayer;

          const { winner, line } = checkWinner(newBoard);
          const isDraw = checkDraw(newBoard);
          const isGameOver = winner !== null || isDraw;

          const nextPlayer = currentPlayer === 'X' ? 'O' : 'X';
          currentPlayer = nextPlayer;

          if (index === moveHistory.length - 1) {
            setTimeout(() => setIsReplaying(false), 500);
          }

          return {
            board: newBoard,
            currentPlayer: nextPlayer,
            winner,
            winningLine: line,
            isDraw,
            isGameOver,
          };
        });
      }, index * 600);
    });
  }, [moveHistory]);

  useEffect(() => {
    if (gameState.currentPlayer === 'O' && !gameState.isGameOver && !isReplaying) {
      setIsAiThinking(true);
      const timer = setTimeout(() => {
        const aiMove = difficulty === 'hard'
          ? getBestMove([...gameState.board])
          : Math.random() < 0.7
            ? getRandomMove([...gameState.board])
            : getBestMove([...gameState.board]);

        makeMove(aiMove, 'O');
        setIsAiThinking(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [gameState.currentPlayer, gameState.board, gameState.isGameOver, difficulty, makeMove, isReplaying]);

  useEffect(() => {
    if (gameState.isGameOver) {
      setScore(prev => {
        if (gameState.winner === 'X') {
          return { ...prev, player: prev.player + 1 };
        } else if (gameState.winner === 'O') {
          return { ...prev, ai: prev.ai + 1 };
        } else if (gameState.isDraw) {
          return { ...prev, draws: prev.draws + 1 };
        }
        return prev;
      });
    }
  }, [gameState.isGameOver, gameState.winner, gameState.isDraw]);

  return {
    gameState,
    difficulty,
    setDifficulty,
    score,
    isAiThinking,
    handlePlayerMove,
    resetGame,
    resetScore,
    replayGame,
    isReplaying,
  };
};
