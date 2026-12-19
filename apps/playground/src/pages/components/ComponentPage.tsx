import { Heading, Notice, TextLink } from '@tiwind/pixel';
import { useParams } from 'react-router';
import { componentDocs } from './registry';

export function ComponentPage() {
  const { slug } = useParams();
  const doc = componentDocs.find((d) => d.slug === slug);
  if (!doc) {
    return (
      <div className="pg-screen">
        <Heading>Not found</Heading>
        <Notice kind="error">There is no component called “{slug}”.</Notice>
      </div>
    );
  }
  const { Demo } = doc;
  return (
    <div className="pg-screen">
      <Heading>{doc.name}</Heading>
      <p className="tp-body">{doc.summary}</p>
      <p className="tp-body pg-muted">
        <span className="tp-code">{`import { ${doc.name} } from '@tiwind/pixel';`}</span>
      </p>
      <Demo />
      <p className="tp-body pg-muted">
        Source:{' '}
        <TextLink
          href={`https://forge.ltfourrier.net/laurent/tiwind-pixel/src/branch/main/packages/pixel/src/components`}
        >
          packages/pixel/src/components
        </TextLink>
      </p>
    </div>
  );
}
