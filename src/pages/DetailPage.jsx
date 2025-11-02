import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Calendar, Award } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { SkillsChart } from '@/components/charts/SkillsChart';
import { ProjectsChart } from '@/components/charts/ProjectsChart';
import { EducationChart } from '@/components/charts/EducationChart';
import { ExperienceChart } from '@/components/charts/ExperienceChart';
import skillsData from '@/data/skills.json';
import projectsData from '@/data/projects.json';
import educationData from '@/data/education.json';
import experienceData from '@/data/experience.json';
import { formatDateRange } from '@/lib/utils';

const dataMap = {
  skills: skillsData,
  projects: projectsData,
  education: educationData,
  experience: experienceData,
};

const chartMap = {
  skills: SkillsChart,
  projects: ProjectsChart,
  education: EducationChart,
  experience: ExperienceChart,
};

const categoryTitles = {
  skills: 'Skills Overview',
  projects: 'Projects Portfolio',
  education: 'Education & Certifications',
  experience: 'Professional Experience',
};

export function DetailPage() {
  const { category, id } = useParams();
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(null);

  const data = dataMap[category] || [];
  const ChartComponent = chartMap[category];

  useEffect(() => {
    // Set initial selected item based on URL param
    if (id) {
      const item = data.find((d) => d.id === parseInt(id));
      if (item) {
        setSelectedItem(item);
      } else if (data.length > 0) {
        setSelectedItem(data[0]);
      }
    } else if (data.length > 0) {
      setSelectedItem(data[0]);
    }
  }, [category, id, data]);

  const handleDataPointClick = (item) => {
    setSelectedItem(item);
    // Update URL without navigation
    window.history.replaceState(null, '', `/detail/${category}/${item.id}`);
  };

  if (!ChartComponent || data.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <GlassCard>
          <p className="text-text-main dark:text-gray-200 font-body">Category not found</p>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-4 md:py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Theme Toggle and Back Button Row */}
        <div className="flex items-center justify-between mb-4 md:mb-6 gap-2">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="
              flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-lg backdrop-blur-md border shadow-glass
              bg-white/30 dark:bg-gray-800/30
              border-white/40 dark:border-gray-700/40
              text-text-main dark:text-gray-200 font-body font-medium text-sm md:text-base
              hover:bg-white/40 dark:hover:bg-gray-800/40
              transition-all duration-200
            "
          >
            <ArrowLeft size={18} className="md:w-5 md:h-5" />
            <span className="hidden sm:inline">Back to Dashboard</span>
            <span className="sm:hidden">Back</span>
          </motion.button>

          {/* Theme Toggle */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ThemeToggle />
          </motion.div>
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 md:mb-8"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-main dark:text-gray-100 mb-2">
            {categoryTitles[category]}
          </h1>
          <p className="text-sm md:text-base text-text-secondary dark:text-gray-400 font-body">
            Click on any data point in the chart to view detailed information
          </p>
        </motion.div>

        {/* Full Width Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 md:mb-8"
        >
          <ChartComponent height={300} className="md:h-[400px]" onDataPointClick={handleDataPointClick} />
        </motion.div>

        {/* Detail Panel */}
        {selectedItem && (
          <motion.div
            key={selectedItem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard className="p-4 sm:p-6 md:p-8">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 md:mb-6 gap-4">
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                    <h2 className="text-2xl sm:text-3xl font-heading font-bold text-text-main dark:text-gray-100">
                      {selectedItem.title}
                    </h2>
                    {selectedItem.demoLink && (
                      <a
                        href={selectedItem.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                          bg-primary/10 dark:bg-primary/20 
                          hover:bg-primary/20 dark:hover:bg-primary/30
                          text-primary dark:text-primary
                          transition-all duration-200
                          group
                          w-fit
                        "
                      >
                        <ExternalLink size={16} className="group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-medium">Live Demo</span>
                      </a>
                    )}
                  </div>
                  {(selectedItem.company || selectedItem.institution) && (
                    <p className="text-base sm:text-lg text-text-secondary dark:text-gray-300 font-body mb-2">
                      {selectedItem.company || selectedItem.institution}
                    </p>
                  )}
                  <div className="flex items-center gap-2 text-text-secondary dark:text-gray-400 text-sm sm:text-base">
                    <Calendar size={16} />
                    <span className="font-body text-sm">
                      {formatDateRange(selectedItem.start, selectedItem.end)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-2">
                  <div className="flex items-center gap-2">
                    <Award className="text-primary dark:text-primary" size={20} />
                    <span className="text-2xl font-heading font-bold text-primary dark:text-primary">
                      Level {selectedItem.level}
                    </span>
                  </div>
                  {selectedItem.category && (
                    <span className="px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary font-body text-sm font-medium">
                      {selectedItem.category}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-heading font-semibold text-text-main dark:text-gray-100 mb-3">
                  Description
                </h3>
                <p className="text-text-secondary dark:text-gray-300 font-body leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>

              {/* Tools/Technologies */}
              {selectedItem.tools && selectedItem.tools.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-heading font-semibold text-text-main dark:text-gray-100 mb-3">
                    Tools & Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.tools.map((tool, index) => (
                      <span
                        key={index}
                        className="
                          px-3 py-1 rounded-lg backdrop-blur-md border font-body text-sm
                          bg-white/40 dark:bg-gray-700/30
                          border-white/50 dark:border-gray-600/50
                          text-text-main dark:text-gray-200
                        "
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements (for education/experience) */}
              {selectedItem.achievements && selectedItem.achievements.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-heading font-semibold text-text-main dark:text-gray-100 mb-3">
                    Key Achievements
                  </h3>
                  <ul className="space-y-2">
                    {selectedItem.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary dark:text-primary mt-1">•</span>
                        <span className="text-text-secondary dark:text-gray-300 font-body">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Responsibilities (for experience) */}
              {selectedItem.responsibilities && selectedItem.responsibilities.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-heading font-semibold text-text-main dark:text-gray-100 mb-3">
                    Key Responsibilities
                  </h3>
                  <ul className="space-y-2">
                    {selectedItem.responsibilities.map((responsibility, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary dark:text-primary mt-1">•</span>
                        <span className="text-text-secondary dark:text-gray-300 font-body">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Metrics (for projects) */}
              {selectedItem.metrics && (
                <div className="mb-6">
                  <h3 className="text-lg font-heading font-semibold text-text-main dark:text-gray-100 mb-3">
                    Key Metrics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(selectedItem.metrics).map(([key, value]) => (
                      <div
                        key={key}
                        className="p-4 rounded-lg backdrop-blur-md border bg-white/30 dark:bg-gray-700/30 border-white/40 dark:border-gray-600/40"
                      >
                        <p className="text-sm text-text-secondary dark:text-gray-400 font-body mb-1 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </p>
                        <p className="text-2xl font-heading font-bold text-primary dark:text-primary">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Links */}
              <div className="flex flex-wrap gap-3">
                {selectedItem.link && (
                  <a
                    href={selectedItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-2 px-4 py-2 rounded-lg
                      bg-gradient-to-r from-primary to-accent text-white
                      font-body font-medium hover:shadow-lg transition-all duration-200
                    "
                  >
                    <ExternalLink size={18} />
                    View Certificate / Repository
                  </a>
                )}
                {selectedItem.demoLink && (
                  <a
                    href={selectedItem.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-2 px-4 py-2 rounded-lg backdrop-blur-md border
                      bg-white/40 dark:bg-gray-700/30
                      border-white/50 dark:border-gray-600/50
                      text-text-main dark:text-gray-200 font-body font-medium
                      hover:bg-white/50 dark:hover:bg-gray-700/40
                      transition-all duration-200
                    "
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}
