import type { Exercise } from '../types';

export const p0Claude: Exercise = {
  id: 'p-0',
  code: 'P·0',
  area: 'Pre-corso · Introduzione a Claude',
  title: 'Che cos’è Claude e come si usa dal terminale',
  place: 'Claude (app o claude.ai) e Claude Code',
  minutes: 8,
  goal: 'Capire quali strumenti esistono intorno a Claude e fare i primi passi con Claude Code nel terminale.',
  materials: [
    'Una chat nuova con Claude',
    'Un terminale aperto in una cartella di prova, con Claude Code installato',
    'Nella cartella di prova, un file LEGGIMI.md (anche con una sola riga)',
  ],
  task: [
    'Chiedi a Claude che cos’è e in quali modi lo puoi usare.',
    'Nel terminale, guarda i comandi e le opzioni disponibili.',
    'Fai una sola domanda senza aprire una sessione, e osserva che il terminale torna subito libero.',
    'Apri una sessione, guarda l’elenco dei comandi che iniziano con /, poi chiedi una piccola modifica e rispondi alla richiesta di permesso.',
    'Esci dalla sessione e riprendi l’ultima conversazione.',
  ],
  solution: [
    {
      text: 'Nella chat chiedi a Claude di presentarsi. Ti serve per capire che il modello è uno solo, ma si usa da più strumenti.',
      prompt: 'Che cos’è Claude e in quali modi posso usarlo? Rispondi con una tabella breve.',
    },
    {
      text: 'Nel terminale mostra le opzioni disponibili. Non serve capirle tutte: basta vedere che esistono.',
      prompt: 'claude --help',
    },
    {
      text: 'Chiedi una risposta singola. Con l’opzione -p Claude risponde una volta e poi il terminale torna libero.',
      prompt: 'claude -p "Quali file ci sono in questa cartella?"',
    },
    {
      text: 'Avvia una sessione: si resta in conversazione con Claude. Scrivi /help per vedere i comandi che iniziano con /.',
      prompt: 'claude',
    },
    {
      text: 'Chiedi una modifica piccola al file LEGGIMI.md. Quando Claude chiede il permesso, rispondi di sì.',
      prompt: 'Leggi @LEGGIMI.md e aggiungi in fondo una riga con la data di oggi.',
    },
    {
      text: 'Esci con /exit, poi riprendi l’ultima conversazione con l’opzione -c.',
      prompt: 'claude -c',
    },
  ],
  check: [
    'Sai distinguere la chat dal terminale: stesso modello, strumenti diversi.',
    'Sai che claude -p risponde una volta sola e poi libera il terminale.',
    'Sai che il comando claude apre una sessione e che i comandi con / la governano.',
    'Il file LEGGIMI.md contiene la riga che hai chiesto.',
  ],
  exam: 'Un modello, più strumenti; claude = sessione, claude -p = domanda singola, / = comandi della sessione.',
};
