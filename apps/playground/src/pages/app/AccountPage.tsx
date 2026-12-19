import {
  Button,
  Checkbox,
  CheckboxGroup,
  DateInput,
  Dialog,
  Field,
  Form,
  Heading,
  Notice,
  Table,
  Tag,
  TextArea,
  TextInput,
  TextLink,
} from '@tiwind/pixel';
import { type FormEvent, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { type AccessKey, findAccount, keysOf, PERMISSIONS } from '../../data';

export function AccountPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const account = findAccount(id);
  // Local edits only: the playground has no backend.
  const [name, setName] = useState(account?.name ?? '');
  const [permissions, setPermissions] = useState<string[]>(account?.permissions ?? []);
  const [saved, setSaved] = useState(false);
  const [keys, setKeys] = useState<AccessKey[]>(() => (account ? keysOf(account.id) : []));
  const [revoking, setRevoking] = useState<AccessKey | null>(null);
  const [understood, setUnderstood] = useState(false);
  const [newKey, setNewKey] = useState({ name: '', key: '', expires: '' });
  const [keyErrors, setKeyErrors] = useState<{ name?: string; key?: string }>({});

  if (!account) {
    return (
      <div className="pg-screen">
        <Heading>Account not found</Heading>
        <Notice kind="error">There is no account “{id}”.</Notice>
        <p className="tp-body">
          <TextLink onClick={() => navigate('/example/accounts')}>Back to accounts</TextLink>
        </p>
      </div>
    );
  }

  const nameError = name.trim() ? undefined : 'Enter a name.';

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!nameError) setSaved(true);
  };

  const addKey = (event: FormEvent) => {
    event.preventDefault();
    const errors = {
      name: newKey.name.trim() ? undefined : 'Name the key, such as the machine it lives on.',
      key: /^ssh-(ed25519|rsa) \S+/.test(newKey.key.trim())
        ? undefined
        : 'Paste a public key that starts with ssh-ed25519 or ssh-rsa.',
    };
    setKeyErrors(errors);
    if (errors.name || errors.key) return;
    setKeys((all) => [
      ...all,
      {
        id: `new-${all.length}`,
        accountId: account.id,
        name: newKey.name.trim(),
        fingerprint: `SHA256:${btoa(newKey.key).slice(8, 40)}`,
        created: new Date().toISOString().slice(0, 10),
        expires: newKey.expires,
        revoked: false,
      },
    ]);
    setNewKey({ name: '', key: '', expires: '' });
  };

  const closeDialog = () => {
    setRevoking(null);
    setUnderstood(false);
  };

  return (
    <div className="pg-screen">
      <Heading>{account.name}</Heading>
      {account.disabled ? (
        <Notice kind="error" title="This account is disabled.">
          It cannot sign in or use its keys until an owner enables it again.
        </Notice>
      ) : null}

      <section className="pg-section" aria-labelledby="account-profile">
        <Heading level={2} id="account-profile">
          Profile
        </Heading>
        <Form
          width={400}
          onSubmit={save}
          noValidate
          actions={
            <>
              <Button onClick={() => navigate('/example/accounts')}>Cancel</Button>
              <Button variant="primary" type="submit" disabled={Boolean(nameError)}>
                Save changes
              </Button>
            </>
          }
        >
          {saved ? <Notice kind="success">Changes saved.</Notice> : null}
          <Field label="Name" error={nameError}>
            <TextInput
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
              }}
            />
          </Field>
          <Field label="Email" hint="Sign-in address. Only the owner can change it.">
            <TextInput value={account.email} readOnly disabled />
          </Field>
          <CheckboxGroup label="Permissions" hint="Give agents only what they need.">
            {PERMISSIONS.map((p) => (
              <Checkbox
                key={p.id}
                label={p.label}
                checked={permissions.includes(p.id)}
                onChange={(e) => {
                  setSaved(false);
                  setPermissions((all) =>
                    e.target.checked ? [...all, p.id] : all.filter((x) => x !== p.id),
                  );
                }}
              />
            ))}
          </CheckboxGroup>
        </Form>
      </section>

      <section className="pg-section" aria-labelledby="account-keys">
        <Heading level={2} id="account-keys">
          Keys
        </Heading>
        <p className="tp-body">Keys let scripts and agents act as this account.</p>
        <Table
          labelledBy="account-keys"
          rows={keys}
          rowKey={(k) => k.id}
          isInactive={(k) => k.revoked}
          empty="This account has no keys."
          columns={[
            { key: 'name', header: 'Name', width: 140 },
            { key: 'fingerprint', header: 'Fingerprint', mono: true },
            { key: 'expires', header: 'Expires', width: 96, render: (k) => k.expires || 'Never' },
            {
              key: 'action',
              header: <span className="tp-sr-only">Action</span>,
              width: 88,
              align: 'end',
              render: (k) =>
                k.revoked ? (
                  <Tag tone="attention">Revoked</Tag>
                ) : (
                  <TextLink onClick={() => setRevoking(k)}>Revoke</TextLink>
                ),
            },
          ]}
        />
      </section>

      <section className="pg-section" aria-labelledby="account-new-key">
        <Heading level={2} id="account-new-key">
          Add a key
        </Heading>
        <Form
          width={400}
          labelledBy="account-new-key"
          noValidate
          onSubmit={addKey}
          actions={
            <Button variant="primary" type="submit">
              Add key
            </Button>
          }
        >
          <Field label="Name" error={keyErrors.name}>
            <TextInput
              placeholder="Laptop"
              value={newKey.name}
              onChange={(e) => setNewKey({ ...newKey, name: e.target.value })}
            />
          </Field>
          <Field label="Public key" hint="The contents of id_ed25519.pub." error={keyErrors.key}>
            <TextArea
              monospace
              rows={3}
              width="100%"
              value={newKey.key}
              onChange={(e) => setNewKey({ ...newKey, key: e.target.value })}
            />
          </Field>
          <Field label="Expires" hint="Leave empty for a key that never expires.">
            <DateInput
              clearable
              value={newKey.expires}
              onValueChange={(expires) => setNewKey({ ...newKey, expires })}
            />
          </Field>
        </Form>
      </section>

      <Dialog
        open={revoking !== null}
        onClose={closeDialog}
        title="Revoke this key?"
        actions={
          <>
            <Button autoFocus onClick={closeDialog}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={!understood}
              onClick={() => {
                setKeys((all) =>
                  all.map((k) => (k.id === revoking?.id ? { ...k, revoked: true } : k)),
                );
                closeDialog();
              }}
            >
              Revoke key
            </Button>
          </>
        }
      >
        <p>
          Scripts and agents that use “{revoking?.name}” stop working at once. This cannot be
          undone.
        </p>
        <Checkbox
          label="I understand"
          checked={understood}
          onChange={(e) => setUnderstood(e.target.checked)}
        />
      </Dialog>
    </div>
  );
}
