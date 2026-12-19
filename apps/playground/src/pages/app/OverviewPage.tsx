import { Heading, ProgressBar, Table, Tag, TextLink } from '@tiwind/pixel';
import { useNavigate } from 'react-router';
import { accounts } from '../../data';

export function OverviewPage() {
  const navigate = useNavigate();
  const recent = [...accounts].sort((a, b) => b.lastSeen.localeCompare(a.lastSeen)).slice(0, 4);
  return (
    <div className="pg-screen">
      <Heading>Overview</Heading>

      <section className="pg-section" aria-labelledby="overview-usage">
        <Heading level={2} id="overview-usage">
          Usage this month
        </Heading>
        <div className="pg-meter tp-control" style={{ maxWidth: 320 }}>
          <span id="usage-builds">Build minutes: 1,240 of 2,000</span>
          <ProgressBar kind="meter" value={1240} max={2000} labelledBy="usage-builds" />
        </div>
        <div className="pg-meter tp-control" style={{ maxWidth: 320 }}>
          <span id="usage-storage">Storage: 14.1 GB of 15 GB</span>
          <ProgressBar kind="meter" value={14.1} max={15} labelledBy="usage-storage" />
        </div>
      </section>

      <section className="pg-section" aria-labelledby="overview-recent">
        <Heading level={2} id="overview-recent">
          Recently active
        </Heading>
        <Table
          labelledBy="overview-recent"
          rows={recent}
          rowKey={(a) => a.id}
          rowHref={(a) => `/example/accounts/${a.id}`}
          onRowOpen={(a) => navigate(`/example/accounts/${a.id}`)}
          columns={[
            { key: 'name', header: 'Name', link: true },
            { key: 'role', header: 'Role', width: 96, render: (a) => <Tag>{a.role}</Tag> },
            { key: 'lastSeen', header: 'Last seen', width: 112 },
          ]}
        />
        <p className="tp-body">
          <TextLink
            href="/example/accounts"
            onClick={(e) => {
              e.preventDefault();
              navigate('/example/accounts');
            }}
          >
            All accounts
          </TextLink>
        </p>
      </section>
    </div>
  );
}
