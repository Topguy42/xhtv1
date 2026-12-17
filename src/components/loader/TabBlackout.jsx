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

    const uncover = () => setCovered(false);

    const onBlur = () => {
      setTimeout(() => {
        if (document.visibilityState === 'hidden' || document.activeElement?.tagName === 'IFRAME') {
          setCovered(true);
        }
      });
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') setCovered(true);
      else uncover();
    };

    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', uncover);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', uncover);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled]);

  if (!enabled || !covered) return null;

  return createPortal(
    <div className="fixed inset-0 z-[2147483647] bg-black" />,
    document.body,
  );
}
