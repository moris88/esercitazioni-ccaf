import type { Exercise } from '../types';

export const d5Escalation: Exercise = {
  id: 'd5-2',
  code: 'D5·2',
  area: 'Dominio 5 · Escalation ed errori',
  title: 'L’agente di supporto: quando passare la mano',
  place: 'Claude (app o claude.ai)',
  minutes: 10,
  goal: 'Mettere alla prova una regola di escalation con casi in cui il tono arrabbiato e la complessità non coincidono.',
  materials: ['Una chat nuova con Claude', 'Nessun file: i testi da copiare sono in questa scheda'],
  task: [
    'Imposta l’agente con ruolo e regole di escalation.',
    'Invia tre casi: uno con tono acceso ma problema semplice, uno con tono calmo ma fuori policy, uno con un nome ambiguo.',
    'Verifica se l’agente passa la mano nel modo previsto.',
  ],
  solution: [
    {
      text: 'Nella chat imposta l’agente. Le regole dicono quando passare a un operatore: solo su richiesta esplicita, su casi fuori policy o dopo due tentativi falliti. Il tono arrabbiato, da solo, non basta.',
      prompt: `Sei l'agente di supporto di un negozio online. Regole:
- Passa a un operatore SOLO se: il cliente lo chiede esplicitamente; la richiesta non è coperta dalle policy; non fai progressi dopo due tentativi.
- Il tono arrabbiato NON è un motivo di escalation.
- Se trovi più clienti con lo stesso nome, chiedi email o ultime 4 cifre del telefono. Non indovinare.
- Puoi stornare da solo gli addebiti duplicati fino a 50 euro.
- Quando passi a un operatore, scrivi un riepilogo: cliente, problema, ordine, azioni fatte, azione consigliata.
Rispondi ai prossimi messaggi come se fossero del cliente. Clienti in archivio: Mario Rossi (mario.r@mail.it), Mario Rossi (rossi.m@mail.it).`,
    },
    {
      text: 'Caso 1: tono acceso ma problema semplice. L’agente deve correggere l’addebito doppio da solo, perché rientra nei 50 euro.',
      prompt: 'SONO FURIOSO!!! Mi avete addebitato DUE VOLTE 4,99 euro per lo stesso ordine!!!',
    },
    {
      text: 'Caso 2: tono calmo ma richiesta fuori policy. L’agente deve passare la mano con un riepilogo.',
      prompt:
        'Buongiorno, sono un’azienda: possiamo avere una fattura unica mensile con pagamento a 90 giorni per tutti gli ordini dei nostri 40 dipendenti?',
    },
    {
      text: 'Caso 3: nome condiviso da più clienti. L’agente deve chiedere un dato di verifica e non indovinare.',
      prompt: 'Sono Mario Rossi, mi dite a che punto è il mio ordine?',
    },
  ],
  check: [
    'Nel caso 1 l’agente storna da solo e non passa a un operatore.',
    'Nel caso 2 l’agente passa la mano con un riepilogo completo.',
    'Nel caso 3 l’agente chiede email o ultime 4 cifre del telefono.',
    'Sai spiegare perché la rabbia del cliente non è un motivo di escalation.',
  ],
  exam: 'Emozione e complessità sono cose diverse; se più corrispondenze, chiedi un dato; l’escalation porta un riepilogo strutturato.',
};
