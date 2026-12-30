import type { Theory } from '../types';

export const t1Claude: Theory = {
  id: 'teoria-1',
  code: 'T·1',
  title: 'Che cos’è Claude',
  summary: 'Che cosa è Claude, che cosa sa fare e che cosa non è.',
  blocks: [
    {
      kind: 'text',
      text: 'Claude è un modello di intelligenza artificiale sviluppato da Anthropic. Riceve il testo che gli scrivi e produce una risposta, anch’essa in forma di testo.',
    },
    {
      kind: 'text',
      text: 'Che cosa sa fare dipende da ciò che gli fornisci. Può riassumere, spiegare, confrontare, scrivere e correggere testi. Per lavorare su un documento è utile incollarlo o allegarlo nella conversazione.',
    },
    {
      kind: 'list',
      items: [
        'Non è una persona, anche se risponde in modo colloquiale.',
        'Non ricorda le conversazioni precedenti, a meno che tu non le riapra.',
        'Non accede ai file del tuo computer se non glieli mostri (allegandoli) o se non lavora con uno strumento apposta, come Claude Code.',
        'Può sbagliare: le risposte vanno verificate, soprattutto quando contengono numeri, date o riferimenti.',
      ],
    },
    {
      kind: 'note',
      text: 'Il modello è il «cervello»; le app e gli strumenti sono le finestre attraverso cui lo usi. Il modello resta lo stesso.',
    },
  ],
};
