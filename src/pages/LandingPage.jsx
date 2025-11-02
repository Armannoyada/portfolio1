import { motion } from 'framer-motion';
import { SocialIcons } from '@/components/ui/SocialIcons';
import { ChartTypeFilter } from '@/components/ui/ChartTypeFilter';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ResumeViewer } from '@/components/ui/ResumeViewer';
import { SkillsChart } from '@/components/charts/SkillsChart';
import { ProjectsChart } from '@/components/charts/ProjectsChart';
import { EducationChart } from '@/components/charts/EducationChart';
import { ExperienceChart } from '@/components/charts/ExperienceChart';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

export function LandingPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto"
      >
        {/* Top Bar - Resume Button (Left), Social Icons (Center-Left), Theme Toggle (Right) */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col md:flex-row items-center gap-4 md:gap-8 mb-6"
        >
          <div className="flex items-center gap-4 w-full md:w-auto">
            <ResumeViewer />
            <div className="md:hidden ml-auto">
              <ThemeToggle />
            </div>
          </div>
          <div className="hidden md:flex">
            <SocialIcons />
          </div>
          <div className="hidden md:block ml-auto">
            <ThemeToggle />
          </div>
        </motion.div>

        {/* Header Section */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6">
            <span className="bg-gradient-to-r from-[#5A5DF0] to-[#F48AFF] text-transparent bg-clip-text">
              Arman Noyada
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-text-secondary dark:text-gray-400 font-body mb-8 max-w-2xl mx-auto px-4">
            Senior Frontend Engineer & UI/UX Product Designer
          </p>
          
          {/* Social Icons - Mobile Only */}
          <div className="md:hidden mb-6">
            <SocialIcons />
          </div>
        </motion.div>

        {/* Chart Type Filter */}
        <motion.div variants={itemVariants} className="mb-8 md:mb-12">
          <div className="p-4 sm:p-6 rounded-xl shadow-glass backdrop-blur-md border bg-white/20 dark:bg-gray-800/30 border-white/40 dark:border-gray-700/30 max-w-4xl mx-auto">
            <ChartTypeFilter />
          </div>
        </motion.div>

        {/* Charts Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8"
        >
          <motion.div variants={itemVariants}>
            <SkillsChart />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ProjectsChart />
          </motion.div>

          <motion.div variants={itemVariants}>
            <EducationChart />
          </motion.div>

          <motion.div variants={itemVariants}>
            <ExperienceChart />
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div variants={itemVariants} className="text-center mt-12">
          <p className="text-text-secondary dark:text-gray-400 font-body text-sm">
            Click on any data point to view detailed information
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
