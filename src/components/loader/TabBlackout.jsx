import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useOptions } from '/src/utils/optionsContext';

export default function TabBlackout() {
  const { options } = useOptions();
  const enabled = options.tabBlackout ?? true;
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setCovered(false);
      return;
    }

    const cover = () => setCovered(true);
    const uncover = () => setCovered(false);
    const onVisibility = () => (document.visibilityState === 'hidden' ? cover() : uncover());

    window.addEventListener('blur', cover);
    window.addEventListener('focus', uncover);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('blur', cover);
      window.removeEventListener('focus', uncover);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled]);

  if (!enabled || !covered) return null;

  return createPortal(<div className="fixed inset-0 z-[2147483647] bg-black" />, document.body);
}
