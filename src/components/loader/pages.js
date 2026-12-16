import { LayoutGrid, Gamepad2, Cog } from 'lucide-react';

export const pages = {
  apps: { title: 'Apps', url: 'hxt://apps', route: '/materials', icon: LayoutGrid },
  games: { title: 'Games', url: 'hxt://games', route: '/docs', icon: Gamepad2 },
  settings: { title: 'Settings', url: 'hxt://settings', route: '/settings', icon: Cog },
};
