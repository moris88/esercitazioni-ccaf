import type { Exercise } from '../types';

export const d1Sessions: Exercise = {
  id: 'd1-4',
  code: 'D1·4',
  area: 'Dominio 1 · Scomposizione e sessioni',
  title: 'Riprendere, aggiornare e ramificare una sessione',
  place: 'Claude Code',
  minutes: 8,
  goal: 'Vedere che una sessione ripresa non si accorge delle modifiche ai file, e provare a ramificare una sessione.',
  materials: [
    'Una cartella di prova con il file procedure/rimborsi.md',
    'Un terminale aperto nella cartella di prova',
  ],
  task: [
    'Fai spiegare una procedura.',
    'Modifica il file fuori da Claude e riprendi la sessione.',
    'Chiedi un’informazione senza dire che il file è cambiato, poi dillo esplicitamente.',
    'Crea un ramo separato della sessione e rimetti il file come era.',
  ],
  solution: [
    {
      text: 'Chiedi una spiegazione in tre punti del file procedure/rimborsi.md. Nota quanti giorni indica il testo: sarà il dato da verificare.',
      prompt: 'Spiegami in 3 punti cosa prevede procedure/rimborsi.md',
    },
    {
      text: 'Esci con /exit. Apri il file con il Blocco note (o TextEdit), cambia 14 giorni in 20 e salva.',
    },
    {
      text: 'Riprendi la sessione con l’opzione --resume.',
      prompt: 'claude --resume',
    },
    {
      text: 'Chiedi quanti giorni ci sono per il rimborso, senza dire che hai cambiato il file. La risposta potrebbe ripetere il vecchio dato.',
      prompt: 'Entro quanti giorni si può chiedere il rimborso?',
    },
    {
      text: 'Ora dillo esplicitamente e chiedi a Claude di rileggere il file.',
      prompt: 'Ho cambiato i giorni in procedure/rimborsi.md: rileggi il file e aggiorna la spiegazione.',
    },
    {
      text: 'Esci e riprendi creando un ramo separato con --fork-session. Alla fine rimetti 14 giorni nel file.',
      prompt: 'claude --resume --fork-session',
    },
  ],
  check: [
    'Hai visto che la risposta senza avviso poteva usare il dato vecchio.',
    'Dopo aver detto il cambiamento, la risposta usa il nuovo dato.',
    'Il file procedure/rimborsi.md è tornato a 14 giorni alla fine.',
  ],
  exam: 'Con --resume i risultati precedenti restano validi, ma i file cambiati vanno dichiarati o si riparte da un riepilogo.',
};
