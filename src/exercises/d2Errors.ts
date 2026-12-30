import type { Exercise } from '../types';

export const d2Errors: Exercise = {
  id: 'd2-2',
  code: 'D2·2',
  area: 'Dominio 2 · Errori degli strumenti',
  title: 'Vuoto, errore o soppressione silenziosa',
  place: 'Claude (app o claude.ai)',
  minutes: 7,
  goal: 'Vedere come cambia la risposta di Claude se lo strumento restituisce un risultato vuoto o un errore dichiarato.',
  materials: ['Due chat nuove con Claude', 'Nessun file: i testi da copiare sono in questa scheda'],
  task: [
    'Simula uno strumento che restituisce un elenco vuoto e osserva la risposta.',
    'Simula uno strumento che dichiara un errore e confronta.',
    'Spiega perché un guasto nascosto è il caso più pericoloso.',
  ],
  solution: [
    {
      text: 'Nella prima chat simuli la ricerca di ordini: lo strumento ha funzionato e non ha trovato nulla. Osserva come Claude risponde.',
      prompt:
        'Sei un assistente che usa lo strumento cerca_ordini. Lo strumento ha risposto così: {"risultati": []}, con esito 200. Il cliente chiede l’ordine A-101. Che cosa rispondi?',
    },
    {
      text: 'Nella seconda chat lo strumento dichiara un guasto: esito 503, servizio non disponibile. Confronta la risposta con la prima.',
      prompt:
        'Sei un assistente che usa lo strumento cerca_ordini. Lo strumento ha risposto così: {"errore": "servizio non disponibile", "codice": 503}. Il cliente chiede l’ordine A-101. Che cosa rispondi?',
    },
    {
      text: 'Immagina che nella prima chat il servizio fosse guasto ma restituisse lo stesso elenco vuoto. Il testo sarebbe identico: Claude non potrebbe accorgersene. Per questo lo strumento deve dichiarare i propri errori.',
    },
  ],
  check: [
    'Con l’elenco vuoto, Claude dice che non ha trovato nulla, senza inventare.',
    'Con il codice 503, Claude dice che il servizio non risponde e non dà un dato falso.',
    'Sai spiegare perché un errore silenzioso è più pericoloso di un errore dichiarato.',
  ],
  exam: 'Un elenco vuoto con esito 200 è un’informazione; un timeout è un errore; mai sopprimere gli errori in silenzio.',
};
