import { Suspense, useEffect, useRef, useState } from 'react';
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

const CONDENSED_KEY = 'hxt-sidebar-condensed';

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
  const [condensed, setCondensed] = useState(() => localStorage.getItem(CONDENSED_KEY) === '1');

  useEffect(() => {
    localStorage.setItem(CONDENSED_KEY, condensed ? '1' : '0');
  }, [condensed]);

  const toggleCondensed = () => setCondensed((c) => !c);

  const focusAddress = () => {
    if (condensed) {
      setCondensed(false);
      setTimeout(() => addressRef.current?.focus());
    } else {
      addressRef.current?.focus();
    }
  };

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
          'relative shrink-0 flex-col border-r border-white/8 transition-[width] duration-200',
          condensed ? 'w-14' : 'w-64 max-md:w-52',
          showUI ? 'flex' : 'hidden',
        )}
        style={{ backgroundColor: sideColor }}
        onClick={closeMenu}
      >
        <Omnibox inputRef={addressRef} condensed={condensed} onToggleCondensed={toggleCondensed} />
        <Tabs condensed={condensed} />
        <SideNav onSearch={focusAddress} condensed={condensed} />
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
