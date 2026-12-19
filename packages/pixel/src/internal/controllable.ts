import { useCallback, useState } from 'react';

/**
 * State that the parent can control (by passing `value`) or leave to the component (starting at
 * `defaultValue`). The setter only stores the value when uncontrolled; callers notify the parent.
 */
export function useControllableState<T>(
  value: T | undefined,
  defaultValue: T,
): [T, (next: T) => void, boolean] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
    },
    [controlled],
  );
  return [controlled ? value : inner, set, controlled];
}
