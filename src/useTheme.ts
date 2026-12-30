import { useEffect, useState } from 'react';

export type Tema = 'chiaro' | 'scuro';

const CHIAVE = 'cca-f-tema';

/** Tema salvato dall'utente, altrimenti quello preferito dal sistema operativo */
export function temaIniziale(): Tema {
  const salvato = localStorage.getItem(CHIAVE);
  if (salvato === 'chiaro' || salvato === 'scuro') return salvato;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'scuro' : 'chiaro';
}

/** Applica il tema alla pagina: le variabili CSS in styles.css fanno il resto */
export function applicaTema(tema: Tema): void {
  document.documentElement.dataset.theme = tema === 'scuro' ? 'dark' : 'light';
}

export function useTheme(): [Tema, (tema: Tema) => void] {
  const [tema, setTema] = useState<Tema>(temaIniziale);

  useEffect(() => {
    applicaTema(tema);
    localStorage.setItem(CHIAVE, tema);
  }, [tema]);

  return [tema, setTema];
}
