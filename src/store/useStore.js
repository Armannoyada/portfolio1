import { create } from 'zustand';

export const useStore = create((set) => {
  // Load initial theme from localStorage, default to dark mode
  const savedTheme = typeof window !== 'undefined' 
    ? localStorage.getItem('portfolio-theme')
    : null;
  
  // Default to dark mode if no saved preference
  const initialDarkMode = savedTheme === null ? true : savedTheme === 'dark';

  return {
    // Chart type state - applies globally to all charts
    selectedChartType: 'area', // 'area' | 'bar' | 'line' | 'pie' | 'radar'
    setChartType: (type) => set({ selectedChartType: type }),

    // Selected detail item for detail page
    selectedDetailItem: null,
    setSelectedDetailItem: (item) => set({ selectedDetailItem: item }),

    // Active category for detail view
    activeCategory: null,
    setActiveCategory: (category) => set({ activeCategory: category }),

    // Theme state - dark mode by default
    isDarkMode: initialDarkMode,
    toggleTheme: () => set((state) => {
      const newTheme = !state.isDarkMode;
      if (typeof window !== 'undefined') {
        localStorage.setItem('portfolio-theme', newTheme ? 'dark' : 'light');
      }
      return { isDarkMode: newTheme };
    }),
    setTheme: (isDark) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
      }
      set({ isDarkMode: isDark });
    },
  };
});
