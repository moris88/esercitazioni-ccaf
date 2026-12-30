import type { Exercise } from '../types';

export const p4Shell: Exercise = {
  id: 'p-4',
  code: 'P·4',
  area: 'Pre-corso · Riga di comando',
  title: 'Flag, stdin, exit code, glob e permessi',
  place: 'Claude (app o claude.ai)',
  minutes: 8,
  goal: 'Capire i meccanismi del terminale su cui si basano hook, pipeline e server MCP, senza eseguire nulla.',
  materials: ['Una chat nuova con Claude', 'Nessun file: il testo da copiare è in questa scheda'],
  task: [
    'Fatti spiegare un comando pezzo per pezzo.',
    'Collega i codici di uscita di un hook alle conseguenze sull’azione.',
    'Distingui un glob (che cerca nomi di file) da una regex (che cerca testo).',
    'Leggi le regole di permesso e spiega la differenza tra una regola e una frase nel prompt.',
  ],
  solution: [
    {
      text: 'Chiedi la spiegazione di ogni pezzo del comando. Il simbolo | passa l’output di un comando al successivo; > salva il risultato in un file. Il comando non va eseguito.',
      prompt:
        'Spiega a chi non programma ogni pezzo di questo comando, senza eseguirlo: cat log.txt | claude -p "riassumi gli errori" --output-format json > risultato.json',
    },
    {
      text: 'Un hook esce con un codice. 0 lascia passare l’azione, 2 la blocca, 127 o altri errori dipendono da come è scritto l’hook. Chiedi la conferma.',
      prompt:
        'Un hook PreToolUse di Claude Code esce con codice 0, 2 oppure 127. Che cosa succede all’azione nei tre casi?',
    },
    {
      text: 'Il glob procedure/*.md trova i file di una cartella; la regex cerca un testo dentro i file. Verifica se la regex del codice fattura accetta un numero non valido.',
      prompt:
        'Il glob procedure/*.md e la regex FATT-\\d{4}-\\d{6}: che cosa trova ciascuno? La regex accetta FATT-9999-000000?',
    },
    {
      text: 'Le regole di permesso decidono se Claude può fare un’azione. Una regola deny è applicata dal programma, una frase nel prompt è solo una richiesta al modello.',
      prompt:
        'In Claude Code le regole sono: allow Bash(npm test), ask Bash(git commit*), deny Read(./.env). Per ognuna dimmi che cosa succede. Perché una regola deny è diversa da una frase nel prompt?',
    },
  ],
  check: [
    'Sai spiegare che cosa fa il simbolo | e che cosa fa il simbolo >.',
    'Sai dire che il codice 2 blocca l’azione di un hook.',
    'Sai dire che un glob trova file per nome, mentre la regex trova testo.',
    'Sai spiegare perché una regola di permesso è più affidabile di una frase nel prompt.',
  ],
  exam: 'Hook = JSON su stdin ed exit code; segreti con ${VARIABILE}; privilegio minimo.',
};
