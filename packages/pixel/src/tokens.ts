import tokens from './tokens.json' with { type: 'json' };

/** Names of the colour tokens, as CSS custom properties: `var(--PrimaryBackground)`. */
export type ColorToken =
  | 'PrimaryBackground'
  | 'SecondaryBackground'
  | 'PrimaryForeground'
  | 'MutedForeground'
  | 'PrimaryAccentColor'
  | 'SecondaryAccentColor'
  | 'EnabledInputBackground'
  | 'DisabledInputBackground'
  | 'ErrorColor';

export type SpaceToken =
  'space-4' | 'space-5' | 'space-8' | 'space-16' | 'space-24' | 'control-height' | 'bar-height';

export type TokenName =
  ColorToken | SpaceToken | 'radius-control' | 'border-default' | 'border-selected';

/** `var(--Token)`, for inline styles that must follow the theme. */
export function token(name: TokenName): string {
  return `var(--${name})`;
}

export interface TokenEntry {
  name: string;
  value: string;
  usage: string;
}

/** The design system's tokens with their values and usage notes, from tokens.json. */
export const designTokens: {
  color: readonly TokenEntry[];
  spacing: readonly TokenEntry[];
  radius: readonly TokenEntry[];
  borderWidth: readonly TokenEntry[];
} = {
  color: tokens.color.tokens,
  spacing: tokens.spacing.tokens,
  radius: tokens.radius.tokens,
  borderWidth: tokens.borderWidth.tokens,
};
