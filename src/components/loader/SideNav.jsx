import { Search } from 'lucide-react';
import useTabNavigation from '/src/utils/hooks/loader/useTabNavigation';
import { preload } from '/src/utils/preload';
import { pages } from './pages';

const SideNav = ({ onSearch }) => {
  const { openPage } = useTabNavigation();

  const items = [
    { name: 'Search', icon: Search, action: onSearch },
    ...Object.values(pages).map((page) => ({ name: page.title, icon: page.icon, page })),
  ];

  return (
    <div className="flex flex-col gap-1 px-2.5 pb-2.5 pt-2 border-t border-white/8">
      {items.map(({ name, icon: Icon, page, action }) => (
        <button
          key={name}
          type="button"
          onClick={action ?? (() => openPage(page))}
          onMouseEnter={() => page && preload(page.route)}
          className="group flex items-center gap-2.5 px-2.5 h-9 rounded-lg text-left text-[0.8rem] hover:bg-white/5 active:scale-[0.98] duration-150"
        >
          <Icon size={14} className="shrink-0 opacity-70 group-hover:opacity-100 duration-150" />
          <span className="truncate">{name}</span>
        </button>
      ))}
    </div>
  );
};

export default SideNav;
