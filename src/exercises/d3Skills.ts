import type { Exercise } from '../types';

export const d3Skills: Exercise = {
  id: 'd3-2',
  code: 'D3·2',
  area: 'Dominio 3 · Skill, plan mode e subagenti',
  title: 'Una skill, il plan mode e un subagente personalizzato',
  place: 'Claude Code',
  minutes: 10,
  goal: 'Usare una skill, provare il plan mode su una modifica ampia e usare un subagente che può solo leggere.',
  materials: [
    'Una cartella di prova con la cartella procedure/ (file di esempio da fornire)',
    'Dalla cartella del kit: la skill spiega-procedura e il subagente revisore-documenti (file di esempio da fornire)',
  ],
  task: [
    'Installa la skill e il subagente nella cartella del progetto.',
    'Usa la skill a mano e poi lascia che parta da sola.',
    'Chiedi una modifica ampia in plan mode, senza approvare il piano.',
    'Fai rivedere due documenti dal subagente di sola lettura.',
  ],
  solution: [
    {
      text: 'Copia la skill nella cartella .claude/skills/ e il subagente in .claude/agents/. Esci con /exit e riavvia claude, così li carica.',
      prompt:
        'Copia la cartella ../kit/claude-code/skills/spiega-procedura in .claude/skills/ e il file ../kit/claude-code/agents/revisore-documenti.md in .claude/agents/',
    },
    {
      text: 'Usa la skill a mano, scrivendo il suo nome con il file da spiegare.',
      prompt: '/spiega-procedura procedure/rimborsi.md',
    },
    {
      text: 'Fai una domanda normale: se la descrizione della skill corrisponde, Claude la usa senza che tu la nomini.',
      prompt: 'Come funziona la procedura sulle garanzie?',
    },
    {
      text: 'Passa in plan mode con Shift+Tab e chiedi una modifica che tocca molti file. Claude propone un piano: non approvarlo.',
      prompt:
        'In tutte le procedure sostituisci la parola "cliente" con "acquirente" e aggiungi il responsabile dove manca.',
    },
    {
      text: 'Esci dal plan mode con Shift+Tab e chiedi la revisione di due documenti con il subagente.',
      prompt:
        'Usa revisore-documenti per rivedere rimborsi.md e garanzie.md nella cartella procedure. Riporta i problemi in tabella.',
    },
  ],
  check: [
    'La skill viene usata sia a mano sia in automatico.',
    'Nel plan mode nessun file è stato modificato, perché il piano non è stato approvato.',
    'Il subagente elenca i problemi senza modificare i documenti.',
  ],
  exam: 'La description fa partire la skill da sola; il plan mode serve per modifiche su molti file; i subagenti hanno solo gli strumenti concessi.',
};
