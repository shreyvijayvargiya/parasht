export type BattleCategory = 'mughals' | 'turks' | 'britishers';

export interface KeyFigure {
  name: string;
  role: 'indian' | 'invader';
  description?: string;
}

export interface Battle {
  id: string;
  name: string;
  year: number;
  category: BattleCategory;
  location: string;
  lat: number;
  lon: number;
  indianForces: string;
  invadingForces: string;
  outcome: string;
  outcomeType: 'indian' | 'invader' | 'stalemate';
  description: string;
  historicalSignificance: string;
  keyFigures: KeyFigure[];
  aftermath: string;
  weaponsUsed: string[];
  monumentName?: string;
  readMoreUrl?: string;
}

export interface MapTheme {
  mode: 'dark' | 'light';
  tileUrl: string;
  attribution: string;
}

export type FilterState = {
  categories: {
    mughals: boolean;
    turks: boolean;
    britishers: boolean;
  };
  outcomes: {
    indian: boolean;
    invader: boolean;
    stalemate: boolean;
  };
  searchQuery: string;
  yearRange: [number, number];
};
