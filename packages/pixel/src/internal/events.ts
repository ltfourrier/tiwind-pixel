import type { MouseEvent as ReactMouseEvent, SyntheticEvent } from 'react';

/** A primary-button click with no modifier key: the kind that an app's router may take over. */
export function isPlainClick(event: ReactMouseEvent | SyntheticEvent): boolean {
  const e = event as ReactMouseEvent;
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

/** True when the element takes typed text, so a single-key shortcut must leave it alone. */
export function isTextTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
}

export function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  } catch {
    return false;
  }
}

export function isApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return false;
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
    navigator.platform ??
    '';
  return /Mac|iPhone|iPad|iPod|macOS|iOS/i.test(platform);
}
