import { motion } from 'framer-motion';
import { RotateCcw, Play, Moon, Sun } from 'lucide-react';
import { Difficulty, Theme } from '../types/game';

interface GameControlsProps {
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onNewGame: () => void;
  onReplay: () => void;
  isReplaying: boolean;
  canReplay: boolean;
  theme: Theme;
  onThemeToggle: () => void;
}

export const GameControls = ({
  difficulty,
  onDifficultyChange,
  onNewGame,
  onReplay,
  isReplaying,
  canReplay,
  theme,
  onThemeToggle,
}: GameControlsProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-700 rounded-2xl shadow-xl p-6 mt-6"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Difficulty</span>
          <div className="flex gap-2">
            <button
              onClick={() => onDifficultyChange('easy')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                difficulty === 'easy'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-200 dark:bg-slate-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-slate-500'
              }`}
            >
              Easy
            </button>
            <button
              onClick={() => onDifficultyChange('hard')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                difficulty === 'hard'
                  ? 'bg-rose-500 text-white'
                  : 'bg-gray-200 dark:bg-slate-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-slate-500'
              }`}
            >
              Hard
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={onNewGame}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
          >
            <RotateCcw size={18} />
            New Game
          </button>
          <button
            onClick={onReplay}
            disabled={!canReplay || isReplaying}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play size={18} />
            Replay
          </button>
          <button
            onClick={onThemeToggle}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-700 dark:bg-slate-600 hover:bg-gray-800 dark:hover:bg-slate-500 text-white rounded-lg font-medium transition-colors"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
