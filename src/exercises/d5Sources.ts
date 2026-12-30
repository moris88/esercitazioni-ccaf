import type { Exercise } from '../types';

export const d5Sources: Exercise = {
  id: 'd5-3',
  code: 'D5·3',
  area: 'Dominio 5 · Revisione umana e provenienza',
  title: 'Fonti in conflitto e confidenza per campo',
  place: 'Claude (app o claude.ai)',
  minutes: 8,
  goal: 'Ottenere una sintesi che collega ogni dato alla sua fonte, annota i conflitti e distingue i livelli di certezza.',
  materials: [
    'Una chat nuova con Claude',
    'Dalla cartella del kit: fonti_conflitto.txt, con due fonti che non concordano (file di esempio da fornire)',
  ],
  task: [
    'Chiedi una sintesi libera dei ricavi, allegando il file.',
    'Chiedi la stessa sintesi con la provenienza di ogni dato.',
    'Verifica come sono trattati i conflitti tra le fonti.',
  ],
  solution: [
    {
      text: 'Allega fonti_conflitto.txt e chiedi una sintesi libera. Nota se Claude segnala che le fonti non concordano.',
      prompt: 'Riassumi in due righe i ricavi del Q4 2025 di Nordica.',
    },
    {
      text: 'Chiedi un risultato strutturato: per ogni affermazione la fonte, la data, il livello di certezza e una confidenza da 0 a 1. I conflitti vanno riportati, non scelti in silenzio.',
      prompt:
        'Ora restituisci un JSON con: per ogni affermazione claim, fonte, data_pubblicazione, data_raccolta (se nota) e livello: ben documentato, contestato o fonte singola. Se le fonti non concordano, riporta tutti i valori con la loro fonte e indica quale fa fede e perché. Aggiungi una confidenza da 0 a 1 per ogni campo.',
    },
  ],
  check: [
    'Nella sintesi libera i conflitti tra le fonti sono scomparsi o non sono segnalati.',
    'Nel JSON ogni valore ha la sua fonte e la sua data.',
    'La confidenza è più bassa dove le fonti non concordano.',
  ],
  exam: 'Conflitti annotati, non scelti in silenzio; date diverse da controllare; confidenza per campo e calibrata.',
};
