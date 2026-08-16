export type AdventureCategory = 'creative' | 'mindful' | 'learning' | 'physical';

export type EnergyLevel = 'low' | 'medium' | 'high';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Adventure {
  id: number;
  title: string;
  description: string;
  category: AdventureCategory;
  duration: number;
  energy: EnergyLevel;
  difficulty: Difficulty;
}
