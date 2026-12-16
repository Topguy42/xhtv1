import Viewer from '/src/components/loader/Viewer';
import loaderStore from '/src/utils/hooks/loader/useLoaderStore';
import { process } from '/src/utils/hooks/loader/utils';
import { useOptions } from '../utils/optionsContext';
import { useEffect } from 'react';
import clsx from 'clsx';

export default function Loader({ config = {} }) {
  const { url, ui = true, zoom, alerts = false } = config;
  const { options } = useOptions();
  const tabs = loaderStore((state) => state.tabs);
  const updateUrl = loaderStore((state) => state.updateUrl);
  const showUI = loaderStore((state) => state.showUI);
  const framed = ui && showUI;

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
    if (!url) return;
    loaderStore.getState().clearStore({ showTb: options.showTb ?? true });
  }, []);

  return (
    <div className={clsx('w-full h-full', framed && 'p-2')}>
      <div
        className={clsx('w-full h-full overflow-hidden', framed && 'rounded-xl border border-white/10')}
        style={{ backgroundColor: options.bgColor || '#000000' }}
      >
        <Viewer conf={{ zoom: zoom, alerts: alerts }} />
      </div>
    </div>
  );
}
