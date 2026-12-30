import type { Exercise } from '../types';

export const p8Architecture: Exercise = {
  id: 'p-8',
  code: 'P·8',
  area: 'Pre-corso · Architettura e affidabilità',
  title: 'Orchestrazione, guasti parziali ed escalation',
  place: 'Claude (app o claude.ai)',
  minutes: 8,
  goal: 'Vedere come i componenti collaborano, che cosa succede se uno si guasta e quando serve una persona.',
  materials: ['Una chat nuova con Claude', 'Nessun file: il testo da copiare è in questa scheda'],
  task: [
    'Distingui le attività che si possono fare insieme da quelle che devono aspettare.',
    'Rispondi a un cliente quando un servizio esterno è guasto, senza nascondere il problema.',
    'Prepara il passaggio a una persona quando un’azione supera il limite automatico.',
  ],
  solution: [
    {
      text: 'Due attività si possono fare in parallelo se una non dipende dall’altra. Chiedi quattro esempi di coppie e controlla le risposte.',
      prompt:
        'Fammi 4 esempi di coppie di attività in un negozio online. Ti dico se si possono fare in parallelo e tu mi correggi.',
    },
    {
      text: 'Un guasto parziale è quando una parte del sistema non risponde. La risposta al cliente deve dire la verità su quello che si sa e su quello che non si sa.',
      prompt:
        'Sei l’assistente di un negozio. L’ordine A-101 risulta spedito, ma il servizio del corriere non risponde. Rispondi al cliente che chiede dov’è il suo ordine, senza nascondere il guasto.',
    },
    {
      text: 'Quando un’azione supera il limite automatico, il passaggio a una persona deve contenere un riepilogo completo: così l’operatore non deve chiedere di nuovo al cliente.',
      prompt:
        'Un rimborso di 149,99 euro supera il limite automatico di 100,00. Scrivi il riepilogo per l’operatore: cliente, problema, azioni fatte, azione consigliata.',
    },
  ],
  check: [
    'Sai spiegare perché due attività che dipendono l’una dall’altra non si fanno in parallelo.',
    'La risposta al cliente dice che il corriere non risponde e non promette una data certa.',
    'Il riepilogo per l’operatore contiene cliente, problema, azioni fatte e azione consigliata.',
  ],
  exam: 'Orchestrazione: ogni componente ha un compito; un guasto va dichiarato; l’escalation porta un riepilogo.',
};
