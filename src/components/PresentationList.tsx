import { presentations } from '../presentations';

/** Etichetta leggibile ricavata dal nome file, es. D1_Parte1_Il_loop.pptx → D1 Parte1 Il loop */
function labelOf(file: string): string {
  return file.replace(/\.pptx$/, '').replace(/_/g, ' ');
}

/** Elenco a scomparsa delle presentazioni in public/, con link di download */
export function PresentationList() {
  return (
    <details className="mb-3 rounded-xl bg-white px-3 py-2">
      <summary className="cursor-pointer text-sm font-bold text-accent">
        Presentazioni ({presentations.length})
      </summary>
      <ul className="mt-2 space-y-1">
        {presentations.map((file) => (
          <li key={file}>
            <a
              href={`${import.meta.env.BASE_URL}${encodeURI(file)}`}
              download
              className="block rounded-md px-2 py-1 text-xs hover:bg-sand"
            >
              {labelOf(file)}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
