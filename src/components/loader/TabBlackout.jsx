import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useOptions } from '/src/utils/optionsContext';

const NAV = ['Get Started', 'Courses', 'Pricing', 'Language'];
const STATS = [
  ['2M+', 'Learners'],
  ['40K+', 'Classrooms'],
  ['250K+', 'Teachers'],
];

function DecoyPage() {
  return (
    <div className="fixed inset-0 z-[2147483647] overflow-y-auto bg-white font-sans text-slate-800">
      <header className="flex h-12 items-center justify-between bg-[#1c1f24] px-6 text-[0.7rem] text-white">
        <span className="text-base font-semibold">KeyPath</span>
        <nav className="flex items-center gap-6">
          {NAV.map((item) => (
            <span key={item}>{item}</span>
          ))}
          <span className="rounded-full bg-white px-4 py-1 text-slate-900">Log in</span>
        </nav>
      </header>

      <section className="mx-auto mt-14 grid max-w-4xl grid-cols-2 items-center gap-10 px-8">
        <div className="rounded-md border border-slate-300 bg-white p-4 shadow-sm">
          <div className="mb-3 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
          </div>
          <div className="rounded bg-lime-200 p-3 text-sm leading-relaxed">
            Practice each lesson until you finish with a perfect score.
          </div>
          <div className="mt-3 border-b border-slate-300 pb-1 font-mono text-sm text-slate-500">
            Steady hands build steady speed over time.
          </div>
          <div className="mt-4 h-36 rounded bg-slate-100" />
        </div>
        <div>
          <p className="text-[0.6rem] uppercase tracking-widest text-slate-400">About the program</p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight">
            A simple, proven way to learn to type.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Short daily lessons build accuracy and speed. The program is free for individuals and
            schools, with an optional paid tier for extra classroom tools.
          </p>
          <span className="mt-6 inline-block rounded bg-blue-600 px-5 py-2 text-sm text-white">
            Start for free
          </span>
        </div>
      </section>

      <section className="mt-16 bg-[#1f5a99] py-8 text-white">
        <div className="mx-auto grid max-w-4xl grid-cols-3 gap-6 px-8 text-center">
          {STATS.map(([value, label]) => (
            <div key={label}>
              <div className="text-2xl font-semibold">{value}</div>
              <div className="text-xs opacity-80">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-10 px-8 pb-16">
        <div>
          <h3 className="text-lg font-semibold">How it works</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Each lesson introduces a few keys, then gives you short drills to repeat until you hit
            the target accuracy.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Do I need an account?</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            No account is required to start. You can create an optional profile later to keep your
            progress across devices.
          </p>
        </div>
      </section>
    </div>
  );
}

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

  return createPortal(<DecoyPage />, document.body);
}
