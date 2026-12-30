import type { Exercise } from '../types';

export const d5Context: Exercise = {
  id: 'd5-1',
  code: 'D5·1',
  area: 'Dominio 5 · Gestire il contesto',
  title: 'Contesto, compattazione e fatti del caso',
  place: 'Claude Code',
  minutes: 8,
  goal: 'Vedere quanto contesto si usa, compattare in modo guidato e proteggere i dati esatti con un blocco dei fatti.',
  materials: [
    'Una cartella di prova con la cartella procedure/ (file di esempio da fornire)',
    'Dalla cartella del kit: caso_cliente.txt, con il blocco FATTI DEL CASO (file di esempio da fornire)',
    'Un terminale aperto nella cartella di prova, con Claude Code avviato',
  ],
  task: [
    'Guarda quanto contesto è occupato con /context.',
    'Fai leggere molti documenti e guarda di nuovo il contesto.',
    'Compatta la conversazione mantenendo intatto il blocco dei fatti.',
    'Verifica i numeri dopo la compattazione.',
  ],
  solution: [
    {
      text: 'Con /context vedi quanta parte della finestra di lavoro è occupata. È il primo numero da tenere d’occhio.',
      prompt: '/context',
    },
    {
      text: 'Fai leggere tutti i documenti e riassumere che cosa fanno. Poi controlla di nuovo /context: il contesto cresce a ogni lettura.',
      prompt: 'Leggi tutti i file in procedure e riassumi cosa fanno.',
    },
    {
      text: 'Con /clear ricomincia e usa un subagente Explore per lo stesso riassunto. Il lavoro di lettura resta fuori dalla conversazione principale. Con pochi documenti la differenza può essere piccola.',
      prompt:
        'Usa un subagente Explore per riassumere cosa fanno i file in procedure: voglio solo il riepilogo.',
    },
    {
      text: 'Apri caso_cliente.txt, copia il testo e incollalo in Claude Code. Poi compatta chiedendo di conservare alla lettera il blocco FATTI DEL CASO: un riassunto libero perderebbe i numeri.',
      prompt: '/compact Conserva alla lettera il blocco FATTI DEL CASO.',
    },
    {
      text: 'Verifica i numeri dopo la compattazione: un dato sbagliato qui vale più di una frase sbagliata.',
      prompt: 'Qual è il totale esatto dell’ordine e il limite di rimborso automatico?',
    },
  ],
  check: [
    'Sai leggere /context e dire quanto contesto è occupato.',
    'Il riassunto del subagente non ha riempito la conversazione principale.',
    'Dopo la compattazione il totale e il limite coincidono con il blocco dei fatti.',
  ],
  exam: 'I riassunti perdono i numeri: blocco dei fatti del caso; usa Explore per le esplorazioni molto lunghe.',
};
