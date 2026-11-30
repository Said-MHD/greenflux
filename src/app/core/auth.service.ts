import { Injectable, signal } from '@angular/core';

/** Roles of the GreenFlux portal and the Power BI report each one sees. */
export interface RoleInfo {
  role: string;
  title: string;
  icon: string;
  summary: string;
  reportUrl: string;
}

export interface SessionUser {
  username: string;
  role: string;
}

const TENANT = '604f1a96-cbe8-43f8-abbf-f8eaf5d85730';
const report = (id: string) => `https://app.powerbi.com/reportEmbed?reportId=${id}&autoAuth=true&ctid=${TENANT}`;

export const ROLES: RoleInfo[] = [
  {
    role: 'Maintenance Manager',
    title: 'Maintenance',
    icon: 'feather icon-tool',
    summary: 'Maintenance planning and equipment follow-up (SAP PM).',
    reportUrl: report('9225c6c3-174e-42f2-bd7c-fd9379f2cdd9')
  },
  {
    role: 'Emission Efficiency Engineer',
    title: 'Emissions',
    icon: 'feather icon-cloud',
    summary: 'Emissions monitoring and efficiency indicators.',
    reportUrl: report('e1c3c680-c9c6-4860-8955-e2b6c5968818')
  },
  {
    role: 'Energy Efficiency Engineer',
    title: 'Energy',
    icon: 'feather icon-zap',
    summary: 'Energy consumption and efficiency indicators.',
    reportUrl: report('1b1a4e84-453f-4ca0-ab6a-ca3303fc7777')
  }
];

/**
 * Demonstration accounts (front-end only, no server): the real access control of the
 * reports is done by Power BI itself, which asks for the organisation sign-in.
 */
export const DEMO_ACCOUNTS = [
  { username: 'maintenancemanager@gmail.com', password: '1234', role: 'Maintenance Manager' },
  { username: 'emissionefficiencyengineer@gmail.com', password: '1234', role: 'Emission Efficiency Engineer' },
  { username: 'energyefficiencyengineer@gmail.com', password: '1234', role: 'Energy Efficiency Engineer' }
];

const STORAGE_KEY = 'user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<SessionUser | null>(AuthService.read());

  private static read(): SessionUser | null {
    try {
      const u = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return u && typeof u.role === 'string' && ROLES.some((r) => r.role === u.role) ? { username: u.username, role: u.role } : null;
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return this.user() !== null;
  }

  roleInfo(): RoleInfo | null {
    const u = this.user();
    return u ? ROLES.find((r) => r.role === u.role) ?? null : null;
  }

  /** Returns true when the username / password pair matches a demonstration account. */
  login(username: string, password: string): boolean {
    const account = DEMO_ACCOUNTS.find((a) => a.username === username.trim().toLowerCase() && a.password === password);
    if (!account) return false;
    const u: SessionUser = { username: account.username, role: account.role };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    this.user.set(u);
    return true;
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.user.set(null);
  }
}
