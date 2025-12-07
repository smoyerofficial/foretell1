import { Prediction, User } from '@/types';

const users: User[] = [
  {
    id: '1',
    username: 'cryptowizard',
    displayName: 'Crypto Wizard',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
    predictorScore: 847,
  },
  {
    id: '2',
    username: 'sportsguru',
    displayName: 'Sports Guru',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    predictorScore: 1203,
  },
  {
    id: '3',
    username: 'techprophet',
    displayName: 'Tech Prophet',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    predictorScore: 654,
  },
  {
    id: '4',
    username: 'popculture_queen',
    displayName: 'Pop Culture Queen',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    predictorScore: 982,
  },
  {
    id: '5',
    username: 'worldwatcher',
    displayName: 'World Watcher',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    predictorScore: 1567,
  },
];

export const mockPredictions: Prediction[] = [
  {
    id: '1',
    user: users[0],
    text: 'Bitcoin will hit $100k before the end of 2024. The institutional adoption is accelerating faster than anyone expected.',
    category: 'markets',
    createdAt: new Date('2024-01-15'),
    scheduledAt: new Date('2024-12-31'),
    isRevealed: true,
    isLocked: true,
    visibility: 'public',
    likes: 234,
    confirms: 89,
    denies: 45,
    comments: 67,
  },
  {
    id: '2',
    user: users[1],
    text: 'The Lakers will make it to the NBA Finals this season. LeBron still has one more championship run in him.',
    category: 'sports',
    createdAt: new Date('2024-02-01'),
    scheduledAt: new Date('2024-06-15'),
    isRevealed: true,
    isLocked: true,
    visibility: 'public',
    likes: 567,
    confirms: 234,
    denies: 123,
    comments: 189,
  },
  {
    id: '3',
    user: users[2],
    text: 'Apple will announce AR glasses at WWDC 2025. They\'ve been working on this for years and the tech is finally ready.',
    category: 'pop-culture',
    createdAt: new Date('2024-03-10'),
    scheduledAt: new Date('2025-06-10'),
    isRevealed: false,
    isLocked: true,
    visibility: 'public',
    likes: 123,
    confirms: 0,
    denies: 0,
    comments: 34,
  },
  {
    id: '4',
    user: users[3],
    text: 'Taylor Swift will announce a surprise album drop during her Eras Tour. She loves surprising her fans.',
    category: 'pop-culture',
    createdAt: new Date('2024-04-20'),
    scheduledAt: new Date('2024-08-15'),
    isRevealed: true,
    isLocked: true,
    visibility: 'public',
    likes: 892,
    confirms: 456,
    denies: 23,
    comments: 234,
  },
  {
    id: '5',
    user: users[4],
    text: 'There will be a major diplomatic breakthrough in the Middle East by Q3 2025. The pressure is mounting.',
    category: 'world-events',
    createdAt: new Date('2024-05-01'),
    scheduledAt: new Date('2025-09-30'),
    isRevealed: false,
    isLocked: true,
    visibility: 'public',
    likes: 78,
    confirms: 0,
    denies: 0,
    comments: 56,
  },
  {
    id: '6',
    user: users[0],
    text: 'Ethereum will flip Bitcoin in market cap within 2 years. The utility argument will finally win.',
    category: 'markets',
    createdAt: new Date('2024-06-15'),
    scheduledAt: new Date('2026-06-15'),
    isRevealed: false,
    isLocked: false,
    visibility: 'public',
    likes: 345,
    confirms: 0,
    denies: 0,
    comments: 123,
  },
  {
    id: '7',
    user: users[1],
    text: 'Manchester City will win the treble again next season. Pep\'s system is just too good.',
    category: 'sports',
    createdAt: new Date('2024-07-01'),
    scheduledAt: new Date('2025-05-31'),
    isRevealed: false,
    isLocked: true,
    visibility: 'public',
    likes: 234,
    confirms: 0,
    denies: 0,
    comments: 89,
  },
  {
    id: '8',
    user: users[2],
    text: 'AI will write a Billboard #1 song by 2026. The technology is advancing exponentially.',
    category: 'pop-culture',
    createdAt: new Date('2024-08-10'),
    scheduledAt: new Date('2026-12-31'),
    isRevealed: false,
    isLocked: true,
    visibility: 'public',
    likes: 567,
    confirms: 0,
    denies: 0,
    comments: 234,
  },
];

export const getTimeRemaining = (date: Date): string => {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  
  if (diff <= 0) return 'Now';
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (days > 30) {
    const months = Math.floor(days / 30);
    return `${months}mo`;
  }
  if (days > 0) return `${days}d`;
  if (hours > 0) return `${hours}h`;
  return `${minutes}m`;
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};
