import { GlassCard } from '@/components/ui/GlassCard';
import { DynamicChart } from '@/components/charts/DynamicChart';
import experienceData from '@/data/experience.json';
import { Briefcase } from 'lucide-react';

export function ExperienceChart({ height = 300, onDataPointClick }) {
  return (
    <GlassCard hover={!onDataPointClick}>
      <div className="mb-3 sm:mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="text-primary dark:text-primary" size={20} />
          <h3 className="text-xl sm:text-2xl font-heading font-semibold text-text-main dark:text-gray-100">Experience</h3>
        </div>
        <p className="text-xs sm:text-sm text-text-secondary dark:text-gray-400 font-body">
          {experienceData.length} professional roles
        </p>
      </div>
      <DynamicChart data={experienceData} category="experience" height={height} onDataPointClick={onDataPointClick} />
    </GlassCard>
  );
}
