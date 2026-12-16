import Search from '../components/SearchContainer';
import Footer from '../components/Footer';
import QuickLinks from '../components/QuickLinks';
import Logo from '../components/Logo';
import NewTabBackground from '../components/loader/NewTabBackground';
import { useOptions } from '../utils/optionsContext';
import { memo } from 'react';

const Home = memo(() => {
  const { options } = useOptions();
  return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        <NewTabBackground isLight={options.type === 'light'} />
        <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 gap-6">
          <div className="drop-shadow-[0_0_28px_rgba(255,255,255,0.28)]">
            <Logo size={80} options="mb-2" />
          </div>
          <div className="h-px w-56 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          <Search />
          <QuickLinks />
        </main>
      </div>
      <Footer />
    </>
  );
});

Home.displayName = 'Home';
export default Home;
