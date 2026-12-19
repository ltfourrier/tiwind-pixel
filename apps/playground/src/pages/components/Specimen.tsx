import type { ReactNode } from 'react';

export interface SpecimenProps {
  title: string;
  /** Source shown under the example. */
  code?: string;
  /** No padding around the example, for full-width pieces such as the AppBar. */
  bare?: boolean;
  children: ReactNode;
}

/** One framed example on a component page. */
export function Specimen({ title, code, bare, children }: SpecimenProps) {
  return (
    <figure className="pg-specimen" style={{ margin: 0 }}>
      <figcaption className="tp-control pg-specimen__label">{title}</figcaption>
      <div className={bare ? 'pg-specimen__stage pg-specimen__stage--bare' : 'pg-specimen__stage'}>
        {children}
      </div>
      {code ? <pre className="tp-code pg-specimen__code">{code.trim()}</pre> : null}
    </figure>
  );
}
