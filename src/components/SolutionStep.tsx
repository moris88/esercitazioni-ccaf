import type { SolutionStep as Step } from '../types';
import { CopyButton } from './CopyButton';

interface SolutionStepProps {
  step: Step;
  /** Numero del passo, a partire da 1 */
  number: number;
}

/** Un passo dello svolgimento: la spiegazione e, se previsto, il testo da copiare */
export function SolutionStep({ step, number }: SolutionStepProps) {
  return (
    <li className="space-y-2">
      <p>
        <span className="mr-2 font-bold text-accent">{number}.</span>
        {step.text}
      </p>
      {step.prompt && (
        <div className="rounded-lg border border-line bg-sand">
          <div className="flex items-center justify-between border-b border-line px-3 py-1.5">
            <span className="text-xs font-bold text-muted uppercase">Testo da copiare</span>
            <CopyButton text={step.prompt} />
          </div>
          <pre className="overflow-x-auto p-3 text-sm whitespace-pre-wrap">{step.prompt}</pre>
        </div>
      )}
    </li>
  );
}
