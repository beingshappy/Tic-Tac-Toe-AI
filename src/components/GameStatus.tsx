import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Player } from '../types/game';

interface GameStatusProps {
  winner: Player;
  isDraw: boolean;
  isAiThinking: boolean;
  currentPlayer: Player;
  isReplaying: boolean;
}

export const GameStatus = ({ winner, isDraw, isAiThinking, currentPlayer, isReplaying }: GameStatusProps) => {
  const getStatusMessage = () => {
    if (isReplaying) return 'Replaying Game...';
    if (winner === 'X') return 'You Win!';
    if (winner === 'O') return 'AI Wins!';
    if (isDraw) return "It's a Draw!";
    if (isAiThinking) return 'AI is thinking...';
    return currentPlayer === 'X' ? 'Your Turn' : "AI's Turn";
  };

  const getStatusColor = () => {
    if (winner === 'X') return 'text-blue-600 dark:text-blue-400';
    if (winner === 'O') return 'text-rose-600 dark:text-rose-400';
    if (isDraw) return 'text-amber-600 dark:text-amber-400';
    return 'text-gray-700 dark:text-gray-200';
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={getStatusMessage()}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2 }}
        className="text-center mb-6"
      >
        <div className={`text-3xl font-bold flex items-center justify-center gap-3 ${getStatusColor()}`}>
          {isAiThinking && <Loader2 className="animate-spin" size={32} />}
          {getStatusMessage()}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
