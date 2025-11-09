import { create } from 'zustand';

interface FilterState {
  selectedLeagues: string[];
  selectedSeason: string;
  minMinutes: number;
  showPercentiles: boolean;
  theme: 'light' | 'dark';
  setLeagues: (leagues: string[]) => void;
  setSeason: (season: string) => void;
  setMinMinutes: (minutes: number) => void;
  togglePercentiles: () => void;
  toggleTheme: () => void;
}

export const useStore = create<FilterState>((set) => ({
  selectedLeagues: [],
  selectedSeason: '2024/25',
  minMinutes: 900,
  showPercentiles: true,
  theme: (localStorage.getItem('theme') as 'light' | 'dark') || 'light',
  setLeagues: (leagues) => set({ selectedLeagues: leagues }),
  setSeason: (season) => set({ selectedSeason: season }),
  setMinMinutes: (minutes) => set({ minMinutes: minutes }),
  togglePercentiles: () => set((state) => ({ showPercentiles: !state.showPercentiles })),
  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return { theme: newTheme };
    }),
}));
