import { useEffect, useState } from 'react';
import { useOptions } from '/src/utils/optionsContext';

export default function TabBlackout() {
  const { options } = useOptions();
  const enabled = options.tabBlackout ?? true;
  const [hidden, setHidden] = useState(() => document.visibilityState === 'hidden');

  useEffect(() => {
    if (!enabled) return;
    const sync = () => setHidden(document.visibilityState === 'hidden');
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, [enabled]);

  if (!enabled || !hidden) return null;

  return <div className="fixed inset-0 z-[2147483647] bg-black" />;
}
