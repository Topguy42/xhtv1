import Tabs from '/src/components/loader/Tabs';
import Omnibox from '/src/components/loader/Omnibox';
import Viewer from '/src/components/loader/Viewer';
import Menu from '/src/components/loader/Menu';
import SideNav from '/src/components/loader/SideNav';
import loaderStore from '/src/utils/hooks/loader/useLoaderStore';
import { process } from '/src/utils/hooks/loader/utils';
import { useOptions } from '../utils/optionsContext';
import { useEffect, useRef } from 'react';
import clsx from 'clsx';

export default function Loader({ config = {} }) {
  const { url, ui = true, zoom, alerts = false } = config;
  const { options } = useOptions();
  const tabs = loaderStore((state) => state.tabs);
  const updateUrl = loaderStore((state) => state.updateUrl);
  const showUI = loaderStore((state) => state.showUI);
  const closeMenu = () => loaderStore.getState().showMenu && loaderStore.getState().toggleMenu();
  const sideColor = options.barColor || '#080808';
  const sidebarVisible = ui && showUI;
  const addressRef = useRef(null);

  useEffect(() => {
    if (url && tabs.length > 0) {
      //only 1 tab on initial load so tabs[0]
      const tab = tabs[0];
      const processedUrl = process(url, false, options.prType || 'auto', options.engine || null);
      if (processedUrl && tab.url !== processedUrl) {
        updateUrl(tab.id, processedUrl);
      }
    }
  }, [url, tabs, updateUrl, options.prType]);

  useEffect(() => {
    loaderStore.getState().clearStore({ showTb: options.showTb ?? true });
  }, []);

  return (
    <div className="flex w-full h-screen" style={{ backgroundColor: sideColor }}>
      {ui && (
        <aside
          className={clsx(
            'relative w-64 shrink-0 flex-col border-r border-white/8 max-md:w-52',
            sidebarVisible ? 'flex' : 'hidden',
          )}
          onClick={closeMenu}
        >
          <Omnibox inputRef={addressRef} />
          <Tabs />
          <SideNav onSearch={() => addressRef.current?.focus()} />
          <Menu />
        </aside>
      )}
      <div className={clsx('flex-1 min-w-0', sidebarVisible ? 'p-2' : '')} onClick={closeMenu}>
        <div
          className={clsx(
            'w-full h-full overflow-hidden',
            sidebarVisible && 'rounded-xl border border-white/10',
          )}
          style={{ backgroundColor: options.bgColor || '#000000' }}
        >
          <Viewer conf={{ zoom: zoom, alerts: alerts }} />
        </div>
      </div>
    </div>
  );
}
