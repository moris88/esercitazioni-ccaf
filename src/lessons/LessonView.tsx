import { useState } from 'react';
import { PlayerControls } from '../components/PlayerControls';
import { usePlayerKeys } from '../player/usePlayerKeys';
import { Stage } from './Stage';
import type { Lesson, LessonScene } from './types';
import { useFramePlayer } from './useFramePlayer';

interface LessonViewProps {
  lesson: Lesson;
}

function SceneAnimation({ lesson, scene }: { lesson: Lesson; scene: LessonScene }) {
  const player = useFramePlayer(scene);
  usePlayerKeys(player.dispatch);
  const { index, total } = player;
  const atEnd = index === total - 1;

  return (
    <div className="flex flex-col xl:min-h-0 xl:flex-1 xl:flex-row">
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 md:p-5">
        <p className="rounded-lg bg-sand px-4 py-3">
          <span className="font-bold text-accent">Cosa vediamo: </span>
          {scene.description}
        </p>
        <Stage scene={scene} index={index} />
        <p
          key={index}
          aria-live="polite"
          className="min-h-20 animate-enter rounded-lg border-l-4 border-accent bg-blush px-4 py-3 text-lg"
        >
          {scene.frames[index].caption}
        </p>
        <PlayerControls player={player} total={total} />
      </div>
      <aside className="flex w-full shrink-0 flex-col gap-5 border-t border-line p-4 md:p-5 xl:w-72 xl:overflow-y-auto xl:border-t-0 xl:border-l 2xl:w-80">
        <section>
          <h2 className="mb-2 text-sm font-bold text-accent uppercase">Obiettivo</h2>
          <p>{lesson.goal}</p>
        </section>
        <section
          className={`rounded-lg border-l-4 px-3 py-2 transition-all duration-500 ${
            atEnd ? 'border-accent bg-blush' : 'border-line text-muted'
          }`}
        >
          <h2 className="mb-1 text-sm font-bold uppercase">L'idea da ricordare</h2>
          <p>{scene.takeaway}</p>
        </section>
        <section className="rounded-lg bg-blush p-4">
          <strong>Il collegamento con l'esame: </strong>
          {lesson.exam}
        </section>
      </aside>
    </div>
  );
}

export function LessonView({ lesson }: LessonViewProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const scene = lesson.scenes[sceneIndex];

  return (
    <main className="flex min-w-0 flex-1 flex-col lg:min-h-0 lg:overflow-y-auto">
      <header className="border-b border-line px-4 py-4 md:px-5">
        <p className="text-sm font-bold text-accent uppercase">
          Animazione {lesson.code} · {lesson.lesson}
        </p>
        <h1 className="font-serif text-2xl font-bold md:text-3xl">{lesson.title}</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {lesson.scenes.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={index === sceneIndex}
              onClick={() => setSceneIndex(index)}
              className={`rounded-full border px-4 py-1.5 ${
                index === sceneIndex ? 'border-accent bg-accent text-white' : 'border-line hover:bg-sand'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>
      {/* La chiave azzera l'animazione quando cambia la scena */}
      <SceneAnimation key={scene.id} lesson={lesson} scene={scene} />
    </main>
  );
}
