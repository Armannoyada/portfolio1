import { GlassCard } from '@/components/ui/GlassCard';
import { DynamicChart } from '@/components/charts/DynamicChart';
import projectsData from '@/data/projects.json';
import { FolderGit2 } from 'lucide-react';

export function ProjectsChart({ height = 300, onDataPointClick }) {
  return (
    <GlassCard hover={!onDataPointClick}>
      <div className="mb-3 sm:mb-4">
        <div className="flex items-center gap-2 mb-2">
          <FolderGit2 className="text-primary dark:text-primary" size={20} />
          <h3 className="text-xl sm:text-2xl font-heading font-semibold text-text-main dark:text-gray-100">Projects</h3>
        </div>
        <p className="text-xs sm:text-sm text-text-secondary dark:text-gray-400 font-body">
          {projectsData.length} major projects completed
        </p>
      </div>
      <DynamicChart data={projectsData} category="projects" height={height} onDataPointClick={onDataPointClick} />
    </GlassCard>
  );
}
