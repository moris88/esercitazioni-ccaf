# Piano: riscrittura come esercitazione (traccia + svolgimento)

## Obiettivo

Trasformare l'app in una raccolta di esercitazioni, ciascuna composta da **traccia** (le consegne, scritte in modo chiaro anche per chi non programma) e **svolgimento** (i passi risolti, scritti da zero). Si rimuove la sezione «Animazioni» e tutto ciò che da essa dipende. Restano il tema chiaro/scuro, l'elenco delle presentazioni e il link al pacchetto di materiali.

## Decisioni prese

- App React + Vite + TypeScript + Tailwind, come ora.
- Le 25 esercitazioni (P·0-P·8 e D1·1-D5·3) sono riscritte integralmente.
- Lo svolgimento è scritto da zero; i passi del vecchio `guide/` vengono assorbiti nel nuovo modello e la cartella `guide/` (incluso il generatore PDF) viene rimossa.
- Il testo è in italiano, con formulazioni comprensibili a chi non programma.
- Il codice viene formattato sull'intero repository (`biome`).

## Modello dati

Ogni esercitazione (`src/types.ts`) ha: `id`, `code`, `area`, `title`, `place`, `minutes`, `goal`, `materials`, `task`, `solution`, `check`, `exam`.
`solution` è una lista di passi `{ text, prompt? }`.

## File da eliminare

- `src/lessons/` (intera cartella, dati delle animazioni compresi)
- `src/player/` (motore di riproduzione usato solo dalle scene)
- `src/simulators/` (terminale, chat e Claude Code simulati)
- `src/diagrams/` (schema a frecce)
- `src/components/ScenePlayer.tsx`, `PlayerControls.tsx`, `InfoPanel.tsx`
- `guide/` (contenuto assorbito dagli svolgimenti)

## File da modificare

- `src/types.ts`: nuovo modello dati.
- `src/exercises/*.ts` (25 file): riscrittura di traccia e svolgimento.
- `src/exercises/index.ts`: elenco invariato, nuovi tipi.
- `src/exercises/exercises.test.ts`: test di coerenza sui nuovi campi.
- `src/components/ExerciseView.tsx`: mostra traccia, svolgimento, verifica ed esame.
- `src/components/Sidebar.tsx`: solo esercitazioni, senza scheda «Animazioni».
- `src/App.tsx`: rimozione della logica delle animazioni.
- `src/components/CopyButton.tsx` (nuovo): copia il prompt negli appunti.
- `src/components/SolutionStep.tsx` (nuovo): un passo dello svolgimento.
- `package.json`: rimozione dello script `pdf`.
- `README.md`, `CLAUDE.md` (del progetto): descrizione aggiornata.

## File invariati

`src/useTheme.ts`, `src/components/ThemeToggle.tsx`, `src/useHash.ts`, `src/presentations.ts`, `src/components/PresentationList.tsx`, `src/styles.css` (salvo pulizia di classi non più usate), `scripts/buildZip.mjs`.

## Dipendenze esterne

I materiali di esempio (`cartella-prova/`, `kit/`, i due PDF) non sono nel repository né nella cartella superiore. Le esercitazioni li citano per nome, indicando che cosa contengono. Il pacchetto `npm run zip` non funziona finché non vengono forniti.

## Verifiche

`npm run format`, `npm run lint`, `npm test`, `npm run build`, `npm audit`.
