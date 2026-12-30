# Esercitazioni CCA-F

Raccolta di esercitazioni per il corso CCA-F. Ogni esercitazione ha una **traccia** (le consegne, scritte in modo chiaro anche per chi non programma) e uno **svolgimento** (i passi risolti, con il testo da copiare dove serve).

Contiene quattro pagine di teoria (T·1-T·4), da leggere prima del pre-corso, e 25 esercitazioni: P·0-P·8 (pre-corso) e D1·1-D5·3 (domini).

## Avvio

    npm install
    npm run dev

Poi aprire l'indirizzo mostrato (di solito http://localhost:5173).

Il pulsante in alto a destra passa dal tema chiaro a quello scuro; la scelta viene ricordata.

## Struttura

- `src/exercises/`: una esercitazione per file, descritta dal tipo `Exercise` in `src/types.ts`.
- `src/exercises/index.ts`: elenco delle esercitazioni, in ordine di programma.
- `src/components/`: vista dell'esercitazione, barra laterale, pulsante di copia, tema.
- `src/useTheme.ts`, `src/useHash.ts`: tema chiaro/scuro e navigazione tramite indirizzo.
- `src/presentations.ts`: elenco delle presentazioni scaricabili.
- `scripts/buildZip.mjs`: crea il pacchetto dei materiali (`npm run zip`).

## Modificare o aggiungere un'esercitazione

1. Creare un file in `src/exercises/` che esporta un oggetto di tipo `Exercise`.
2. Aggiungerlo all'elenco in `src/exercises/index.ts`.
3. Eseguire `npm test`: il test controlla che i campi siano compilati.

## Materiali di esempio

Alcune esercitazioni citano file di esempio (cartelle `cartella-prova/` e `kit/`, i documenti di procedura, le fatture). Questi file non sono nel repository: vanno forniti a parte, con gli stessi nomi citati nelle esercitazioni.

Il bottone «Scarica materiali» nella barra laterale punta a `public/materiali-corso.zip`, che si crea con `npm run zip` (serve PowerShell, su Windows) quando i materiali sono disponibili.

## Comandi di verifica

    npm run format
    npm run lint
    npm test
    npm run build
    npm audit
