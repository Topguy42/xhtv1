import { useEffect, useState } from 'react';
import loaderStore from '/src/utils/hooks/loader/useLoaderStore';
import useTabNavigation from '/src/utils/hooks/loader/useTabNavigation';
import { pages } from './pages';
import { Globe, X, Plus, Loader, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import { useOptions } from '/src/utils/optionsContext';
import clsx from 'clsx';

const CONDENSED_KEY = 'hxt-tabs-condensed';

const pageIcon = (route) => Object.values(pages).find((page) => page.route === route)?.icon;

const TabBar = () => {
  const { tabs, addTab, removeTab, setActive, setLastActive } = loaderStore();
  const { focusTab } = useTabNavigation();
  const { options } = useOptions();
  const [condensed, setCondensed] = useState(() => localStorage.getItem(CONDENSED_KEY) === '1');

  useEffect(() => {
    localStorage.setItem(CONDENSED_KEY, condensed ? '1' : '0');
  }, [condensed]);

  const newTab = () => {
    if (tabs.length < 20) {
      const uuid = crypto.randomUUID();
      addTab({ title: 'New Tab', id: uuid, url: 'tabs://new' });
      setActive(uuid);
    }
  };

  const hoverBg = options.type != 'light' ? 'hover:bg-white/15' : 'hover:bg-[#a7a7a7]';

  return (
    <div className="flex flex-col flex-1 min-h-0 px-2.5 pb-2.5">
      <div className="flex items-center justify-between px-1 h-8 text-xs opacity-60">
        <span>Tabs</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={condensed ? 'Expand tabs' : 'Condense tabs'}
            title={condensed ? 'Expand tabs' : 'Condense tabs'}
            className={clsx('w-6 h-6 flex items-center justify-center rounded-md duration-150 cursor-pointer active:scale-90', hoverBg)}
            onClick={() => setCondensed((c) => !c)}
          >
            {condensed ? <ChevronsUpDown size={15} /> : <ChevronsDownUp size={15} />}
          </button>
          <button
            disabled={tabs.length >= 20}
            className={clsx(
              'group w-6 h-6 flex items-center justify-center rounded-md duration-150',
              hoverBg,
              tabs.length >= 20 ? 'cursor-not-allowed opacity-50 hover:bg-transparent' : 'active:scale-90',
            )}
            onClick={newTab}
          >
            <Plus size={15} className="duration-150 group-hover:rotate-90" />
          </button>
        </div>
      </div>
      <div
        className={clsx(
          'overflow-y-auto min-h-0',
          condensed ? 'flex flex-wrap content-start gap-1' : 'flex flex-col gap-1',
        )}
      >
        {tabs.map(({ title, id, active, isLoading, url, route }) => {
          const showGlobe = url === 'tabs://new' || !isLoading;
          const PageIcon = route && pageIcon(route);
          const label = url === 'tabs://new' ? 'New tab' : title;
          return (
            <div
              key={id}
              onClick={() => focusTab(id)}
              title={condensed ? label : undefined}
              className={clsx(
                'group flex items-center border cursor-pointer duration-150',
                condensed ? 'justify-center w-8 h-8 rounded-md' : 'gap-2 px-2.5 h-9 rounded-lg',
                !active && 'hover:bg-white/5',
                active && 'shadow-[inset_2px_0_0_0_rgba(255,255,255,0.85)]',
                'active:scale-[0.985]',
              )}
              style={{
                backgroundColor: active ? options.tabColor || '#ffffff14' : '',
                borderColor: active ? options.tabOutline || '#ffffff1f' : 'transparent',
              }}
            >
              {PageIcon ? (
                <PageIcon size={14} className="shrink-0 opacity-70" />
              ) : showGlobe ? (
                <Globe size={14} className="shrink-0 opacity-70" />
              ) : (
                <Loader size={14} className="shrink-0 animate-spin" />
              )}
              {!condensed && (
                <>
                  <span className="truncate text-[0.8rem] min-w-0 flex-1">{label}</span>
                  <X
                    size={13}
                    className="shrink-0 duration-150 cursor-pointer opacity-0 group-hover:opacity-70 hover:!opacity-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (tabs.length > 1) {
                        active && setLastActive(id);
                      } else {
                        newTab();
                      }
                      removeTab(id);
                    }}
                  />
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TabBar;
