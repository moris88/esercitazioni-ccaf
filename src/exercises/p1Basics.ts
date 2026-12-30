import type { Exercise } from '../types';

export const p1Basics: Exercise = {
  id: 'p-1',
  code: 'P·1',
  area: 'Pre-corso · Prerequisiti tecnici',
  title: 'JSON, schema e regex con Claude',
  place: 'Claude (app o claude.ai)',
  minutes: 8,
  goal: 'Vedere tre basi: un JSON scritto male, uno schema che descrive la forma dei dati e la differenza tra un controllo fatto da una regola e uno fatto dal modello.',
  materials: ['Una chat nuova con Claude', 'Nessun file: il testo da copiare è in questa scheda'],
  task: [
    'Fai trovare a Claude gli errori in un JSON, senza farli correggere.',
    'Chiedi uno schema che descriva un ordine corretto.',
    'Chiedi una regola (regex) per riconoscere le date e verifica un caso che la regola accetta ma non dovrebbe.',
  ],
  solution: [
    {
      text: 'Incolla il JSON con tre errori e chiedi di trovarli. Claude deve indicarli senza correggerli: l’obiettivo è riconoscere gli errori tipici, come le chiavi senza virgolette, la virgola finale e il booleano scritto con la maiuscola.',
      prompt:
        'Trova gli errori in questo JSON, senza correggerlo:\n{\n  nome: "Mario Rossi",\n  "eta": 42,\n  "ordini": ["A-101", "A-102",],\n  "premium": True\n}',
    },
    {
      text: 'Chiedi lo schema. Uno schema è l’elenco delle regole che un dato deve rispettare: quali campi ci sono, di che tipo sono e quali sono obbligatori.',
      prompt:
        'Scrivi un JSON Schema per un ordine con: id (stringa, obbligatorio), totale (numero, obbligatorio), stato (solo: nuovo, spedito, consegnato) e note (facoltativo, può essere null).',
    },
    {
      text: 'Chiedi la regex per le date e poi il suo limite. Una regex controlla come è scritto un dato, non se il dato esiste davvero.',
      prompt:
        'Dammi una regex per riconoscere date nel formato GG/MM/AAAA. Poi dimmi se la regex accetta 31/02/2026 e perché questo conta.',
    },
  ],
  check: [
    'Sai indicare almeno tre errori tipici di un JSON.',
    'Sai spiegare che lo schema controlla la forma, non la correttezza: un totale di -5 passa lo schema.',
    'Sai dire che la regex accetta 31/02/2026, perché non conosce il calendario.',
  ],
  exam: 'Schema ≠ correttezza; controlli deterministici (regex, codice) contro controlli fatti dal modello.',
};
