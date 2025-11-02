import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { AreaChart, BarChart3, LineChart, PieChart, Radar } from 'lucide-react';

const chartTypes = [
  { id: 'area', label: 'Area', icon: AreaChart },
  { id: 'bar', label: 'Bar', icon: BarChart3 },
  { id: 'line', label: 'Line', icon: LineChart },
  { id: 'pie', label: 'Pie', icon: PieChart },
  { id: 'radar', label: 'Radar', icon: Radar },
];

export function ChartTypeFilter() {
  const { selectedChartType, setChartType } = useStore();

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      <span className="text-text-secondary dark:text-gray-400 font-body font-medium text-sm sm:text-base">
        Chart Type:
      </span>
      <div className="flex items-center gap-1.5 sm:gap-2">
        {chartTypes.map((type) => {
          const Icon = type.icon;
          const isActive = selectedChartType === type.id;

          return (
            <motion.button
              key={type.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setChartType(type.id)}
              title={type.label}
              className={`
                flex items-center justify-center p-2 sm:p-2.5 rounded-lg
                transition-all duration-200 border
                ${
                  isActive
                    ? 'bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-lg'
                    : 'bg-white/30 dark:bg-gray-800/30 backdrop-blur-md border-white/40 dark:border-gray-700/40 text-text-main dark:text-gray-200 hover:bg-white/40 dark:hover:bg-gray-800/40'
                }
              `}
            >
              <Icon size={18} className="sm:w-5 sm:h-5" />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
