import { useNavigate } from 'react-router-dom';
import NavItem from '../components/NavItem';
import { LayoutGrid, Gamepad2, Cog } from 'lucide-react';
import { useOptions } from '/src/utils/optionsContext';
import nav from '../styles/nav.module.css';
import theme from '../styles/theming.module.css';
import clsx from 'clsx';
import Logo from '../components/Logo';
import { memo, useMemo, useCallback } from 'react';

const itemSize = 16;

const navItems = [
  { name: 'Apps', id: 'btn-a', type: LayoutGrid, route: '/materials' },
  { name: 'Games', id: 'btn-g', type: Gamepad2, route: '/docs' },
  { name: 'Settings', id: 'btn-s', type: Cog, route: '/settings' },
];

const Nav = memo(({ showLinks = true }) => {
  const navigate = useNavigate();
  const { options } = useOptions();

  const scale = Number(options.navScale || 1);
  const dimensions = useMemo(
    () => ({
      navHeight: Math.round(60 * scale),
    }),
    [scale],
  );

  const handleLogoClick = useCallback(() => navigate('/'), [navigate]);

  const items = useMemo(
    () =>
      navItems.map((item) => ({
        ...item,
        size: itemSize,
        onClick: () => navigate(item.route),
      })),
    [navigate],
  );

  return (
    <div
      className={clsx(
        nav.nav,
        theme['nav-backgroundColor'],
        theme[`theme-${options.theme || 'hxt'}`],
        'w-full flex items-center px-6 gap-5 z-50 backdrop-blur-md',
      )}
      style={{ height: `${dimensions.navHeight}px` }}
    >
      <Logo size={Math.round(30 * scale)} action={handleLogoClick} />
      {showLinks && (
        <div className="flex items-center gap-1 ml-auto">
          <NavItem items={items} />
        </div>
      )}
    </div>
  );
});

Nav.displayName = 'Nav';
export default Nav;
