import type { Exercise } from '../types';
import { SolutionStep } from './SolutionStep';

interface ExerciseViewProps {
  exercise: Exercise;
}

const HEADING = 'mb-2 text-sm font-bold text-accent uppercase';

/** Scheda di un'esercitazione: traccia, svolgimento, verifica ed esame */
export function ExerciseView({ exercise }: ExerciseViewProps) {
  return (
    <main className="flex min-w-0 flex-1 flex-col lg:min-h-0 lg:overflow-y-auto">
      <header className="border-b border-line px-4 py-4 pt-14 md:px-5 lg:pt-4">
        <p className="text-sm font-bold text-accent uppercase">
          Esercitazione {exercise.code} · {exercise.area}
        </p>
        <h1 className="font-serif text-2xl font-bold md:text-3xl">{exercise.title}</h1>
        <p className="text-muted">
          Dove: {exercise.place} · Durata: {exercise.minutes} min
        </p>
      </header>
      <div className="grid gap-6 p-4 md:p-5 2xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-8">
          <section>
            <h2 className={HEADING}>Obiettivo</h2>
            <p>{exercise.goal}</p>
          </section>
          <section>
            <h2 className={HEADING}>Cosa ti serve</h2>
            <ul className="list-disc space-y-1 pl-5">
              {exercise.materials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={HEADING}>Traccia</h2>
            <ol className="list-decimal space-y-2 pl-5">
              {exercise.task.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className={HEADING}>Svolgimento</h2>
            <ol className="space-y-5">
              {exercise.solution.map((step, index) => (
                <SolutionStep key={step.text} step={step} number={index + 1} />
              ))}
            </ol>
          </section>
        </div>
        <aside className="min-w-0 space-y-6">
          <section className="rounded-lg border border-line p-4">
            <h2 className={HEADING}>Come capire se è riuscita</h2>
            <ul className="list-disc space-y-2 pl-5">
              {exercise.check.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-lg bg-blush p-4">
            <strong>Il collegamento con l'esame: </strong>
            {exercise.exam}
          </section>
        </aside>
      </div>
    </main>
  );
}
