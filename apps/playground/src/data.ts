/** Made-up records for the example console. Nothing here leaves the browser. */

export type Role = 'Owner' | 'Admin' | 'Member' | 'Agent';

export interface Account {
  id: string;
  name: string;
  email: string;
  role: Role;
  disabled: boolean;
  lastSeen: string;
  permissions: string[];
}

export interface AccessKey {
  id: string;
  accountId: string;
  name: string;
  fingerprint: string;
  created: string;
  expires: string;
  revoked: boolean;
}

export const PERMISSIONS: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'read', label: 'Read projects' },
  { id: 'write', label: 'Change projects' },
  { id: 'deploy', label: 'Deploy to production' },
  { id: 'billing', label: 'Manage billing' },
  { id: 'accounts', label: 'Manage accounts' },
];

export const accounts: Account[] = [
  {
    id: 'ana',
    name: 'Ana Ruiz',
    email: 'ana@example.com',
    role: 'Owner',
    disabled: false,
    lastSeen: '2026-12-15',
    permissions: ['read', 'write', 'deploy', 'billing', 'accounts'],
  },
  {
    id: 'anouk',
    name: 'Anouk Peeters',
    email: 'anouk@example.com',
    role: 'Admin',
    disabled: false,
    lastSeen: '2026-12-14',
    permissions: ['read', 'write', 'deploy', 'accounts'],
  },
  {
    id: 'kofi',
    name: 'Kofi Mensah',
    email: 'kofi@example.com',
    role: 'Member',
    disabled: false,
    lastSeen: '2026-12-11',
    permissions: ['read', 'write'],
  },
  {
    id: 'mei',
    name: 'Mei Tanaka',
    email: 'mei@example.com',
    role: 'Member',
    disabled: true,
    lastSeen: '2026-09-30',
    permissions: ['read'],
  },
  {
    id: 'deploy-bot',
    name: 'deploy-bot',
    email: 'deploy-bot@agents.example.com',
    role: 'Agent',
    disabled: false,
    lastSeen: '2026-12-16',
    permissions: ['read', 'deploy'],
  },
  {
    id: 'sven',
    name: 'Sven Lindqvist',
    email: 'sven@example.com',
    role: 'Member',
    disabled: false,
    lastSeen: '2026-12-02',
    permissions: ['read'],
  },
];

export const keys: AccessKey[] = [
  {
    id: 'k1',
    accountId: 'ana',
    name: 'Laptop',
    fingerprint: 'SHA256:3vR9yJ2kQx7mN0pLw4tE8sAa1cBdFgHi',
    created: '2026-03-02',
    expires: '',
    revoked: false,
  },
  {
    id: 'k2',
    accountId: 'ana',
    name: 'CI runner',
    fingerprint: 'SHA256:Zq81mPx0LrT5vYc2NwKe9uHs6dGfJaBo',
    created: '2026-06-18',
    expires: '2027-06-18',
    revoked: false,
  },
  {
    id: 'k3',
    accountId: 'ana',
    name: 'Old desktop',
    fingerprint: 'SHA256:Ht4cW7nQb2LsX9kVr0PmY5eJa8uDgFzi',
    created: '2025-01-11',
    expires: '2026-01-11',
    revoked: true,
  },
  {
    id: 'k4',
    accountId: 'deploy-bot',
    name: 'Production deploys',
    fingerprint: 'SHA256:Pn6xR1vLk8cYw3TqZ0bMs7aEj2uHdGfo',
    created: '2026-11-20',
    expires: '2027-02-20',
    revoked: false,
  },
];

export function findAccount(id: string | undefined): Account | undefined {
  return accounts.find((a) => a.id === id);
}

export function keysOf(accountId: string): AccessKey[] {
  return keys.filter((k) => k.accountId === accountId);
}
