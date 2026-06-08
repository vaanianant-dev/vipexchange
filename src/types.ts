export interface SidebarCategory {
  title: string;
  items: SidebarItem[];
}

export interface SidebarItem {
  name: string;
  subItems?: (string | SidebarItem)[];
  isOpen?: boolean;
}

export interface MatchData {
  id: string;
  name: string;
  sport: string;
  date?: string;
  isLocked: boolean;
  icons: string[]; // e.g. 'tv', 'f', 'BM', 'e'
  odds: {
    home: { back?: string; lay?: string };
    draw: { back?: string; lay?: string };
    away: { back?: string; lay?: string };
  };
}

export interface CasinoGame {
  id: string;
  name: string;
  imageUrl: string;
}
