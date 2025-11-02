import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function GlassCard({ children, className, hover = true, onClick }) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        'p-4 sm:p-5 md:p-6 rounded-xl shadow-glass backdrop-blur-md border',
        'bg-white/20 border-white/40',
        'dark:bg-gray-800/30 dark:border-gray-700/30',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
