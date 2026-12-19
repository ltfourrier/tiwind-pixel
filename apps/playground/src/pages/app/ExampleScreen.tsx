import { Notice } from '@tiwind/pixel';
import type { ReactNode } from 'react';

/**
 * Frame of every example-app screen: says plainly that the screen is a demo, so it is never
 * mistaken for playground features or for real data.
 */
export function ExampleScreen({ children }: { children: ReactNode }) {
  return (
    <div className="pg-example">
      <Notice title="Example app">
        A made-up console that shows the components working together. The data is fake and nothing
        you change is saved.
      </Notice>
      {children}
    </div>
  );
}
