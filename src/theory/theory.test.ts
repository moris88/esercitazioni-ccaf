import { describe, expect, it } from 'vitest';
import { exercises } from '../exercises';
import { theory } from './index';

describe('teoria', () => {
  it('dovrebbe avere id e codici univoci, distinti da quelli delle esercitazioni', () => {
    const ids = [...theory, ...exercises].map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(theory.map(({ code }) => code)).size).toBe(theory.length);
  });

  it.each(theory)('dovrebbe avere titolo, sintesi e blocchi non vuoti in $code', (page) => {
    expect(page.title.trim()).not.toBe('');
    expect(page.summary.trim()).not.toBe('');
    expect(page.blocks.length).toBeGreaterThan(0);
    for (const block of page.blocks) {
      if (block.kind === 'list') expect(block.items.length).toBeGreaterThan(0);
      else expect(block.text.trim()).not.toBe('');
    }
  });
});
