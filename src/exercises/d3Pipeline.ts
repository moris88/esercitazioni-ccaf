import type { Exercise } from '../types';

export const d3Pipeline: Exercise = {
  id: 'd3-3',
  code: 'D3·3',
  area: 'Dominio 3 · Iterare e CI/CD',
  title: 'Claude Code come in una pipeline',
  place: 'Terminale',
  minutes: 8,
  goal: 'Eseguire Claude Code senza finestra interattiva, con output in JSON e limiti, come succede in una pipeline automatica.',
  materials: [
    'Un terminale in una cartella di prova, senza aprire Claude Code',
    'Nella cartella di prova, la cartella procedure/ (file di esempio da fornire)',
  ],
  task: [
    'Esegui una richiesta non interattiva con l’opzione -p.',
    'Salva una revisione in un file JSON.',
    'Trova nel file i campi del risultato, dei turni e del costo.',
    'Spiega che cosa succederebbe senza -p.',
  ],
  solution: [
    {
      text: 'Con -p Claude risponde una volta e poi termina: è il modo in cui lo usa una pipeline. Esegui il comando su una sola riga.',
      prompt:
        'claude -p "Quanti file ci sono nella cartella procedure? Rispondi solo con il numero." --output-format json',
    },
    {
      text: 'Con --output-format json la risposta è un file leggibile da un programma. Salvala in revisione.json.',
      prompt:
        'claude -p "Rivedi i documenti della cartella procedure. Elenca solo le contraddizioni, con documento e motivo." --output-format json --max-turns 8 --allowedTools "Read,Glob,Grep" > revisione.json',
    },
    {
      text: 'Apri revisione.json con il Blocco note (o TextEdit) e cerca i campi result, num_turns e total_cost_usd: sono i dati che una pipeline controlla.',
    },
    {
      text: 'Domanda di riflessione: senza -p, Claude apre una sessione interattiva che aspetta una persona. In una pipeline nessuno risponderebbe, e il processo resterebbe fermo.',
    },
  ],
  check: [
    'Il comando con -p ha restituito un risultato e il terminale è tornato libero.',
    'Il file revisione.json contiene i campi result, num_turns e total_cost_usd.',
    'Sai spiegare perché in una pipeline serve un limite di turni, così che il processo non giri all’infinito.',
  ],
  exam: 'In CI: -p obbligatorio, output leggibile da un programma, limiti di turni e di spesa.',
};
