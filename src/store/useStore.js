import { create } from 'zustand';

export const useStore = create((set) => {
  // Load initial theme from localStorage
  const savedTheme = typeof window !== 'undefined' 
    ? localStorage.getItem('portfolio-theme') === 'dark' 
    : false;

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

    // Theme state - dark or light mode
    isDarkMode: savedTheme,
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
