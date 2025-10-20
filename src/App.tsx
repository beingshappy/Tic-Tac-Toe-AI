import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { Board } from './components/Board';
import { Scoreboard } from './components/Scoreboard';
import { GameControls } from './components/GameControls';
import { GameStatus } from './components/GameStatus';
import { useGameState } from './hooks/useGameState';
import { useTheme } from './hooks/useTheme';

function App() {
  const {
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
  } = useGameState();

  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 transition-colors duration-300 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Gamepad2 className="text-blue-600 dark:text-blue-400" size={40} />
            <h1 className="text-5xl font-bold text-gray-800 dark:text-white">
              Tic Tac Toe
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300">Challenge the AI</p>
        </motion.div>

        <Scoreboard score={score} onReset={resetScore} />

        <GameStatus
          winner={gameState.winner}
          isDraw={gameState.isDraw}
          isAiThinking={isAiThinking}
          currentPlayer={gameState.currentPlayer}
          isReplaying={isReplaying}
        />

        <Board
          board={gameState.board}
          winningLine={gameState.winningLine}
          onCellClick={handlePlayerMove}
          disabled={gameState.isGameOver || isAiThinking || isReplaying}
        />

        <GameControls
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
          onNewGame={resetGame}
          onReplay={replayGame}
          isReplaying={isReplaying}
          canReplay={gameState.isGameOver}
          theme={theme}
          onThemeToggle={toggleTheme}
        />
      </div>
    </div>
  );
}

export default App;
