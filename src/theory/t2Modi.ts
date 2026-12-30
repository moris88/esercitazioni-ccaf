import type { Theory } from '../types';

export const t2Modi: Theory = {
  id: 'teoria-2',
  code: 'T·2',
  title: 'I modi per parlare con Claude',
  summary: 'Le tre strade principali per usare Claude e quando scegliere l’una o l’altra.',
  blocks: [
    {
      kind: 'text',
      text: 'Lo stesso modello è raggiungibile in tre modi. Cambiano gli strumenti a disposizione, non la sostanza delle risposte.',
    },
    {
      kind: 'list',
      items: [
        'Chat nel browser (claude.ai): scrivi nella casella, leggi la risposta, alleghi file. È il modo più semplice: non serve installare nulla.',
        'App desktop Claude: la stessa chat in un’app installata sul computer. Comoda da tenere aperta accanto al lavoro.',
        'Claude Code nel terminale: lavora direttamente sui file di una cartella, leggendoli, modificandoli e rispondendo a domande su di essi. Richiede un piano a pagamento.',
      ],
    },
    {
      kind: 'text',
      text: 'Come scegliere: per domande, testi da riscrivere o spiegazioni, basta la chat. Per lavorare su molti file di un progetto, serve Claude Code.',
    },
    {
      kind: 'note',
      text: 'Claude Code può modificare i file della cartella in cui è avviato. Per esercitarti, usa sempre una cartella di prova, mai documenti importanti.',
    },
  ],
};
