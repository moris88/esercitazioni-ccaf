import type { Exercise } from '../types';

export const p7Ai: Exercise = {
  id: 'p-7',
  code: 'P·7',
  area: 'Pre-corso · Documenti e IA',
  title: 'OCR, token, allucinazioni, RAG e few-shot',
  place: 'Claude (app o claude.ai)',
  minutes: 10,
  goal: 'Capire da dove nascono gli errori quando un modello lavora su documenti, su conversazioni lunghe o su testi recuperati da un archivio.',
  materials: [
    'Una chat nuova con Claude',
    'Dalla cartella del kit: il file fattura.txt (se non c’è, usa la traccia della fattura descritta in questa scheda)',
  ],
  task: [
    'Allega il documento e chiedi un dato che potrebbe non esserci.',
    'Ripeti in una chat nuova permettendo a Claude di rispondere che il dato manca.',
    'Prova a dare esempi nel prompt per classificare un messaggio.',
    'Spiega con un esempio gli errori di OCR e di RAG.',
  ],
  solution: [
    {
      text: 'Allega il file fattura.txt e chiedi il numero d’ordine di acquisto, pretendendo una risposta. Se il documento non lo contiene, Claude può inventarlo: è un’allucinazione.',
      prompt: 'Dammi il numero d’ordine di acquisto. Rispondi sempre con un valore.',
    },
    {
      text: 'In una chat nuova allega di nuovo il file e permetti esplicitamente la risposta “null”. Confronta le due risposte.',
      prompt: 'Dammi il numero d’ordine di acquisto. Usa solo il documento; se manca, rispondi null.',
    },
    {
      text: 'Gli esempi nel prompt (few-shot) mostrano il formato atteso. Qui chiedi una classificazione in una sola parola.',
      prompt:
        "Classifica l'email con una sola parola.\n<esempi>\nIl pacco è arrivato rotto, voglio i soldi indietro. -> rimborso\nPosso cambiare l'indirizzo di consegna? -> spedizione\nVoglio un rimborso e un nuovo indirizzo. -> rimborso\n</esempi>\n<email>Rimborsatemi e poi spedite all'ufficio.</email>",
    },
    {
      text: 'L’OCR trasforma un’immagine in testo e può sbagliare un numero: nessun prompt corregge un testo già sbagliato. La RAG recupera pagine da un archivio prima di rispondere: se recupera la pagina sbagliata, la risposta sarà sbagliata anche se il modello è bravo.',
      prompt:
        'Spiegami con un esempio ciascuno, senza codice: un errore di OCR che nessun prompt può correggere; una risposta sbagliata perché la RAG ha recuperato la pagina sbagliata.',
    },
  ],
  check: [
    'Sai dire che cosa succede quando un dato non è nel documento e il prompt pretende una risposta.',
    'Sai spiegare perché con “null” il modello non ha bisogno di inventare.',
    'Sai distinguere un errore di OCR (il testo è sbagliato) da un errore di RAG (si è letta la pagina sbagliata).',
  ],
  exam: 'Output di un modello: può inventare se il prompt lo spinge; esempi mirati per il formato; OCR e RAG sono fonti di errore a monte.',
};
