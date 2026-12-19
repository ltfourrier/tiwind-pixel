import {
  AppBar,
  Button,
  Checkbox,
  CheckboxGroup,
  DateInput,
  Dialog,
  Field,
  Form,
  Heading,
  Icon,
  iconNames,
  Logo,
  Notice,
  ProgressBar,
  SearchDropdown,
  type SearchGroup,
  Sidebar,
  SidebarBlock,
  SidebarItem,
  SidebarSection,
  StandaloneLayout,
  Table,
  Tag,
  TextArea,
  TextInput,
  TextLink,
  TiBox,
} from '@tiwind/pixel';
import { type ReactNode, useState } from 'react';
import { accounts, keys } from '../../data';
import { Specimen } from './Specimen';

export interface ComponentDoc {
  slug: string;
  name: string;
  group: 'Brand' | 'Navigation' | 'Inputs' | 'Forms' | 'Data' | 'Windows' | 'Text';
  summary: string;
  Demo: () => ReactNode;
}

function LogoDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Specimen title="Sizes" code={`<Logo height={16} />\n<Logo height={32} />`}>
        <Logo height={16} />
        <Logo height={32} />
        <Logo height={64} title="Tiwind Pixel" />
      </Specimen>
      <Specimen title="Morph to the cross" code={`<Logo open={open} height={64} />`}>
        <Logo open={open} height={64} />
        <Logo open={open} height={64} easing="spring" />
        <Button onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'}</Button>
      </Specimen>
    </>
  );
}

function TiBoxDemo() {
  return (
    <Specimen title="Menu button" code={`<TiBox controls="sidebar" onToggle={(open) => …} />`}>
      <TiBox />
      <TiBox defaultOpen />
      <TiBox height={32} />
    </Specimen>
  );
}

function IconDemo() {
  return (
    <Specimen title="All icons, 16px, one 1px stroke" code={`<Icon name="inbox" />`}>
      {iconNames.map((name) => (
        <span
          key={name}
          className="pg-stack tp-control"
          style={{ alignItems: 'center', width: 64 }}
        >
          <Icon name={name} />
          {name}
        </span>
      ))}
    </Specimen>
  );
}

const demoGroups: SearchGroup[] = [
  {
    id: 'accounts',
    label: 'Accounts',
    results: accounts.slice(0, 3).map((a) => ({
      id: a.id,
      label: a.name,
      detail: a.email,
      icon: 'account',
      tags: a.disabled ? <Tag>Disabled</Tag> : undefined,
    })),
  },
  {
    id: 'keys',
    label: 'Keys',
    detail: 'line',
    results: keys
      .slice(0, 2)
      .map((k) => ({ id: k.id, label: k.name, detail: k.fingerprint, icon: 'key' })),
  },
];

function AppBarDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Specimen
        title="With a menu and search"
        bare
        code={`<AppBar title="Accounts" menuOpen={open} onMenuToggle={setOpen} />`}
      >
        <div style={{ width: '100%' }}>
          <AppBar title="Accounts" menuOpen={open} onMenuToggle={setOpen} searchShortcut={false} />
        </div>
      </Specimen>
      <Specimen title="Plain logo, no search" bare code={`<AppBar title="Vault" search={false} />`}>
        <div style={{ width: '100%' }}>
          <AppBar title="Vault" search={false} />
        </div>
      </Specimen>
    </>
  );
}

function SidebarDemo() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState('inbox');
  const item = (
    id: string,
    label: string,
    icon: 'inbox' | 'draft' | 'sent' | 'folder' | 'tag' | 'settings',
    count?: number,
  ) => (
    <SidebarItem
      key={id}
      label={label}
      icon={icon}
      count={count}
      selected={selected === id}
      onSelect={() => setSelected(id)}
    />
  );
  return (
    <Specimen
      title="Sections, a block and a footer"
      bare
      code={`<Sidebar open={open}>\n  <SidebarSection title="Mailboxes">\n    <SidebarItem label="Inbox" icon="inbox" count={12} selected />\n  </SidebarSection>\n  <SidebarBlock footer>…</SidebarBlock>\n</Sidebar>`}
    >
      <div className="pg-frame">
        <AppBar
          title="Mail"
          menuOpen={open}
          onMenuToggle={setOpen}
          menuControls="demo-sidebar"
          search={false}
        />
        <div className="pg-frame__body">
          <Sidebar id="demo-sidebar" open={open} label="Mailboxes">
            <SidebarSection title="Mailboxes">
              {item('inbox', 'Inbox', 'inbox', 12)}
              {item('drafts', 'Drafts', 'draft', 2)}
              {item('sent', 'Sent', 'sent')}
            </SidebarSection>
            <SidebarSection title="Labels" defaultCollapsed>
              {item('urgent', 'Urgent', 'tag', 1)}
              {item('later', 'Read later', 'tag')}
            </SidebarSection>
            <SidebarBlock footer>
              <div className="pg-meter tp-control">
                <span id="demo-storage">Storage: 3.2 GB of 15 GB</span>
                <ProgressBar kind="meter" value={3.2} max={15} labelledBy="demo-storage" />
              </div>
            </SidebarBlock>
          </Sidebar>
          <div className="pg-frame__content tp-app-title">{selected}</div>
        </div>
      </div>
    </Specimen>
  );
}

function SearchDropdownDemo() {
  return (
    <>
      <Specimen
        title="Results, drawn open"
        code={`<SearchDropdown results={groups} inline>\n  <TextInput width={176} placeholder="Search everywhere..." />\n</SearchDropdown>`}
      >
        <SearchDropdown results={demoGroups} inline footer="Enter to open, Esc to close">
          <TextInput width={176} defaultValue="an" ariaLabel="Search" />
        </SearchDropdown>
      </Specimen>
      <Specimen title="Searching, failed and empty">
        <SearchDropdown results={demoGroups} loading inline width={260}>
          <TextInput width={176} defaultValue="an" ariaLabel="Search" />
        </SearchDropdown>
        <SearchDropdown results={[]} error="The search service did not answer." inline width={260}>
          <TextInput width={176} defaultValue="an" ariaLabel="Search" />
        </SearchDropdown>
        <SearchDropdown results={[]} inline width={260}>
          <TextInput width={176} defaultValue="zz" ariaLabel="Search" />
        </SearchDropdown>
      </Specimen>
    </>
  );
}

function ButtonDemo() {
  return (
    <>
      <Specimen title="Default" code={`<Button>Cancel</Button>`}>
        <Button>Cancel</Button>
        <Button pressed>Pressed</Button>
        <Button selected>Focused</Button>
        <Button disabled>Disabled</Button>
      </Specimen>
      <Specimen title="Primary" code={`<Button variant="primary">Save</Button>`}>
        <Button variant="primary">Save</Button>
        <Button variant="primary" pressed>
          Pressed
        </Button>
        <Button variant="primary" selected>
          Focused
        </Button>
        <Button variant="primary" disabled>
          Disabled
        </Button>
      </Specimen>
    </>
  );
}

function TextInputDemo() {
  return (
    <Specimen title="Six states, and invalid" code={`<TextInput placeholder="Name..." />`}>
      <div className="pg-stack">
        <TextInput placeholder="Enabled, empty..." />
        <TextInput defaultValue="Enabled, filled" ariaLabel="Filled" />
      </div>
      <div className="pg-stack">
        <TextInput placeholder="Selected, empty..." selected />
        <TextInput defaultValue="Selected, filled" ariaLabel="Selected" selected />
      </div>
      <div className="pg-stack">
        <TextInput ariaLabel="Disabled empty" disabled />
        <TextInput defaultValue="Disabled, filled" ariaLabel="Disabled" disabled />
      </div>
      <div className="pg-stack">
        <TextInput defaultValue="Invalid" ariaLabel="Invalid" invalid />
        <TextInput type="password" defaultValue="hunter2" ariaLabel="Password" />
      </div>
    </Specimen>
  );
}

function TextAreaDemo() {
  return (
    <Specimen title="Text and monospace" code={`<TextArea rows={4} monospace />`}>
      <TextArea placeholder="Notes..." />
      <TextArea
        monospace
        ariaLabel="Public key"
        defaultValue="ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl ana@laptop"
      />
    </Specimen>
  );
}

function DateInputDemo() {
  const [date, setDate] = useState('2027-06-18');
  return (
    <Specimen
      title="Empty, filled and clearable"
      code={`<DateInput value={date} onValueChange={setDate} clearable />`}
    >
      <DateInput ariaLabel="No date" />
      <DateInput value={date} onValueChange={setDate} clearable ariaLabel="Expires" />
      <DateInput defaultValue="2026-12-16" disabled ariaLabel="Disabled" />
    </Specimen>
  );
}

function CheckboxDemo() {
  return (
    <Specimen title="States" code={`<Checkbox label="Read projects" defaultChecked />`}>
      <div className="pg-stack">
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Focused" selected />
      </div>
      <div className="pg-stack">
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled, checked" disabled defaultChecked />
        <Checkbox label="Invalid" invalid />
      </div>
    </Specimen>
  );
}

function FieldDemo() {
  return (
    <Specimen
      title="Label, hint and error"
      code={`<Field label="Name" hint="Shown to others." error={error}>\n  <TextInput />\n</Field>`}
    >
      <div style={{ width: 240 }}>
        <Field label="Display name" hint="Shown to other people in the console.">
          <TextInput placeholder="Ana Ruiz" />
        </Field>
      </div>
      <div style={{ width: 240 }}>
        <Field label="Email" error="Enter an address like name@example.com.">
          <TextInput defaultValue="ana@" />
        </Field>
      </div>
    </Specimen>
  );
}

function CheckboxGroupDemo() {
  return (
    <Specimen
      title="Permissions"
      code={`<CheckboxGroup label="Permissions">\n  <Checkbox label="Read projects" />\n</CheckboxGroup>`}
    >
      <CheckboxGroup label="Permissions" hint="Agents should get the least they need.">
        <Checkbox label="Read projects" defaultChecked />
        <Checkbox label="Change projects" />
        <Checkbox label="Deploy to production" />
      </CheckboxGroup>
      <CheckboxGroup label="Notifications" error="Choose at least one.">
        <Checkbox label="Email" />
        <Checkbox label="Chat" />
      </CheckboxGroup>
    </Specimen>
  );
}

function FormDemo() {
  const [sent, setSent] = useState(false);
  return (
    <Specimen
      title="Fields and actions"
      code={`<Form actions={<><Button>Cancel</Button><Button variant="primary" type="submit">Save</Button></>}>…</Form>`}
    >
      <div style={{ width: 320 }}>
        <Form
          label="New key"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          actions={
            <>
              <Button onClick={() => setSent(false)}>Reset</Button>
              <Button variant="primary" type="submit">
                Create key
              </Button>
            </>
          }
        >
          {sent ? <Notice kind="success">Key created.</Notice> : null}
          <Field label="Name">
            <TextInput placeholder="Laptop" />
          </Field>
          <Field label="Public key" hint="Paste the contents of id_ed25519.pub.">
            <TextArea monospace rows={3} />
          </Field>
          <Field label="Expires">
            <DateInput clearable />
          </Field>
        </Form>
      </div>
    </Specimen>
  );
}

function TableDemo() {
  return (
    <Specimen
      title="Keys"
      bare
      code={`<Table columns={columns} rows={keys} onRowOpen={open} isInactive={(k) => k.revoked} />`}
    >
      <div style={{ width: '100%', padding: 16 }}>
        <Table
          label="Keys"
          rows={keys}
          rowKey={(k) => k.id}
          rowHref={(k) => `#${k.id}`}
          isInactive={(k) => k.revoked}
          columns={[
            { key: 'name', header: 'Name', width: 140, link: true },
            { key: 'fingerprint', header: 'Fingerprint', mono: true },
            { key: 'expires', header: 'Expires', width: 96, render: (k) => k.expires || 'Never' },
            {
              key: 'state',
              header: 'State',
              width: 88,
              render: (k) => (k.revoked ? <Tag tone="attention">Revoked</Tag> : <Tag>Active</Tag>),
            },
          ]}
        />
      </div>
    </Specimen>
  );
}

function TagDemo() {
  return (
    <Specimen title="Tones" code={`<Tag>Agent</Tag>\n<Tag tone="attention">Disabled</Tag>`}>
      <Tag>Agent</Tag>
      <Tag>Owner</Tag>
      <Tag tone="attention">Disabled</Tag>
      <Tag tone="attention">Revoked</Tag>
    </Specimen>
  );
}

function ProgressBarDemo() {
  const [value, setValue] = useState(40);
  return (
    <Specimen title="Progress and meter" code={`<ProgressBar value={40} label="Upload" />`}>
      <div className="pg-stack" style={{ width: 224 }}>
        <ProgressBar value={value} label="Upload" />
        <div className="pg-row">
          <Button onClick={() => setValue(Math.max(0, value - 10))}>Less</Button>
          <Button onClick={() => setValue(Math.min(100, value + 10))}>More</Button>
        </div>
      </div>
      <div className="pg-meter tp-control" style={{ width: 224 }}>
        <span id="pg-meter-label">Storage: 14.1 GB of 15 GB</span>
        <ProgressBar kind="meter" value={14.1} max={15} labelledBy="pg-meter-label" />
      </div>
    </Specimen>
  );
}

function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [ack, setAck] = useState(false);
  const dialog = (inline: boolean) => (
    <Dialog
      inline={inline}
      open={inline || open}
      onClose={() => setOpen(false)}
      title="Revoke this key?"
      actions={
        <>
          <Button autoFocus onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={!ack} onClick={() => setOpen(false)}>
            Revoke
          </Button>
        </>
      }
    >
      <p>Scripts and agents that use “CI runner” stop working at once.</p>
      <Checkbox label="I understand" checked={ack} onChange={(e) => setAck(e.target.checked)} />
    </Dialog>
  );
  return (
    <>
      <Specimen
        title="Modal"
        code={`<Dialog open={open} onClose={close} title="Revoke this key?" actions={…}>…</Dialog>`}
      >
        <Button onClick={() => setOpen(true)}>Revoke key...</Button>
        {dialog(false)}
      </Specimen>
      <Specimen title="Drawn in place">{dialog(true)}</Specimen>
    </>
  );
}

function NoticeDemo() {
  return (
    <Specimen title="Kinds" code={`<Notice kind="error" title="The key was not saved.">…</Notice>`}>
      <div className="pg-stack" style={{ width: 420, alignItems: 'stretch' }}>
        <Notice title="Keys let scripts and agents act as this account.">
          Treat them like passwords.
        </Notice>
        <Notice kind="error" title="The key was not saved.">
          That public key is already in use.
        </Notice>
        <Notice kind="success" action={<Button>Copy</Button>}>
          Key created. Copy it now: it is shown once.
        </Notice>
      </div>
    </Specimen>
  );
}

function StandaloneLayoutDemo() {
  return (
    <Specimen
      title="Sign-in screen"
      bare
      code={`<StandaloneLayout appTitle="Console" title="Sign in">…</StandaloneLayout>`}
    >
      <div style={{ width: '100%', height: 360 }}>
        <StandaloneLayout appTitle="Console" title="Sign in">
          <Form
            actions={
              <Button variant="primary" type="submit">
                Sign in
              </Button>
            }
            onSubmit={(e) => e.preventDefault()}
          >
            <Field label="Email">
              <TextInput type="email" />
            </Field>
            <Field label="Password">
              <TextInput type="password" />
            </Field>
          </Form>
        </StandaloneLayout>
      </div>
    </Specimen>
  );
}

function HeadingDemo() {
  return (
    <Specimen
      title="Levels"
      code={`<Heading>Accounts</Heading>\n<Heading level={2}>Permissions</Heading>`}
    >
      <div className="pg-stack" style={{ width: 360, alignItems: 'stretch', gap: 16 }}>
        <Heading>Accounts</Heading>
        <Heading level={2}>Permissions</Heading>
        <p className="tp-body" style={{ margin: 0 }}>
          Keys let scripts and agents act as this account.
        </p>
        <span className="tp-code">ssh-ed25519 AAAAC3Nza</span>
      </div>
    </Specimen>
  );
}

function TextLinkDemo() {
  return (
    <Specimen
      title="Link and button"
      code={`<TextLink href="/keys">Keys</TextLink>\n<TextLink onClick={revoke}>Revoke</TextLink>`}
    >
      <p className="tp-body" style={{ margin: 0 }}>
        Read <TextLink href="#keys">how keys work</TextLink> before you create one.
      </p>
      <TextLink onClick={() => {}}>Revoke</TextLink>
      <TextLink disabled>Revoked</TextLink>
    </Specimen>
  );
}

export const componentDocs: ComponentDoc[] = [
  {
    slug: 'logo',
    name: 'Logo',
    group: 'Brand',
    summary: 'The Ti mark, a black T and a blue i on a 12 × 16 grid. Open, it morphs into a cross.',
    Demo: LogoDemo,
  },
  {
    slug: 'tibox',
    name: 'TiBox',
    group: 'Brand',
    summary:
      'The Ti mark as the menu button that opens the sidebar. It turns into a cross while the sidebar is open.',
    Demo: TiBoxDemo,
  },
  {
    slug: 'icon',
    name: 'Icon',
    group: 'Brand',
    summary:
      '16 × 16 icons, one 1px stroke on whole pixels, in the colour of the text beside them.',
    Demo: IconDemo,
  },
  {
    slug: 'app-bar',
    name: 'AppBar',
    group: 'Navigation',
    summary: 'The 32px application bar: Ti mark, title and a 176px search field.',
    Demo: AppBarDemo,
  },
  {
    slug: 'sidebar',
    name: 'Sidebar',
    group: 'Navigation',
    summary:
      'The 240px navigation column the TiBox opens. It pushes the content aside instead of covering it.',
    Demo: SidebarDemo,
  },
  {
    slug: 'search-dropdown',
    name: 'SearchDropdown',
    group: 'Navigation',
    summary:
      'The results panel under the search field. The app searches; the panel shows groups the arrow keys walk.',
    Demo: SearchDropdownDemo,
  },
  {
    slug: 'button',
    name: 'Button',
    group: 'Inputs',
    summary:
      'A 24px button in two variants. One primary button per view; labels start with a verb.',
    Demo: ButtonDemo,
  },
  {
    slug: 'text-input',
    name: 'TextInput',
    group: 'Inputs',
    summary: 'The 24px text box: enabled, selected and disabled, each empty or filled.',
    Demo: TextInputDemo,
  },
  {
    slug: 'text-area',
    name: 'TextArea',
    group: 'Inputs',
    summary: 'The text box over several fixed rows. Monospace sets it in the code style for keys.',
    Demo: TextAreaDemo,
  },
  {
    slug: 'date-input',
    name: 'DateInput',
    group: 'Inputs',
    summary: 'A day with no time. Empty means no date; clearable adds a Clear button.',
    Demo: DateInputDemo,
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    group: 'Inputs',
    summary: 'A 16px box with its label beside it.',
    Demo: CheckboxDemo,
  },
  {
    slug: 'field',
    name: 'Field',
    group: 'Forms',
    summary: 'A label above one control, and a hint and an error line below it.',
    Demo: FieldDemo,
  },
  {
    slug: 'checkbox-group',
    name: 'CheckboxGroup',
    group: 'Forms',
    summary: 'Several checkboxes under one label, such as a list of permissions.',
    Demo: CheckboxGroupDemo,
  },
  {
    slug: 'form',
    name: 'Form',
    group: 'Forms',
    summary: 'Fields stacked 16px apart, ending with right-aligned buttons, the primary one last.',
    Demo: FormDemo,
  },
  {
    slug: 'table',
    name: 'Table',
    group: 'Data',
    summary: 'Records in 24px rows. A whole row opens through the link in one cell.',
    Demo: TableDemo,
  },
  {
    slug: 'tag',
    name: 'Tag',
    group: 'Data',
    summary:
      'A one- or two-word state that cannot be clicked: outlined for facts, filled for limits.',
    Demo: TagDemo,
  },
  {
    slug: 'progress-bar',
    name: 'ProgressBar',
    group: 'Data',
    summary: 'An 8px bar for a task under way or, as a meter, an amount against a limit.',
    Demo: ProgressBarDemo,
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    group: 'Windows',
    summary: 'A modal window that asks for a decision. Cancel comes first and gets focus.',
    Demo: DialogDemo,
  },
  {
    slug: 'notice',
    name: 'Notice',
    group: 'Windows',
    summary: 'A message box above a form or a screen: info, error or success.',
    Demo: NoticeDemo,
  },
  {
    slug: 'standalone-layout',
    name: 'StandaloneLayout',
    group: 'Windows',
    summary: 'The frame of the screens before sign-in: the bar and one centred window.',
    Demo: StandaloneLayoutDemo,
  },
  {
    slug: 'heading',
    name: 'Heading',
    group: 'Text',
    summary: 'Screen titles and section headings over the hairline.',
    Demo: HeadingDemo,
  },
  {
    slug: 'text-link',
    name: 'TextLink',
    group: 'Text',
    summary: 'An underlined link in the accent colour, or a button that looks like one.',
    Demo: TextLinkDemo,
  },
];

export const componentGroups: ComponentDoc['group'][] = [
  'Brand',
  'Navigation',
  'Inputs',
  'Forms',
  'Data',
  'Windows',
  'Text',
];
