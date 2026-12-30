import type { Theory, TheoryBlock } from '../types';
import { CopyButton } from './CopyButton';

/** Pagina vicina, da cui si passa con i pulsanti in fondo */
interface PageLink {
  id: string;
  title: string;
}

interface TheoryViewProps {
  theory: Theory;
  previous?: PageLink;
  next?: PageLink;
}

const LINK = 'rounded-lg border border-line bg-paper px-3 py-2 text-sm font-bold hover:bg-blush';

/** Chiave stabile per ogni blocco, costruita dal suo contenuto */
const blockKey = (block: TheoryBlock): string =>
  block.kind === 'list' ? `list:${block.items.join('|')}` : `${block.kind}:${block.text}`;

function BlockView({ block }: { block: TheoryBlock }) {
  if (block.kind === 'list') {
    return (
      <ul className="list-disc space-y-1 pl-5">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.kind === 'note') {
    return (
      <p className="rounded-lg bg-blush p-4">
        <strong>Da ricordare: </strong>
        {block.text}
      </p>
    );
  }
  if (block.kind === 'code') {
    return (
      <div className="rounded-lg border border-line bg-sand">
        <div className="flex justify-end border-b border-line px-3 py-1.5">
          <CopyButton text={block.text} />
        </div>
        <pre className="overflow-x-auto p-3 text-sm whitespace-pre-wrap">{block.text}</pre>
      </div>
    );
  }
  return <p>{block.text}</p>;
}

/** Pagina di teoria: sola lettura, con i pulsanti per andare avanti e indietro */
export function TheoryView({ theory, previous, next }: TheoryViewProps) {
  return (
    <main className="flex min-w-0 flex-1 flex-col lg:min-h-0 lg:overflow-y-auto">
      <header className="border-b border-line px-4 py-4 pt-14 md:px-5 lg:pt-4">
        <p className="text-sm font-bold text-accent uppercase">Teoria {theory.code}</p>
        <h1 className="font-serif text-2xl font-bold md:text-3xl">{theory.title}</h1>
        <p className="text-muted">{theory.summary}</p>
      </header>
      <article className="max-w-3xl space-y-4 p-4 md:p-5">
        {theory.blocks.map((block) => (
          <BlockView key={blockKey(block)} block={block} />
        ))}
      </article>
      <nav
        aria-label="Pagine"
        className="mt-auto flex flex-wrap justify-between gap-3 border-t border-line p-4 md:px-5"
      >
        {previous ? (
          <a href={`#${previous.id}`} className={LINK}>
            ← {previous.title}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={`#${next.id}`} className={LINK}>
            {next.title} →
          </a>
        )}
      </nav>
    </main>
  );
}
