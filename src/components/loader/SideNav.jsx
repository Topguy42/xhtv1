import { Search, LayoutGrid, Gamepad2, Cog } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { preload } from '/src/utils/preload';

const SideNav = ({ onSearch }) => {
  const navigate = useNavigate();

  const items = [
    { name: 'Search', icon: Search, action: onSearch },
    { name: 'Apps', icon: LayoutGrid, route: '/materials' },
    { name: 'Games', icon: Gamepad2, route: '/docs' },
    { name: 'Settings', icon: Cog, route: '/settings' },
  ];

  return (
    <div className="flex flex-col gap-1 px-2.5 pb-2.5 pt-2 border-t border-white/8">
      {items.map(({ name, icon: Icon, route, action }) => (
        <button
          key={name}
          type="button"
          onClick={action ?? (() => navigate(route))}
          onMouseEnter={() => route && preload(route)}
          className="flex items-center gap-2.5 px-2.5 h-9 rounded-lg text-left text-[0.8rem] hover:bg-white/5 duration-150"
        >
          <Icon size={14} className="shrink-0 opacity-70" />
          <span className="truncate">{name}</span>
        </button>
      ))}
    </div>
  );
};

export default SideNav;
