import {
  AppBar,
  type IconName,
  ProgressBar,
  type SearchGroup,
  type SearchResult,
  Sidebar,
  SidebarBlock,
  SidebarItem,
  SidebarSection,
} from '@tiwind/pixel';
import { useMemo, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router';
import { accounts } from './data';
import { AccountPage } from './pages/app/AccountPage';
import { AccountsPage } from './pages/app/AccountsPage';
import { ExampleScreen } from './pages/app/ExampleScreen';
import { OverviewPage } from './pages/app/OverviewPage';
import { SettingsPage } from './pages/app/SettingsPage';
import { SignInPage } from './pages/app/SignInPage';
import { ComponentPage } from './pages/components/ComponentPage';
import { componentDocs, componentGroups } from './pages/components/registry';
import { HomePage } from './pages/HomePage';
import { TokensPage } from './pages/TokensPage';

interface Screen {
  path: string;
  label: string;
  icon: IconName;
}

const screens: Screen[] = [
  { path: '/example', label: 'Overview', icon: 'home' },
  { path: '/example/accounts', label: 'Accounts', icon: 'accounts' },
  { path: '/example/settings', label: 'Settings', icon: 'settings' },
  { path: '/example/sign-in', label: 'Sign-in screen', icon: 'key' },
];

export function App() {
  const location = useLocation();
  // The sign-in screen stands alone, without the application frame.
  if (location.pathname === '/example/sign-in') return <SignInPage />;
  return <Shell />;
}

function Shell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(true);
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<SearchResult[]>([]);

  const go = (path: string, result?: SearchResult) => {
    navigate(path);
    setQuery('');
    if (result) setRecent((all) => [result, ...all.filter((r) => r.id !== result.id)].slice(0, 5));
  };

  // The app does the searching; the AppBar's panel only shows the groups.
  // biome-ignore lint/correctness/useExhaustiveDependencies: go only uses navigate and setters, which are stable.
  const results = useMemo<SearchGroup[] | null>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    const match = (...texts: string[]) => texts.some((t) => t.toLowerCase().includes(q));
    const result = (
      id: string,
      path: string,
      rest: Omit<SearchResult, 'id' | 'href'>,
    ): SearchResult => {
      const r: SearchResult = { id, href: path, ...rest };
      r.onSelect = () => go(path, { ...r, onSelect: () => go(path) });
      return r;
    };
    return [
      {
        id: 'screens',
        label: 'Example screens',
        results: screens
          .filter((s) => match(s.label))
          .map((s) => result(`screen:${s.path}`, s.path, { label: s.label, icon: s.icon })),
      },
      {
        id: 'accounts',
        label: 'Example accounts',
        results: accounts
          .filter((a) => match(a.name, a.email))
          .map((a) =>
            result(`account:${a.id}`, `/example/accounts/${a.id}`, {
              label: a.name,
              detail: a.email,
              icon: a.role === 'Agent' ? 'key' : 'account',
            }),
          ),
      },
      {
        id: 'components',
        label: 'Components',
        detail: 'line',
        results: componentDocs
          .filter((d) => match(d.name))
          .map((d) =>
            result(`component:${d.slug}`, `/components/${d.slug}`, {
              label: d.name,
              detail: d.summary,
              icon: 'folder',
            }),
          ),
      },
    ];
  }, [query]);

  const item = (path: string, label: string, icon: IconName) => (
    <SidebarItem
      key={path}
      label={label}
      icon={icon}
      href={path}
      selected={path === '/' || path === '/example' ? pathname === path : pathname.startsWith(path)}
      onSelect={(event) => {
        event.preventDefault();
        navigate(path);
      }}
    />
  );

  return (
    <div className="pg-shell">
      <AppBar
        title="Tiwind Pixel"
        menuOpen={menuOpen}
        onMenuToggle={setMenuOpen}
        menuControls="pg-sidebar"
        searchValue={query}
        onSearchChange={(e) => setQuery(e.target.value)}
        searchResults={results}
        searchRecent={
          recent.length ? [{ id: 'recent', label: 'Recent', results: recent }] : undefined
        }
        searchFooter="Enter to open, Esc to close"
      />
      <div className="pg-shell__body">
        <Sidebar id="pg-sidebar" open={menuOpen} label="Playground">
          <SidebarSection title="Playground">{item('/', 'Home', 'home')}</SidebarSection>
          <SidebarSection title="Example app">
            {screens.map((s) => item(s.path, s.label, s.icon))}
          </SidebarSection>
          <SidebarSection title="Foundations">{item('/tokens', 'Tokens', 'tag')}</SidebarSection>
          {componentGroups.map((group) => (
            <SidebarSection key={group} title={group} defaultCollapsed={group !== 'Navigation'}>
              {componentDocs
                .filter((d) => d.group === group)
                .map((d) => item(`/components/${d.slug}`, d.name, 'draft'))}
            </SidebarSection>
          ))}
          <SidebarBlock footer>
            <div className="pg-meter tp-control">
              <span id="pg-components-count">{componentDocs.length} component pages</span>
              <ProgressBar
                kind="meter"
                value={componentDocs.length}
                max={componentDocs.length}
                labelledBy="pg-components-count"
              />
            </div>
          </SidebarBlock>
        </Sidebar>
        <main className="pg-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/example"
              element={
                <ExampleScreen>
                  <OverviewPage />
                </ExampleScreen>
              }
            />
            <Route
              path="/example/accounts"
              element={
                <ExampleScreen>
                  <AccountsPage />
                </ExampleScreen>
              }
            />
            <Route
              path="/example/accounts/:id"
              element={
                <ExampleScreen>
                  <AccountPage />
                </ExampleScreen>
              }
            />
            <Route
              path="/example/settings"
              element={
                <ExampleScreen>
                  <SettingsPage />
                </ExampleScreen>
              }
            />
            <Route path="/tokens" element={<TokensPage />} />
            <Route path="/components/:slug" element={<ComponentPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
