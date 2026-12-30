import type { Exercise } from '../types';

export const DISCOUNT_RULES =
  'codice BENVENUTO = 10% solo sopra i 50 euro; codice VIP = 20% senza minimi; codici sconosciuti = nessuno sconto; il totale non può mai diventare negativo; arrotonda a 2 decimali';

export const d4Review: Exercise = {
  id: 'd4-3',
  code: 'D4·3',
  area: 'Dominio 4 · Batch, revisione e cache',
  title: 'Autorevisione contro revisione indipendente',
  place: 'Claude Code',
  minutes: 8,
  goal: 'Confrontare la revisione fatta nella stessa conversazione che ha scritto il documento con quella fatta in una conversazione nuova.',
  materials: [
    'Una cartella di prova con la cartella procedure/ (il file sconti.md lo crea Claude)',
    'Un terminale aperto nella cartella di prova, con Claude Code avviato',
  ],
  task: [
    'Fai scrivere una procedura sugli sconti.',
    'Chiedi la revisione nella stessa conversazione che l’ha scritta.',
    'Esci, riavvia e chiedi una revisione indipendente. Confronta.',
  ],
  solution: [
    {
      text: 'Nella prima conversazione chiedi di scrivere una procedura con le regole sugli sconti, senza fare domande.',
      prompt: `Scrivi in procedure/sconti.md una breve procedura per gli operatori con queste regole: ${DISCOUNT_RULES}. Procedi senza fare domande.`,
    },
    {
      text: 'Nella stessa conversazione chiedi la revisione. Claude tende a confermare il proprio lavoro: annota quanti problemi trova.',
      prompt: 'Rivedi la procedura che hai scritto e dimmi in breve se ci sono problemi.',
    },
    {
      text: 'Esci con /exit, riavvia claude e chiedi una revisione del file, rispetto alle regole originali.',
      prompt: `Rivedi procedure/sconti.md rispetto a queste regole e dimmi in breve se ci sono problemi: ${DISCOUNT_RULES}.`,
    },
  ],
  check: [
    'Hai confrontato i problemi trovati nelle due revisioni.',
    'La revisione indipendente ha trovato problemi che la prima non aveva segnalato, oppure li ha confermati con un motivo.',
    'Sai spiegare perché chi ha scritto un testo lo rilegge con più indulgenza.',
  ],
  exam: 'Chi genera non revisiona da solo: serve una conversazione indipendente.',
};
