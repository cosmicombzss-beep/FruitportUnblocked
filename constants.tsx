
import { Game, Category } from './types.ts';

export const CATEGORIES: Category[] = [
  { name: 'All', icon: '🎮' },
  { name: 'Action', icon: '🔥' },
  { name: 'Puzzle', icon: '🧩' },
  { name: 'Sports', icon: '⚽' },
  { name: 'Arcade', icon: '🕹️' },
  { name: 'Strategy', icon: '🧠' },
];

export const GAMES: Game[] = [
  {
    id: '2048',
    title: '2048',
    description: 'Join the numbers and get to the 2048 tile!',
    category: 'Puzzle',
    iframeUrl: 'https://play2048.co/',
    thumbnailUrl: 'https://picsum.photos/seed/2048/400/300',
    featured: true
  },
  {
    id: 'tetris-clone',
    title: 'Block Puzzle',
    description: 'Classic block stacking logic game.',
    category: 'Arcade',
    iframeUrl: 'https://www.mathsisfun.com/games/tetris.html',
    thumbnailUrl: 'https://picsum.photos/seed/tetris/400/300',
    featured: true
  },
  {
    id: 'pacman-clone',
    title: 'Retro Muncher',
    description: 'Navigate the maze and eat all the dots!',
    category: 'Arcade',
    iframeUrl: 'https://macek.github.io/google_pacman/',
    thumbnailUrl: 'https://picsum.photos/seed/pacman/400/300'
  },
  {
    id: 'sudoku',
    title: 'Zen Sudoku',
    description: 'Train your brain with daily sudoku puzzles.',
    category: 'Puzzle',
    iframeUrl: 'https://www.websudoku.com/',
    thumbnailUrl: 'https://picsum.photos/seed/sudoku/400/300'
  },
  {
    id: 'chess',
    title: 'Grandmaster Chess',
    description: 'The classic game of strategy and tactics.',
    category: 'Strategy',
    iframeUrl: 'https://webchess.org/',
    thumbnailUrl: 'https://picsum.photos/seed/chess/400/300',
    featured: true
  },
  {
    id: 'snake',
    title: 'Neon Snake',
    description: 'Grow your snake as long as possible.',
    category: 'Arcade',
    iframeUrl: 'https://snake.googlemaps.com/',
    thumbnailUrl: 'https://picsum.photos/seed/snake/400/300'
  },
  {
    id: 'flappy',
    title: 'Vector Bird',
    description: 'Fly through the pipes without crashing.',
    category: 'Action',
    iframeUrl: 'https://flappybird.io/',
    thumbnailUrl: 'https://picsum.photos/seed/bird/400/300'
  },
  {
    id: 'solitaire',
    title: 'Classic Solitaire',
    description: 'The timeless card game of patience.',
    category: 'Puzzle',
    iframeUrl: 'https://www.google.com/logos/fnbx/solitaire/standalone.html',
    thumbnailUrl: 'https://picsum.photos/seed/cards/400/300'
  },
  {
    id: 'dino',
    title: 'Chrome Dino',
    description: 'Run through the desert and dodge obstacles.',
    category: 'Action',
    iframeUrl: 'https://chromedino.com/',
    thumbnailUrl: 'https://picsum.photos/seed/dino/400/300'
  },
  {
    id: 'pool',
    title: 'Pool Pro',
    description: 'The ultimate billiards experience.',
    category: 'Sports',
    iframeUrl: 'https://games.playtouch.net/pool-billiard-championship/',
    thumbnailUrl: 'https://picsum.photos/seed/pool/400/300'
  }
];
