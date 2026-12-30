import type { Exercise } from '../types';

export const d2Mcp: Exercise = {
  id: 'd2-3',
  code: 'D2·3',
  area: 'Dominio 2 · MCP e strumenti integrati',
  title: 'Aggiungere un server MCP al progetto',
  place: 'Terminale e Claude Code',
  minutes: 10,
  goal: 'Configurare un server MCP a livello di progetto, leggere il file .mcp.json e confrontare gli strumenti integrati Glob e Grep.',
  materials: [
    'Un terminale in una cartella di prova, con connessione a Internet',
    'Nella cartella di prova, la cartella procedure/ (file di esempio da fornire)',
  ],
  task: [
    'Aggiungi al progetto un server MCP di documentazione.',
    'Apri il file .mcp.json e leggilo.',
    'Controlla che il server sia attivo e usalo.',
    'Confronta Glob (cerca i nomi dei file) e Grep (cerca il testo nei file).',
  ],
  solution: [
    {
      text: 'Dal terminale, fuori da Claude Code, aggiungi il server. Il server viene salvato nel file .mcp.json del progetto, quindi lo condivide tutto il team.',
      prompt: 'claude mcp add --scope project --transport http docs https://code.claude.com/docs/mcp',
    },
    {
      text: 'Apri il file .mcp.json con il Blocco note (o TextEdit). Trova il nome del server e il comando che lo avvia.',
    },
    {
      text: 'Avvia claude, approva il server quando lo chiede e controlla il suo stato.',
      prompt: '/mcp',
    },
    {
      text: 'Chiedi a Claude di usare il server. Poi chiedi di trovare i file .md in procedure (Glob) e dove compare la parola “rimborso” (Grep).',
      prompt:
        'Usa il server docs per spiegarmi in due righe che cos’è un hook. Poi usa Glob per trovare i file .md in procedure e Grep per trovare dove compare la parola "rimborso".',
    },
  ],
  check: [
    'Il file .mcp.json contiene il server docs.',
    'Con /mcp il server risulta attivo.',
    'Sai dire che Glob cerca nomi di file e Grep cerca testo dentro i file.',
  ],
  exam: '.mcp.json è a livello di progetto; stdio per i server locali, http per quelli remoti; Grep cerca contenuti, Glob cerca nomi.',
};
