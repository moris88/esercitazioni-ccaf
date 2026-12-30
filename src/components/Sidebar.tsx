import type { Exercise, Theory } from '../types';
import { PresentationList } from './PresentationList';

interface SidebarProps {
  theory: Theory[];
  exercises: Exercise[];
  /** Pagina in primo piano (teoria o esercitazione) */
  currentId: string;
  /** Chiamata quando si sceglie una voce, per chiudere il pannello su schermi piccoli */
  onNavigate?: () => void;
}

const ITEM = 'block rounded-lg px-3 py-2';
const ACTIVE = 'bg-accent text-white';
const IDLE = 'hover:bg-paper';

export function Sidebar({ theory, exercises, currentId, onNavigate }: SidebarProps) {
  const areas = [...new Set(exercises.map(({ area }) => area))];

  return (
    <nav
      aria-label="Teoria ed esercitazioni"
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
      <section className="mb-3">
        <h2 className="px-3 py-1 text-xs font-bold text-muted uppercase">Teoria</h2>
        {theory.map(({ id, code, title }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={id === currentId ? 'page' : undefined}
            className={`${ITEM} ${id === currentId ? ACTIVE : IDLE}`}
          >
            <span className="block text-xs font-bold">{code}</span>
            <span className="block text-sm">{title}</span>
          </a>
        ))}
      </section>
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
                className={`${ITEM} ${id === currentId ? ACTIVE : IDLE}`}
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
