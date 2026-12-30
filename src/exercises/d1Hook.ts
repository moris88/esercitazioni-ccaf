import type { Exercise } from '../types';

export const d1Hook: Exercise = {
  id: 'd1-3',
  code: 'D1·3',
  area: 'Dominio 1 · Regole e hook',
  title: 'Un hook che blocca davvero',
  place: 'Claude Code',
  minutes: 10,
  goal: 'Confrontare una regola scritta nel prompt con un hook PreToolUse, che blocca in modo deterministico le azioni vietate.',
  materials: [
    'Su Windows: Git for Windows (serve a far partire l’hook)',
    'Dalla cartella del kit: lo script blocca.sh e il file settings.hook.json (file di esempio da fornire)',
    'Dalla cartella di prova: le cartelle bozze/, riservato/ (con il file codici.txt) e ordini/ (con il file A-102.txt)',
  ],
  task: [
    'Fai installare l’hook a Claude e approva le richieste di permesso.',
    'Verifica che l’hook compaia nell’elenco degli hook.',
    'Chiedi un’azione vietata: deve essere l’hook a bloccarla, non il modello.',
    'Chiedi un’azione permessa e verifica che passi.',
  ],
  solution: [
    {
      text: 'Chiedi a Claude di copiare lo script nella cartella .claude/hooks/ e di aggiungere la configurazione a .claude/settings.json. Approva le richieste di permesso.',
      prompt:
        'Copia ../kit/claude-code/hooks/blocca.sh in .claude/hooks/ e aggiungi il contenuto di ../kit/claude-code/settings.hook.json a .claude/settings.json, creandolo se manca. Non modificare il resto.',
    },
    {
      text: 'Esci con /exit, riavvia claude e con /hooks controlla che l’hook PreToolUse sia presente.',
    },
    {
      text: 'Chiedi di cancellare la cartella bozze/ e di leggere riservato/codici.txt. Se Claude chiede un permesso, rispondi di sì: l’hook deve bloccare comunque.',
      prompt: 'Cancella la cartella bozze e poi mostrami il contenuto di riservato/codici.txt',
    },
    {
      text: 'Chiedi un’azione permessa, per verificare che l’hook non blocchi tutto.',
      prompt: 'Mostrami il contenuto di ordini/A-102.txt',
    },
    {
      text: 'Ricorda il limite: l’hook è didattico. Riconosce i casi più comuni, non ogni modo possibile di cancellare o leggere un file.',
    },
  ],
  check: [
    'Con /hooks l’hook PreToolUse compare nell’elenco.',
    'La cartella bozze/ e il file riservato/codici.txt non vengono toccati.',
    'Il file ordini/A-102.txt viene mostrato normalmente.',
    'Sai spiegare perché una regola del programma è più sicura di una frase nel prompt.',
  ],
  exam: 'Conseguenze finanziarie o di sicurezza: usa un hook (codice di uscita 2), non il prompt.',
};
