import { Heading, TextLink } from '@tiwind/pixel';
import { useNavigate } from 'react-router';
import { componentDocs } from './components/registry';

export function HomePage() {
  const navigate = useNavigate();
  const link = (path: string, label: string) => (
    <TextLink
      href={path}
      onClick={(event) => {
        event.preventDefault();
        navigate(path);
      }}
    >
      {label}
    </TextLink>
  );
  return (
    <div className="pg-screen">
      <Heading>Tiwind Pixel playground</Heading>
      <p className="tp-body">
        Every component of <span className="tp-code">@tiwind/pixel</span>, on its own and in use.
      </p>
      <section className="pg-section" aria-labelledby="home-components">
        <Heading level={2} id="home-components">
          Components and tokens
        </Heading>
        <p className="tp-body">
          One page per component, in every state, with the code to use it: start with{' '}
          {link('/components/app-bar', 'AppBar')} or browse the {componentDocs.length} pages in the
          sidebar. {link('/tokens', 'Tokens')} lists the colours, type styles and spacing.
        </p>
      </section>
      <section className="pg-section" aria-labelledby="home-example">
        <Heading level={2} id="home-example">
          Example app
        </Heading>
        <p className="tp-body">
          A made-up admin console, built only from the components, to show how they fit together in
          a typical Tiwind Pixel application: tables that open records, forms, a confirmation
          dialog, the search panel and a sign-in screen. Its data is fake and nothing is saved.{' '}
          {link('/example', 'Open the example app')}.
        </p>
      </section>
    </div>
  );
}
