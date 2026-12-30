import type { Exercise } from '../types';

export const p3Network: Exercise = {
  id: 'p-3',
  code: 'P·3',
  area: 'Pre-corso · Reti e API',
  title: 'HTTP, retry, idempotenza e batch',
  place: 'Claude (app o claude.ai)',
  minutes: 10,
  goal: 'Dal codice di risposta capire se riprovare, correggere la richiesta o fermarsi, e perché un’operazione ripetuta può fare danni.',
  materials: ['Una chat nuova con Claude', 'Nessun file: il testo da copiare è in questa scheda'],
  task: [
    'Ricevi i codici HTTP uno alla volta e decidi, per ciascuno, che cosa fare.',
    'Ragiona su un rimborso che viene inviato due volte a causa di un timeout.',
    'Scegli tra una risposta immediata e un’elaborazione in batch per quattro situazioni.',
  ],
  solution: [
    {
      text: 'Chiedi a Claude di farti domande. Per ogni codice (201, 400, 401, 404, 429, 503) scegli: riprovare, correggere la richiesta o fermarti. Claude ti corregge se sbagli.',
      prompt:
        'Interrogami: dammi uno alla volta i codici HTTP 201, 400, 401, 404, 429 e 503. Per ciascuno ti dico se riprovare, correggere o fermarmi, e tu mi correggi.',
    },
    {
      text: 'L’idempotenza significa che ripetere la stessa richiesta dà lo stesso risultato. Con una chiave di idempotenza un rimborso ripetuto non viene pagato due volte.',
      prompt:
        'Un rimborso di 50 euro va in timeout e viene ripetuto. Spiegami senza codice che cosa può succedere con e senza chiave di idempotenza. Poi fai lo stesso per un webhook che arriva due volte.',
    },
    {
      text: 'Il batch è adatto solo se nessuno aspetta la risposta. Chiedi la scelta per ciascun caso e confrontala con la tua.',
      prompt:
        'Dimmi se usare una chiamata sincrona o il batch, e perché: utente in chat; controllo che blocca una modifica; analisi notturna di 50.000 documenti; ciclo con strumenti.',
    },
  ],
  check: [
    'Sai distinguere un errore temporaneo (429, 503) da uno permanente (400, 401, 404).',
    'Sai spiegare perché un rimborso ripetuto senza chiave di idempotenza viene pagato due volte.',
    'Sai dire che il batch non va usato quando qualcuno aspetta la risposta.',
  ],
  exam: 'Errore temporaneo o permanente; chiave di idempotenza per i rimborsi; batch solo se nessuno aspetta.',
};
