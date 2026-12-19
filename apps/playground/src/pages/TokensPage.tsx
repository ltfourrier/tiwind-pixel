import { designTokens, Heading } from '@tiwind/pixel';

const typeStyles = [
  { cls: 'tp-screen-title', name: 'screen-title', spec: 'Inter 20/24', sample: 'Accounts' },
  { cls: 'tp-section-title', name: 'section-title', spec: 'Inter 14/16', sample: 'Permissions' },
  { cls: 'tp-app-title', name: 'app-title', spec: 'Inter 14/16', sample: 'Application Title' },
  { cls: 'tp-control', name: 'control', spec: 'Inter 12/14', sample: 'Search everywhere...' },
  {
    cls: 'tp-body',
    name: 'body',
    spec: 'Inter 12/16',
    sample: 'Keys let scripts and agents act as this account.',
  },
  { cls: 'tp-code', name: 'code', spec: 'Monospace 12/14', sample: 'ssh-ed25519 AAAAC3Nza' },
];

export function TokensPage() {
  return (
    <div className="pg-screen">
      <Heading>Tokens</Heading>
      <p className="tp-body">
        Flat grey surfaces, one black hairline, one blue accent, Inter from 12 to 20 pixels. Every
        token is a CSS custom property, such as{' '}
        <span className="tp-code">var(--PrimaryAccentColor)</span>.
      </p>

      <section className="pg-section" aria-labelledby="tokens-color">
        <Heading level={2} id="tokens-color">
          Colour
        </Heading>
        <div className="pg-swatches">
          {designTokens.color.map((t) => (
            <div key={t.name} className="pg-swatch">
              <div className="pg-swatch__color" style={{ background: `var(--${t.name})` }} />
              <div className="pg-swatch__text">
                <span className="tp-control">{t.name}</span>
                <span className="tp-code">{t.value}</span>
                <span className="tp-body pg-muted">{t.usage}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pg-section" aria-labelledby="tokens-type">
        <Heading level={2} id="tokens-type">
          Type
        </Heading>
        {typeStyles.map((t) => (
          <div key={t.name} className="pg-row" style={{ alignItems: 'baseline' }}>
            <span className="tp-control pg-muted" style={{ width: 160 }}>
              {t.name}, {t.spec}
            </span>
            <span className={t.cls}>{t.sample}</span>
          </div>
        ))}
      </section>

      <section className="pg-section" aria-labelledby="tokens-space">
        <Heading level={2} id="tokens-space">
          Space, radius and borders
        </Heading>
        {[...designTokens.spacing, ...designTokens.radius, ...designTokens.borderWidth].map((t) => (
          <div key={t.name} className="pg-space tp-control">
            <span style={{ width: 120 }}>{t.name}</span>
            <span className="tp-code" style={{ width: 40 }}>
              {t.value}
            </span>
            <span className="pg-space__bar" style={{ width: t.value }} />
            <span className="tp-body pg-muted">{t.usage}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
