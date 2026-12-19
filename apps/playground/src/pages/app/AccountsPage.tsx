import { Heading, Table, Tag, TextInput } from '@tiwind/pixel';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { accounts } from '../../data';

export function AccountsPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('');
  const q = filter.trim().toLowerCase();
  const rows = accounts.filter(
    (a) => !q || a.name.toLowerCase().includes(q) || a.email.toLowerCase().includes(q),
  );
  return (
    <div className="pg-screen">
      <Heading>Accounts</Heading>
      <div className="pg-row">
        <TextInput
          placeholder="Filter accounts..."
          width={240}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <span className="tp-control pg-muted">
          {rows.length} of {accounts.length}
        </span>
      </div>
      <Table
        label="Accounts"
        rows={rows}
        rowKey={(a) => a.id}
        rowHref={(a) => `/example/accounts/${a.id}`}
        onRowOpen={(a) => navigate(`/example/accounts/${a.id}`)}
        isInactive={(a) => a.disabled}
        empty="No account matches that filter."
        columns={[
          { key: 'name', header: 'Name', width: 168, link: true, rowHeader: true },
          { key: 'email', header: 'Email' },
          {
            key: 'role',
            header: 'Role',
            width: 136,
            render: (a) => (
              <>
                <Tag>{a.role}</Tag>
                {a.disabled ? <Tag tone="attention">Disabled</Tag> : null}
              </>
            ),
          },
          { key: 'lastSeen', header: 'Last seen', width: 104, align: 'end' },
        ]}
      />
    </div>
  );
}
