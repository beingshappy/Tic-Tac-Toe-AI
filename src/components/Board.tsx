import { motion } from 'framer-motion';
import { Cell } from './Cell';
import { Board as BoardType } from '../types/game';

interface BoardProps {
  board: BoardType;
  winningLine: number[] | null;
  onCellClick: (index: number) => void;
  disabled: boolean;
}

export const Board = ({ board, winningLine, onCellClick, disabled }: BoardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-3 gap-3 p-6 bg-gray-100 dark:bg-slate-800 rounded-2xl shadow-xl"
    >
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onClick={() => onCellClick(index)}
          isWinningCell={winningLine?.includes(index) || false}
          disabled={disabled}
        />
      ))}
    </motion.div>
  );
};
