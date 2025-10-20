import { motion } from 'framer-motion';
import { Trophy, User, Bot } from 'lucide-react';
import { Score } from '../types/game';

interface ScoreboardProps {
  score: Score;
  onReset: () => void;
}

export const Scoreboard = ({ score, onReset }: ScoreboardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-700 rounded-2xl shadow-xl p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="text-amber-500" size={24} />
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Scoreboard</h2>
        </div>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-gray-200 dark:bg-slate-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-slate-500 transition-colors text-sm font-medium"
        >
          Reset
        </button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <User className="mx-auto mb-2 text-blue-600 dark:text-blue-400" size={24} />
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{score.player}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">You</div>
        </div>
        <div className="text-center p-4 bg-gray-50 dark:bg-slate-600/50 rounded-xl">
          <div className="text-3xl font-bold text-gray-600 dark:text-gray-300">{score.draws}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">Draws</div>
        </div>
        <div className="text-center p-4 bg-rose-50 dark:bg-rose-900/20 rounded-xl">
          <Bot className="mx-auto mb-2 text-rose-600 dark:text-rose-400" size={24} />
          <div className="text-3xl font-bold text-rose-600 dark:text-rose-400">{score.ai}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">AI</div>
        </div>
      </div>
    </motion.div>
  );
};
