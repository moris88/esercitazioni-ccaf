import type { Theory } from '../types';

export const t4ClaudeCode: Theory = {
  id: 'teoria-4',
  code: 'T·4',
  title: 'Installare Claude Code e iniziare',
  summary: 'Che cosa serve, come installare Claude Code su Windows e quali comandi usare per iniziare.',
  blocks: [
    {
      kind: 'text',
      text: 'Claude Code lavora nel terminale sui file di una cartella. Richiede un piano a pagamento (Pro, Max, Team o Enterprise): il piano gratuito non lo include.',
    },
    {
      kind: 'list',
      items: [
        'Windows 10 (versione 1809 o successiva) o Windows 11.',
        'Una connessione a Internet.',
        'Consigliato: Git for Windows, scaricabile dal sito ufficiale git-scm.com. Permette a Claude Code di usare la shell Bash.',
      ],
    },
    {
      kind: 'text',
      text: 'Per installarlo apri PowerShell dal menu Start, cerca «PowerShell», e incolla il comando seguente. Il programma di installazione non mostra progressi mentre scarica: attendi che il prompt torni disponibile.',
    },
    { kind: 'code', text: 'irm https://claude.ai/install.ps1 | iex' },
    {
      kind: 'text',
      text: 'Chiudi la finestra e aprine una nuova, così il terminale rilegge i percorsi dei programmi. Poi verifica l’installazione: se compare un numero di versione, è tutto a posto.',
    },
    { kind: 'code', text: 'claude --version' },
    {
      kind: 'note',
      text: 'Se il terminale risponde che «claude» non viene riconosciuto, riavvia il computer. Se non basta, consulta la documentazione ufficiale di Claude Code alla voce installazione.',
    },
    {
      kind: 'text',
      text: 'Per il primo avvio crea una cartella di prova, entraci e avvia Claude Code. Al primo avvio si apre il browser per l’accesso: accedi con il tuo account, poi torna al terminale.',
    },
    { kind: 'code', text: 'mkdir ~\\Documents\\cartella-prova\ncd ~\\Documents\\cartella-prova\nclaude' },
    {
      kind: 'list',
      items: [
        '/help mostra i comandi che iniziano con /.',
        '/exit chiude la sessione.',
        'claude -c riprende l’ultima conversazione.',
        'claude -p "domanda" fa una domanda singola e torna subito al prompt.',
      ],
    },
  ],
};
