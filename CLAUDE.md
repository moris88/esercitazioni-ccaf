# CLAUDE.md

Raccolta di esercitazioni per il corso CCA-F: ogni esercitazione ha una traccia e uno svolgimento. Nessun backend e nessuna chiamata a Claude.

- `src/exercises/`: un file dati per esercitazione. `p0`-`p8` coprono il pre-corso (`p0` introduce Claude e i suoi strumenti); `d1`-`d5` i domini.
- `src/types.ts`: tipo `Exercise` (traccia, svolgimento, verifica, esame).
- `src/components/`: vista dell'esercitazione, barra laterale, pulsante di copia, tema.
- `src/useTheme.ts`: tema chiaro/scuro, salvato nel browser.

Regole:

- Il contenuto delle esercitazioni sta nei file dati, non nei componenti.
- Pubblico: non programmatori. Niente Python; solo chat, Claude desktop e Claude Code nel terminale.
- Le tracce devono essere comprensibili a chi non programma: frasi brevi, termini spiegati la prima volta.
- Ogni file citato come materiale va descritto per nome nella scheda, anche se non è nel repository.
- I colori vengono dai token in `src/styles.css`, con due temi (chiaro e scuro). Niente librerie UI o di animazione.
- Testi dell'interfaccia e commenti in italiano, identificatori in inglese.
- Prima di concludere: `npm run format`, `npm run lint`, `npm test`, `npm run build`, `npm audit`.
