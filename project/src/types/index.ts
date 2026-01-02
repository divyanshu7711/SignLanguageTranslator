export interface Prediction {
  label: string;
  confidence: number;
}

export interface RecentTranslation {
  id: string;
  word: string;
  confidence: number;
  timestamp: number;
  imageUrl?: string;
}

export type ThemeType = 'light' | 'dark';