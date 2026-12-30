import type { Exercise } from '../types';

export const p6Data: Exercise = {
  id: 'p-6',
  code: 'P·6',
  area: 'Pre-corso · Dati e archiviazione',
  title: 'SQL, transazioni, agenti e dati personali',
  place: 'Claude (app o claude.ai)',
  minutes: 8,
  goal: 'Leggere una query semplice e riconoscere le buone pratiche quando un agente accede a un database.',
  materials: ['Una chat nuova con Claude', 'Nessun file: il testo da copiare è in questa scheda'],
  task: [
    'Fatti spiegare una query SQL e che cosa cambierebbe senza la sua ultima riga.',
    'Capisci che cosa fa un ROLLBACK in un bonifico che va in errore a metà.',
    'Maschera i dati personali prima di inviare un testo a un modello.',
  ],
  solution: [
    {
      text: 'SQL è il linguaggio con cui si chiedono e si modificano i dati di un database. Leggi la query con l’aiuto di Claude e prova a dire che cosa cambia senza l’ultima riga.',
      prompt:
        "Spiega a chi non programma, poi dimmi che cosa cambia senza l'ultima riga:\nUPDATE ordini\nSET stato = 'annullato'\nWHERE id = 'A-102';",
    },
    {
      text: 'Una transazione raggruppa più modifiche: o si completano tutte o nessuna. Il ROLLBACK annulla le modifiche già fatte se un passo fallisce.',
      prompt:
        'In un bonifico di 100 euro il primo conto è già stato addebitato e il secondo dà errore. Che cosa fa un ROLLBACK e che cosa succederebbe senza?',
    },
    {
      text: 'Prima di inviare un testo a un modello conviene sostituire i dati personali con segnaposto. Qui i dati sono inventati.',
      prompt:
        'Sostituisci email e numero di carta con [EMAIL] e [CARTA]: «Cliente mario@esempio.it, carta 0000000000000000: chiede un rimborso». Poi dimmi perché in un’azienda è meglio farlo prima di inviare il testo a un modello.',
    },
  ],
  check: [
    'Sai dire che la query modifica tutte le righe, non solo quella desiderata, se manca il filtro WHERE.',
    'Sai spiegare che senza ROLLBACK il primo conto resterebbe addebitato.',
    'Il testo mascherato non contiene né l’email né il numero di carta.',
  ],
  exam: 'Privilegio minimo, query parametrizzate, pochi risultati; «nessun risultato» è diverso da «errore».',
};
