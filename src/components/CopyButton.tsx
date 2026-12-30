import { useState } from 'react';

interface CopyButtonProps {
  /** Testo da copiare negli appunti */
  text: string;
}

/** Copia il prompt negli appunti e conferma l'operazione a schermo */
export function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copia il testo negli appunti"
      className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-bold hover:bg-blush focus-visible:outline-2 focus-visible:outline-accent"
    >
      <span role="status">{copied ? 'Copiato' : 'Copia'}</span>
    </button>
  );
}
