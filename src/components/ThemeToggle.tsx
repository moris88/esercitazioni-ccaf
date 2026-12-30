import type { Tema } from '../useTheme';

type Props = {
  tema: Tema;
  onChange: (tema: Tema) => void;
};

/** Pulsante per passare dal tema chiaro a quello scuro */
export function ThemeToggle({ tema, onChange }: Props) {
  const scuro = tema === 'scuro';
  return (
    <button
      type="button"
      aria-label={scuro ? 'Attiva il tema chiaro' : 'Attiva il tema scuro'}
      title={scuro ? 'Tema chiaro' : 'Tema scuro'}
      onClick={() => onChange(scuro ? 'chiaro' : 'scuro')}
      className="fixed top-3 right-3 z-30 rounded-lg border border-line bg-paper px-3 py-1.5 text-sm font-bold hover:bg-blush"
    >
      {scuro ? '☀ Chiaro' : '☾ Scuro'}
    </button>
  );
}
