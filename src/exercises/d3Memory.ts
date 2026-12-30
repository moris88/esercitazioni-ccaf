import type { Exercise } from '../types';

export const d3Memory: Exercise = {
  id: 'd3-1',
  code: 'D3·1',
  area: 'Dominio 3 · CLAUDE.md e regole',
  title: 'CLAUDE.md e una regola per percorso',
  place: 'Claude Code',
  minutes: 10,
  goal: 'Creare CLAUDE.md, aggiungere una regola che vale solo per alcuni file e verificare che si applichi solo a quelli giusti.',
  materials: [
    'Una cartella di prova con le cartelle risposte/ e procedure/ (file di esempio da fornire)',
    'Dalla cartella del kit: il file risposte.md con lo stile delle risposte ai clienti (file di esempio da fornire)',
  ],
  task: [
    'Crea il file CLAUDE.md del progetto e leggilo.',
    'Aggiungi una regola che vale solo per i file nella cartella risposte/.',
    'Chiedi una risposta al cliente e verifica che la regola sia rispettata.',
    'Modifica un documento fuori da quella cartella e verifica che la regola non si applichi.',
  ],
  solution: [
    {
      text: 'Con il comando /init Claude crea il file CLAUDE.md, che contiene le istruzioni condivise dal team. Leggilo e chiedi che cosa contiene.',
      prompt: '/init',
    },
    {
      text: 'Copia la regola nella cartella .claude/rules/. Le regole della cartella si applicano solo ai file che indicano. Esci con /exit e riavvia claude.',
      prompt: 'Copia il file ../kit/claude-code/rules/risposte.md nella cartella .claude/rules',
    },
    {
      text: 'Chiedi una risposta per un cliente con il pacco in ritardo, salvata in risposte/. Guarda se Claude segue lo stile della regola.',
      prompt:
        'Scrivi in risposte/ritardo.md una risposta per un cliente con il pacco in ritardo. Guarda prima come sono scritte le altre risposte.',
    },
    {
      text: 'Chiedi una modifica a un file in procedure/. La regola sulle risposte non dovrebbe essere applicata qui.',
      prompt:
        'Aggiungi in fondo a procedure/spedizioni.md un punto 4: i pacchi danneggiati vanno fotografati.',
    },
    {
      text: 'Con /memory controlla quali file di istruzioni sono stati caricati.',
      prompt: '/memory',
    },
  ],
  check: [
    'Il file CLAUDE.md esiste e il team può leggerlo.',
    'La risposta al cliente segue lo stile della regola.',
    'Il file in procedure/ non è stato scritto con lo stile della regola.',
    'Con /memory compaiono CLAUDE.md e la regola.',
  ],
  exam: 'Regole con percorso: una sola fonte per file sparsi; CLAUDE.md di progetto è condiviso con il team.',
};
