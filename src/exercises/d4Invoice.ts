import type { Exercise } from '../types';

export const INVOICE_PROMPT =
  "Estrai i dati di questa fattura in JSON, seguendo lo schema. totale_calcolato è la somma dei totali di riga. Se un dato non c'è usa null; se lo stato di pagamento non è chiaro usa unclear. Rispondi solo con il JSON.";

export const d4Invoice: Exercise = {
  id: 'd4-2',
  code: 'D4·2',
  area: 'Dominio 4 · Output strutturato e convalida',
  title: 'Estrarre una fattura con uno schema',
  place: 'Claude (app o claude.ai)',
  minutes: 10,
  goal: 'Ottenere un JSON conforme a uno schema e scoprire che la forma giusta non garantisce che i dati siano giusti.',
  materials: [
    'Una chat nuova con Claude',
    'Dalla cartella del kit: fattura.txt e schema_fattura.json (file di esempio da fornire)',
  ],
  task: [
    'Allega la fattura e lo schema e chiedi l’estrazione dei dati in JSON.',
    'Controlla a mano i dati: il totale calcolato deve tornare.',
    'Verifica che un dato mancante sia null e non inventato.',
  ],
  solution: [
    {
      text: 'Allega la fattura e lo schema, poi chiedi l’estrazione. Lo schema dice quali campi servono e di che tipo sono.',
      prompt: INVOICE_PROMPT,
    },
    {
      text: 'Somma le righe della fattura e confronta il risultato con l’imponibile, non con il totale: il totale comprende anche l’IVA.',
    },
    {
      text: 'Controlla il campo del numero d’ordine di acquisto. Se nella fattura non c’è, il valore corretto è null: uno schema che accetta un testo qualunque non impedisce di inventarlo.',
    },
  ],
  check: [
    'Il JSON rispetta lo schema: tutti i campi richiesti ci sono e hanno il tipo giusto.',
    'Il totale calcolato coincide con la somma delle righe.',
    'Un dato assente è null, non un valore inventato.',
  ],
  exam: 'Lo schema garantisce la forma, non la correttezza; null e unclear servono a non inventare.',
};
