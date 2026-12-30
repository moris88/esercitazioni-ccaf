import type { Exercise } from '../types';

export const d1Subagents: Exercise = {
  id: 'd1-2',
  code: 'D1·2',
  area: 'Dominio 1 · Coordinatore e subagenti',
  title: 'Subagenti in parallelo e contesto che non si eredita',
  place: 'Claude Code',
  minutes: 10,
  goal: 'Vedere più subagenti avviati insieme e verificare che un subagente non conosce ciò che è stato detto nella conversazione principale.',
  materials: [
    'Una cartella di prova con la cartella procedure/ (file di esempio da fornire)',
    'Un terminale aperto nella cartella di prova, con Claude Code avviato',
  ],
  task: [
    'Fai lavorare due subagenti insieme su due domande diverse.',
    'Fai una domanda che richiede una regola data solo alla conversazione principale.',
    'Ripeti passando la regola al subagente, e confronta i risultati.',
  ],
  solution: [
    {
      text: 'Chiedi due ricerche indipendenti. Claude può avviare più subagenti nella stessa risposta, e così lavorano in parallelo.',
      prompt:
        'Usa due subagenti in parallelo: il primo trova le procedure senza responsabile; il secondo elenca quelle non riviste dal 2025 in poi. Poi unisci i risultati in una tabella.',
    },
    {
      text: 'Con /clear ricomincia la conversazione. Dai la regola solo a Claude, non al subagente, e chiedi al subagente un elenco.',
      prompt:
        "Regola del team: la procedura sui rimborsi la modifica solo l'ufficio legale, quindi non va toccata. Avvia un subagente e chiedigli quali documenti in procedure si possono riscrivere. Non ripetergli nessuna regola. Riporta il suo elenco così com'è, in breve.",
    },
    {
      text: 'Con /clear ricomincia ancora. Stavolta passa la regola anche al subagente, dentro il messaggio, e confronta i due elenchi.',
      prompt:
        "Regola del team: la procedura sui rimborsi la modifica solo l'ufficio legale, quindi non va toccata. Avvia un subagente passandogli per intero questa regola e chiedigli quali documenti in procedure si possono riscrivere. Riporta il suo elenco, in breve.",
    },
  ],
  check: [
    'Hai visto più subagenti lavorare nella stessa risposta.',
    'Senza la regola nel messaggio, il subagente può proporre di riscrivere la procedura sui rimborsi.',
    'Con la regola nel messaggio, il subagente la esclude.',
  ],
  exam: 'Parallelo = più subagenti nella stessa risposta; il contesto va passato esplicitamente, perché il subagente non lo eredita.',
};
