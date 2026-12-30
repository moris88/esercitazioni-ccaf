import type { Exercise } from '../types';

export const d2Descriptions: Exercise = {
  id: 'd2-1',
  code: 'D2·1',
  area: 'Dominio 2 · Progettare gli strumenti',
  title: 'Descrizioni vaghe contro descrizioni chiare',
  place: 'Claude (app o claude.ai)',
  minutes: 8,
  goal: 'Vedere quanto la descrizione di uno strumento guida la scelta che Claude fa.',
  materials: ['Tre chat nuove con Claude', 'Nessun file: i testi da copiare sono in questa scheda'],
  task: [
    'Prova le descrizioni vaghe di due strumenti e osserva quale scelgono.',
    'Ripeti con descrizioni chiare e confronta.',
    'Fai riscrivere una descrizione vaga e verifica il risultato.',
  ],
  solution: [
    {
      text: 'Nella prima chat descrivi due strumenti con frasi generiche. Chiedi quale useresti per una domanda sul rimborso di un ordine.',
      prompt:
        'Hai due strumenti. Strumento 1: "Gestisce i dati". Strumento 2: "Fa cose sugli ordini". Per la domanda "Posso avere il rimborso dell’ordine A-101?" quale useresti e perché? Rispondi in una riga.',
    },
    {
      text: 'Nella seconda chat usa descrizioni che dicono quando usare lo strumento e che cosa non fa. Confronta la scelta e quanto Claude dichiara di essere sicuro.',
      prompt:
        'Hai due strumenti. Strumento 1: "cerca_ordine: restituisce lo stato di un ordine dato il suo codice. Non gestisce rimborsi." Strumento 2: "avvia_rimborso: avvia un rimborso per un ordine già consegnato. Richiede codice ordine e importo." Per la domanda "Posso avere il rimborso dell’ordine A-101?" quale useresti e quanto sei sicuro? Rispondi in una riga.',
    },
    {
      text: 'Nella terza chat chiedi a Claude di riscrivere la descrizione vaga, così da capire quali informazioni servono.',
      prompt:
        'Riscrivi questa descrizione perché un modello sappia quando usare lo strumento: "Gestisce i dati". Indica quando usarlo, che cosa non fa e che dati richiede.',
    },
  ],
  check: [
    'Con le descrizioni vaghe la scelta è incerta o sbagliata.',
    'Con le descrizioni chiare la scelta è netta, e la risposta dichiara la sicurezza.',
    'La descrizione riscritta dice quando usare lo strumento e che cosa non fa.',
  ],
  exam: 'La descrizione è il criterio con cui il modello sceglie lo strumento; strumenti dalle descrizioni sovrapposte causano errori.',
};
