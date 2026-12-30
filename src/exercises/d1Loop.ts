import type { Exercise } from '../types';

export const d1Loop: Exercise = {
  id: 'd1-1',
  code: 'D1·1',
  area: 'Dominio 1 · Il loop agentico',
  title: 'Il loop, giro per giro',
  place: 'Claude Code',
  minutes: 8,
  goal: 'Vedere come Claude alterna richieste di strumenti e risultati finché ha ciò che gli serve per rispondere.',
  materials: [
    'Una cartella di prova con le cartelle ordini/ e spedizioni/ (file di esempio da fornire)',
    'Un terminale aperto nella cartella di prova, con Claude Code avviato (comando: claude)',
  ],
  task: [
    'Chiedi lo stato di un ordine che richiede più letture.',
    'Guarda nel dettaglio gli strumenti usati.',
    'Ripeti con un ordine che non esiste e osserva come cambia la risposta.',
  ],
  solution: [
    {
      text: 'Chiedi lo stato di un ordine. Claude legge più file, uno dopo l’altro: ogni lettura è un giro del loop.',
      prompt: 'Il mio ordine A-101 a che punto è e quando arriva? Cerca nelle cartelle ordini e spedizioni.',
    },
    {
      text: 'Premi Ctrl+O per vedere quali strumenti sono stati usati e che cosa hanno restituito.',
    },
    {
      text: 'Ripeti con un ordine inesistente. Il loop si ferma quando Claude ha abbastanza informazioni per rispondere, anche se la risposta è “non trovato”.',
      prompt: "Leggi ordini/A-999.txt e dimmi a che punto è l'ordine.",
    },
    {
      text: 'Claude Code non mostra il motivo tecnico della fine del giro. Lo si riconosce così: se Claude chiede uno strumento, il loop continua; se risponde solo con testo, è finito.',
    },
  ],
  check: [
    'Hai visto almeno due letture di file prima della risposta.',
    'Sai dire quando il loop è finito: quando Claude risponde senza chiedere altri strumenti.',
    'Con l’ordine inesistente la risposta dice che non lo trova, senza inventare uno stato.',
  ],
  exam: 'Il loop continua finché il modello chiede strumenti; testo e richieste di strumenti possono coesistere nella stessa risposta.',
};
