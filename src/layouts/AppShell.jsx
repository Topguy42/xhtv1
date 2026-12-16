import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import Omnibox from '/src/components/loader/Omnibox';
import Tabs from '/src/components/loader/Tabs';
import SideNav from '/src/components/loader/SideNav';
import Menu from '/src/components/loader/Menu';
import Viewer from '/src/components/loader/Viewer';
import NewTabBackground from '/src/components/loader/NewTabBackground';
import Fallback from '../fallback';
import loaderStore from '/src/utils/hooks/loader/useLoaderStore';
import { useOptions } from '/src/utils/optionsContext';

export default function AppShell() {
  const { options } = useOptions();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const activeTab = loaderStore((state) => state.tabs.find((tab) => tab.active));
  const showUI = loaderStore((state) => state.showUI);
  const addressRef = useRef(null);
  const syncedKey = useRef(`${activeTab?.id}|${activeTab?.route}`);
  const sideColor = options.barColor || '#080808';
  const isWeb = pathname === '/search';

  const closeMenu = () => loaderStore.getState().showMenu && loaderStore.getState().toggleMenu();

  useEffect(() => {
    const key = `${activeTab?.id}|${activeTab?.route}`;
    if (key === syncedKey.current) return;
    syncedKey.current = key;
    const target = activeTab?.route ?? '/search';
    if (pathname !== target) navigate(target);
  }, [activeTab?.id, activeTab?.route]);

  return (
    <div className="flex w-full h-screen">
      <aside
        className={clsx(
          'relative w-64 shrink-0 flex-col border-r border-white/8 max-md:w-52',
          showUI ? 'flex' : 'hidden',
        )}
        style={{ backgroundColor: sideColor }}
        onClick={closeMenu}
      >
        <Omnibox inputRef={addressRef} />
        <Tabs />
        <SideNav onSearch={() => addressRef.current?.focus()} />
        <Menu />
      </aside>
      <main className="relative flex-1 min-w-0 h-screen overflow-auto" onClick={closeMenu}>
        <div className={clsx('absolute inset-0', showUI && 'p-2', !isWeb && 'hidden')}>
          <div
            className={clsx('w-full h-full overflow-hidden', showUI && 'rounded-xl border border-white/10')}
            style={{ backgroundColor: options.bgColor || '#000000' }}
          >
            <Viewer conf={{ alerts: false }} />
          </div>
        </div>
        {pathname !== '/' && pathname !== '/search' && (
          <div className="absolute inset-0 -z-10">
            <NewTabBackground isLight={options.type === 'light'} intensity={0.45} />
          </div>
        )}
        <Suspense fallback={<Fallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
