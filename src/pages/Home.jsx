import Search from '../components/SearchContainer';
import Footer from '../components/Footer';
import QuickLinks from '../components/QuickLinks';
import Logo from '../components/Logo';
import NewTabBackground from '../components/loader/NewTabBackground';
import { preload } from '/src/utils/preload';
import useTabNavigation from '/src/utils/hooks/loader/useTabNavigation';
import { pages } from '../components/loader/pages';
import { useOptions } from '../utils/optionsContext';
import { memo } from 'react';

const shortcuts = Object.values(pages);

const Home = memo(() => {
  const { openPage } = useTabNavigation();
  const { options } = useOptions();
  return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        <NewTabBackground isLight={options.type === 'light'} />
      <main className="relative min-h-screen w-full flex flex-col items-center justify-center gap-6 px-6 py-16">
        <div className="drop-shadow-[0_0_28px_rgba(255,255,255,0.28)]">
          <Logo size={96} options="mb-4" />
        </div>
        <div className="h-px w-56 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        <Search />
        <div className="grid grid-cols-3 gap-3 w-full max-w-[36rem]">
          {shortcuts.map((page) => {
            const Icon = page.icon;
            return (
              <button
                key={page.title}
                onClick={() => openPage(page)}
                onMouseEnter={() => preload(page.route)}
                className="group flex items-center justify-center gap-2 h-12 rounded-xl border border-white/10 bg-white/[0.03] text-sm hover:bg-white/10 hover:border-white/20 active:scale-[0.97] duration-150"
              >
                <Icon size={16} className="opacity-70 group-hover:opacity-100 group-hover:scale-110 duration-150" />
                {page.title}
              </button>
            );
          })}
        </div>
        <QuickLinks />
      </main>
      </div>
      <Footer />
    </>
  );
});

Home.displayName = 'Home';
export default Home;
