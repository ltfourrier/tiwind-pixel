import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { designTokens, token } from '../src/tokens';
import tokens from '../src/tokens.json' with { type: 'json' };

const css = readFileSync(resolve(import.meta.dirname, '../src/styles/tokens.css'), 'utf8');

function cssVar(name: string): string | undefined {
  return new RegExp(`--${name}:\\s*([^;]+);`).exec(css)?.[1]?.trim();
}

describe('tokens.css', () => {
  const all = [
    ...tokens.color.tokens,
    ...tokens.spacing.tokens,
    ...tokens.radius.tokens,
    ...tokens.borderWidth.tokens,
  ];
  it.each(all.map((t) => [t.name, t.value]))(
    'sets --%s to %s, as tokens.json does',
    (name, value) => {
      expect(cssVar(name)).toBe(value);
    },
  );

  it('sets both font families from tokens.json', () => {
    expect(cssVar('font-sans')).toBe(tokens.type.families.sans);
    expect(cssVar('font-mono')).toBe(tokens.type.families.mono);
  });
});

describe('token()', () => {
  it('returns a CSS variable reference', () => {
    expect(token('PrimaryAccentColor')).toBe('var(--PrimaryAccentColor)');
  });
  it('exposes every colour token with its usage', () => {
    expect(designTokens.color).toHaveLength(9);
    expect(designTokens.color.every((t) => t.usage.length > 0)).toBe(true);
  });
});
