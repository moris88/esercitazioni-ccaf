import { describe, expect, it } from 'vitest';
import { exercises } from './index';

describe('esercitazioni', () => {
  it('dovrebbe elencare le 25 esercitazioni con id e codici univoci', () => {
    expect(exercises).toHaveLength(25);
    expect(new Set(exercises.map(({ id }) => id)).size).toBe(25);
    expect(new Set(exercises.map(({ code }) => code)).size).toBe(25);
  });

  it.each(exercises)('dovrebbe avere traccia, svolgimento e verifica in $code', (exercise) => {
    expect(exercise.materials.length).toBeGreaterThan(0);
    expect(exercise.task.length).toBeGreaterThan(0);
    expect(exercise.solution.length).toBeGreaterThan(0);
    expect(exercise.check.length).toBeGreaterThan(0);
  });

  it.each(exercises)('dovrebbe avere testi non vuoti in $code', (exercise) => {
    for (const text of [exercise.title, exercise.goal, exercise.exam, exercise.place, exercise.area]) {
      expect(text.trim()).not.toBe('');
    }
    expect(exercise.minutes).toBeGreaterThan(0);
  });

  it.each(exercises)('dovrebbe avere passi con testo e prompt non vuoti in $code', (exercise) => {
    for (const step of exercise.solution) {
      expect(step.text.trim()).not.toBe('');
      if (step.prompt !== undefined) expect(step.prompt.trim()).not.toBe('');
    }
  });
});
