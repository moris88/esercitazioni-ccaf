import type { Theory } from '../types';

export const t3Browser: Theory = {
  id: 'teoria-3',
  code: 'T·3',
  title: 'Usare Claude dal browser e dall’app desktop',
  summary: 'Come accedere a Claude nel browser, come installare l’app desktop e come iniziare.',
  blocks: [
    {
      kind: 'text',
      text: 'Per la chat nel browser apri il sito claude.ai e accedi con il tuo account. Non serve installare nulla: basta un browser.',
    },
    {
      kind: 'list',
      items: [
        'Scrivi nella casella in basso e premi Invio per inviare.',
        'Le conversazioni restano nella barra laterale, così le ritrovi e le riprendi.',
        'Puoi allegare un file con il pulsante dedicato, se il tuo piano lo consente.',
        'Una buona domanda dice a Claude il contesto, il formato della risposta e lo scopo.',
      ],
    },
    {
      kind: 'text',
      text: 'L’app desktop si installa dal sito ufficiale claude.com/download. Su Windows scegli la versione per il tuo computer, scarica il file ed eseguilo. Al termine avvia Claude dal menu Start e accedi con lo stesso account che usi nel browser.',
    },
    {
      kind: 'note',
      text: 'Scarica l’app solo dal sito ufficiale o dal Microsoft Store. Non usare siti di terze parti: un installer falso può danneggiare il computer.',
    },
    {
      kind: 'text',
      text: 'L’app non cambia il modello: è un’altra finestra sulla stessa chat. Puoi usare entrambe, con lo stesso account.',
    },
  ],
};
