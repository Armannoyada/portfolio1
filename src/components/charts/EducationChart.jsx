import { GlassCard } from '@/components/ui/GlassCard';
import { DynamicChart } from '@/components/charts/DynamicChart';
import educationData from '@/data/education.json';
import { GraduationCap } from 'lucide-react';

export function EducationChart({ height = 300, onDataPointClick }) {
  return (
    <GlassCard hover={!onDataPointClick}>
      <div className="mb-3 sm:mb-4">
        <div className="flex items-center gap-2 mb-2">
          <GraduationCap className="text-primary dark:text-primary" size={20} />
          <h3 className="text-xl sm:text-2xl font-heading font-semibold text-text-main dark:text-gray-100">Education</h3>
        </div>
        <p className="text-xs sm:text-sm text-text-secondary dark:text-gray-400 font-body">
          {educationData.length} certifications and degrees
        </p>
      </div>
      <DynamicChart data={educationData} category="education" height={height} onDataPointClick={onDataPointClick} />
    </GlassCard>
  );
}
