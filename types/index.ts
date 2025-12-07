export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  predictorScore: number;
}

export interface Prediction {
  id: string;
  user: User;
  text: string;
  category: PredictionCategory;
  createdAt: Date;
  scheduledAt: Date;
  isRevealed: boolean;
  isLocked: boolean;
  visibility: 'public' | 'friends' | 'private';
  likes: number;
  confirms: number;
  denies: number;
  comments: number;
  isLiked?: boolean;
  isConfirmed?: boolean;
  isDenied?: boolean;
}

export type PredictionCategory = 
  | 'sports'
  | 'markets'
  | 'pop-culture'
  | 'personal'
  | 'world-events'
  | 'misc';

export interface CategoryFilter {
  id: PredictionCategory | 'all';
  label: string;
}

export const CATEGORIES: CategoryFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'sports', label: 'Sports' },
  { id: 'markets', label: 'Markets' },
  { id: 'pop-culture', label: 'Pop Culture' },
  { id: 'personal', label: 'Personal' },
  { id: 'world-events', label: 'World Events' },
  { id: 'misc', label: 'Misc' },
];
