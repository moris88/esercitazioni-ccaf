/** Un passo dello svolgimento: che cosa fare e, se serve, il testo da copiare */
export interface SolutionStep {
  text: string;
  /** Testo da copiare così com'è (di solito da incollare in Claude) */
  prompt?: string;
}

export interface Exercise {
  id: string;
  code: string;
  /** Area del programma, es. "Pre-corso · Introduzione a Claude" */
  area: string;
  title: string;
  /** Dove si svolge l'esercizio, es. "Claude (app o claude.ai)" */
  place: string;
  minutes: number;
  /** Che cosa si impara, in una frase */
  goal: string;
  /** Che cosa serve prima di iniziare */
  materials: string[];
  /** Le consegne, in ordine */
  task: string[];
  /** Lo svolgimento passo per passo */
  solution: SolutionStep[];
  /** Che cosa controllare alla fine, per capire se l'esercizio è riuscito */
  check: string[];
  /** Collegamento con l'esame */
  exam: string;
}
