import type { Exercise } from '../types';

export const d4Criteria: Exercise = {
  id: 'd4-1',
  code: 'D4·1',
  area: 'Dominio 4 · Criteri espliciti e few-shot',
  title: 'Dal prompt vago ai criteri con esempi',
  place: 'Claude (app o claude.ai)',
  minutes: 10,
  goal: 'Confrontare una classificazione fatta con istruzioni vaghe e una fatta con criteri espliciti ed esempi.',
  materials: [
    'Due chat nuove con Claude',
    'Dalla cartella del kit: il file email_supporto.txt con alcune email di clienti (file di esempio da fornire)',
  ],
  task: [
    'Chiedi una classificazione delle email con un’istruzione vaga, allegando il file.',
    'Ripeti in una chat nuova con categorie, criteri ed esempi, e confronta.',
  ],
  solution: [
    {
      text: 'Nella prima chat allega email_supporto.txt e chiedi di classificare le email “per urgenza, a tuo giudizio”. Nota quali criteri Claude sceglie da solo.',
      prompt: 'Classifica queste email di supporto per urgenza, usando il tuo miglior giudizio.',
    },
    {
      text: 'Nella seconda chat allega di nuovo il file e scrivi categorie, criteri di urgenza ed esempi. Confronta le due tabelle.',
      prompt: `Classifica ogni email in una sola categoria: RIMBORSO, SPEDIZIONE, ACCOUNT, TECNICO, ALTRO.
Urgenza ALTA solo se c'è un addebito errato o un account bloccato. NON è alta solo perché il tono è arrabbiato.
Se un'email chiede due cose, usa la categoria della richiesta economica e segnala l'altra in nota.

Esempi:
"Il pacco è arrivato rotto, voglio i soldi indietro" -> RIMBORSO, urgenza MEDIA (danno, ma nessun addebito errato)
"Ottimo servizio" -> ALTRO, urgenza BASSA (nessuna azione richiesta)

Rispondi con una tabella: numero, categoria, urgenza, motivo.`,
    },
  ],
  check: [
    'Nella prima tabella i criteri sono impliciti: non sai perché un’email è urgente.',
    'Nella seconda ogni riga ha una categoria, un’urgenza e un motivo che si può verificare.',
    'Un’email arrabbiata senza addebito errato non è classificata come ALTA.',
  ],
  exam: 'Criteri: che cosa rientra, che cosa è escluso, esempi con il ragionamento; di solito bastano 2-4 esempi mirati.',
};
