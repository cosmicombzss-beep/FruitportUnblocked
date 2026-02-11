
export interface Game {
  id: string;
  title: string;
  description: string;
  category: 'Action' | 'Puzzle' | 'Sports' | 'Arcade' | 'Strategy';
  iframeUrl: string;
  thumbnailUrl: string;
  featured?: boolean;
}

export interface Category {
  name: string;
  icon: string;
}
