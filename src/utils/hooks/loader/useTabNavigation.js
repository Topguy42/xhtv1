import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import loaderStore from './useLoaderStore';

export default function useTabNavigation() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const go = useCallback(
    (target) => {
      if (pathname !== target) navigate(target);
    },
    [navigate, pathname],
  );

  const focusTab = useCallback(
    (id) => {
      const tab = loaderStore.getState().tabs.find((t) => t.id === id);
      if (!tab) return;
      loaderStore.getState().setActive(id);
      go(tab.route ?? '/search');
    },
    [go],
  );

  const openPage = useCallback(
    (page) => {
      loaderStore.getState().openPageTab(page);
      go(page.route);
    },
    [go],
  );

  return { focusTab, openPage };
}
