import type { Exercise } from '../types';

export const p5Development: Exercise = {
  id: 'p-5',
  code: 'P·5',
  area: 'Pre-corso · Sviluppo software',
  title: 'Git, CI/CD, funzioni e regole garantite',
  place: 'Claude (app o claude.ai)',
  minutes: 10,
  goal: 'Seguire una modifica dal ramo di lavoro alla pipeline e distinguere ciò che il codice garantisce da ciò che il modello interpreta.',
  materials: ['Una chat nuova con Claude', 'Nessun file: il testo da copiare è in questa scheda'],
  task: [
    'Distingui i file condivisi con il team da quelli personali.',
    'Descrivi una funzione come uno strumento che Claude può usare, senza scrivere codice.',
    'Decidi, per ogni regola, se va garantita dal codice o lasciata al modello.',
  ],
  solution: [
    {
      text: 'In un progetto con Claude Code alcuni file si condividono con il team (si committano in Git), altri restano personali. Chiedi a Claude di classificarli e controlla la risposta.',
      prompt:
        'In un progetto con Claude Code, quali di questi file si condividono con il team e quali sono personali? CLAUDE.md, .claude/settings.json, .mcp.json, .claude/settings.local.json, la cartella ~/.claude',
    },
    {
      text: 'Uno strumento ha un nome, una descrizione che dice quando usarlo, i dati che riceve, il risultato e l’errore possibile. Chiedi a Claude di descrivere così la funzione.',
      prompt:
        'La funzione cerca_ordine riceve l’identificativo di un ordine, ne restituisce lo stato e dà errore se non esiste. Descrivila come uno strumento per Claude, senza scrivere codice: nome, descrizione, dati in ingresso, risultato, errore.',
    },
    {
      text: 'Una regola che deve sempre valere (un limite di spesa, un divieto di cancellare) va garantita dal codice. Una valutazione (capire se un cliente è scontento) è lasciata al modello.',
      prompt:
        'Per ogni caso dimmi se va garantito dal codice o lasciato al modello: il rimborso sopra 500 euro deve SEMPRE essere approvato; capire se il cliente è scontento; Claude non deve MAI cancellare file; riassumere un contratto.',
    },
  ],
  check: [
    'Sai distinguere i file condivisi dai file personali.',
    'Lo strumento descritto ha un errore previsto per il caso “ordine non trovato”.',
    'Sai dire perché il limite di 500 euro va garantito dal codice e non da una frase nel prompt.',
  ],
  exam: 'Regole garantite dal codice; valutazioni lasciate al modello; file condivisi e personali separati.',
};
