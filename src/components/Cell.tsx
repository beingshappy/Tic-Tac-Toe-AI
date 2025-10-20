import { motion } from 'framer-motion';
import { Player } from '../types/game';

interface CellProps {
  value: Player;
  onClick: () => void;
  isWinningCell: boolean;
  disabled: boolean;
}

export const Cell = ({ value, onClick, isWinningCell, disabled }: CellProps) => {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || value !== null}
      className={`
        aspect-square rounded-xl flex items-center justify-center text-5xl font-bold
        transition-all duration-200 relative overflow-hidden
        ${value === null && !disabled ? 'hover:scale-105 cursor-pointer' : ''}
        ${isWinningCell
          ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 dark:from-emerald-500 dark:to-emerald-700 shadow-lg'
          : 'bg-white dark:bg-slate-700 hover:bg-gray-50 dark:hover:bg-slate-600 shadow-md'
        }
        ${disabled && value === null ? 'cursor-not-allowed opacity-50' : ''}
      `}
      whileHover={value === null && !disabled ? { scale: 1.05 } : {}}
      whileTap={value === null && !disabled ? { scale: 0.95 } : {}}
    >
      {value && (
        <motion.span
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className={`
            ${value === 'X' ? 'text-blue-600 dark:text-blue-400' : 'text-rose-600 dark:text-rose-400'}
            ${isWinningCell ? 'text-white' : ''}
          `}
        >
          {value}
        </motion.span>
      )}
    </motion.button>
  );
};
