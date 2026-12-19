import { describe, it, expect } from 'vitest';
import { techMeta, fallbackTech, techAliases } from '@/lib/techMeta';

describe('techMeta', () => {
  it('contains expected technology entries with icons and colors', () => {
    expect(techMeta.Python).toBeDefined();
    expect(techMeta.Python.color).toBe('#4b8bbe');
    expect(techMeta.Python.icon).toBeDefined();

    expect(techMeta['Next.js']).toBeDefined();
    expect(techMeta['Next.js'].color).toBe('#ffffff');
  });

  it('provides a valid fallbackTech definition', () => {
    expect(fallbackTech).toBeDefined();
    expect(fallbackTech.color).toBe('#a1a1aa');
    expect(fallbackTech.icon).toBeDefined();
  });

  it('defines correct techAliases mappings', () => {
    expect(techAliases.SQL).toContain('PostgreSQL');
    expect(techAliases.LLMs).toContain('Ollama');
    expect(techAliases['JavaScript (ES6+)']).toContain('Next.js');
  });
});
