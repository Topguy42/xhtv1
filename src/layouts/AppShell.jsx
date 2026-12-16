import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import Omnibox from '/src/components/loader/Omnibox';
import Tabs from '/src/components/loader/Tabs';
import SideNav from '/src/components/loader/SideNav';
import Menu from '/src/components/loader/Menu';
import Fallback from '../fallback';
import loaderStore from '/src/utils/hooks/loader/useLoaderStore';
import { useOptions } from '/src/utils/optionsContext';

export default function AppShell() {
  const { options } = useOptions();
  const navigate = useNavigate();
  const tabs = loaderStore((state) => state.tabs);
  const viewerCount = loaderStore((state) => state.viewerCount);
  const showUI = loaderStore((state) => state.showUI);
  const addressRef = useRef(null);
  const prevTabs = useRef(tabs);
  const sideColor = options.barColor || '#080808';

  const closeMenu = () => loaderStore.getState().showMenu && loaderStore.getState().toggleMenu();

  useEffect(() => {
    if (prevTabs.current === tabs) return;
    prevTabs.current = tabs;
    //tab changes from the sidebar only show up in the viewer on /search
    if (viewerCount === 0) navigate('/search');
  }, [tabs]);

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
      <main className="flex-1 min-w-0 h-screen overflow-auto" onClick={closeMenu}>
        <Suspense fallback={<Fallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
