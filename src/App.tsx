import { useState } from 'react';
import { ExerciseView } from './components/ExerciseView';
import { Sidebar } from './components/Sidebar';
import { ThemeToggle } from './components/ThemeToggle';
import { exercises } from './exercises';
import { useHash } from './useHash';
import { useTheme } from './useTheme';

/** Sotto il breakpoint lg (1024px) l'elenco è un pannello sovrapposto, non una colonna fissa */
const DESKTOP_QUERY = '(min-width: 64rem)';

const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

export function App() {
  const hash = useHash();
  const [tema, setTema] = useTheme();
  const [menuOpen, setMenuOpen] = useState(isDesktop);
  // Su schermi piccoli, scelta una voce dell'elenco il pannello si chiude
  const closeOnNarrow = () => {
    if (!isDesktop()) setMenuOpen(false);
  };
  // Senza frammento nell'URL si apre la prima esercitazione
  const exercise = exercises.find(({ id }) => id === hash) ?? exercises[0];

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:flex-row">
      <ThemeToggle tema={tema} onChange={setTema} />
      <header className="flex items-center gap-3 border-b border-line bg-sand px-4 py-3 lg:hidden">
        <button
          type="button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-lg border border-line bg-paper px-3 py-1.5 font-bold hover:bg-blush"
        >
          ☰ Elenco
        </button>
        <span className="font-serif text-lg font-bold">CCA-F</span>
      </header>
      {menuOpen && (
        <button
          type="button"
          aria-label="Chiudi l'elenco"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-20 bg-ink/40 lg:hidden"
        />
      )}
      {menuOpen && <Sidebar exercises={exercises} currentId={exercise.id} onNavigate={closeOnNarrow} />}
      <button
        type="button"
        aria-label={menuOpen ? "Nascondi l'elenco" : "Mostra l'elenco"}
        onClick={() => setMenuOpen((open) => !open)}
        className="hidden w-6 shrink-0 border-r border-line bg-sand text-muted hover:text-accent lg:block"
      >
        {menuOpen ? '‹' : '›'}
      </button>
      <ExerciseView key={exercise.id} exercise={exercise} />
    </div>
  );
}
