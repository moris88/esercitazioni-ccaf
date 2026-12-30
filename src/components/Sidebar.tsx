import type { Exercise } from '../types';
import { PresentationList } from './PresentationList';

interface SidebarProps {
  exercises: Exercise[];
  /** Esercitazione in primo piano */
  currentId: string;
  /** Chiamata quando si sceglie una voce, per chiudere il pannello su schermi piccoli */
  onNavigate?: () => void;
}

export function Sidebar({ exercises, currentId, onNavigate }: SidebarProps) {
  const areas = [...new Set(exercises.map(({ area }) => area))];

  return (
    <nav
      aria-label="Esercitazioni"
      className="fixed inset-y-0 left-0 z-30 w-72 max-w-[85vw] shrink-0 overflow-x-hidden overflow-y-auto bg-sand p-3 shadow-xl lg:static lg:z-auto lg:max-w-none lg:shadow-none"
    >
      <p className="px-3 py-2 font-serif text-xl font-bold">CCA-F</p>
      <a
        href={`${import.meta.env.BASE_URL}materiali-corso.zip`}
        download
        className="mb-3 block rounded-xl border border-accent px-3 py-2 text-center text-sm font-bold text-accent hover:bg-paper"
      >
        Scarica materiali (.zip)
      </a>
      <PresentationList />
      {areas.map((area) => (
        <section key={area} className="mb-3">
          <h2 className="px-3 py-1 text-xs font-bold text-muted uppercase">{area}</h2>
          {exercises
            .filter((exercise) => exercise.area === area)
            .map(({ id, code, title }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={onNavigate}
                aria-current={id === currentId ? 'page' : undefined}
                className={`block rounded-lg px-3 py-2 ${id === currentId ? 'bg-accent text-white' : 'hover:bg-paper'}`}
              >
                <span className="block text-xs font-bold">{code}</span>
                <span className="block text-sm">{title}</span>
              </a>
            ))}
        </section>
      ))}
    </nav>
  );
}
