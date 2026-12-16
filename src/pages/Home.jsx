import Search from '../components/SearchContainer';
import Footer from '../components/Footer';
import QuickLinks from '../components/QuickLinks';
import Logo from '../components/Logo';
import { LayoutGrid, Gamepad2, Cog } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { preload } from '/src/utils/preload';
import { memo } from 'react';

const shortcuts = [
  { name: 'Apps', icon: LayoutGrid, route: '/materials' },
  { name: 'Games', icon: Gamepad2, route: '/docs' },
  { name: 'Settings', icon: Cog, route: '/settings' },
];

const Home = memo(() => {
  const navigate = useNavigate();
  return (
    <>
      <main className="min-h-screen w-full flex flex-col items-center justify-center gap-6 px-6 py-16">
        <Logo size={96} options="mb-4" />
        <Search />
        <div className="grid grid-cols-3 gap-3 w-full max-w-[36rem]">
          {shortcuts.map(({ name, icon: Icon, route }) => (
            <button
              key={name}
              onClick={() => navigate(route)}
              onMouseEnter={() => preload(route)}
              className="flex items-center justify-center gap-2 h-12 rounded-xl border border-white/10 bg-white/[0.03] text-sm hover:bg-white/10 hover:border-white/20 duration-150"
            >
              <Icon size={16} className="opacity-70" />
              {name}
            </button>
          ))}
        </div>
        <QuickLinks />
      </main>
      <Footer />
    </>
  );
});

Home.displayName = 'Home';
export default Home;
