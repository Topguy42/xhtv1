import { memo } from 'react';
import { Route, Routes } from 'react-router-dom';
import AppShell from './layouts/AppShell';

const Routing = memo(({ pages }) => {
  return (
    <Routes>
      <Route element={<AppShell />}>
        {pages.map((page, index) => (
          <Route key={`${page.path}-${index}`} path={page.path} element={page.element} />
        ))}
      </Route>
    </Routes>
  );
});

Routing.displayName = 'Routing';
export default Routing;
