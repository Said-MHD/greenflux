# Green Flux

**SAP MM / PM portal with role-based Power BI reports** — maintenance, emissions and energy.
Developed by **Saïd Mhamdi** · [said-mhd.github.io](https://said-mhd.github.io) · Live demo: **https://said-mhd.github.io/greenflux/**

> 🇫🇷 Portail du projet SAP MM/PM « Green Flux » : chaque rôle se connecte et consulte son propre rapport Power BI (maintenance, émissions, énergie).

## What it does
Green Flux supports a SAP MM/PM project focused on sustainable inventory management (Materials Management), maintenance planning (Plant Maintenance) and environmental performance.

| Role | Report |
|---|---|
| Maintenance Manager | Maintenance planning and equipment follow-up (SAP PM) |
| Emission Efficiency Engineer | Emissions monitoring and efficiency indicators |
| Energy Efficiency Engineer | Energy consumption and efficiency indicators |

- **Home page** open to everyone: the project and the three roles.
- **Sign in** with a role; the **My report** page is protected (route guard) and shows the Power BI report of that role in a responsive frame.
- The session is kept after a reload; signing out closes the report again.

## Demonstration accounts
Front-end only (no server). Password: `1234`.
- `maintenancemanager@gmail.com`
- `emissionefficiencyengineer@gmail.com`
- `energyefficiencyengineer@gmail.com`

On the sign-in page, click an account to fill in the form.
**Security:** these accounts only choose which report is displayed. Access to the data itself is controlled by **Power BI**, which asks for the organisation's sign-in before showing a report.

## Run it
```bash
npm ci --legacy-peer-deps
npx ng serve            # http://localhost:4200
npx ng build            # production build in dist/
```
Real browser test (22 checks: home, guard, the 3 roles and their reports, sign out, mobile):
```bash
npx ng build && node e2e/portal.mjs dist
```

## Structure
```
src/app/core/auth.service.ts   roles, report addresses, demonstration accounts, session
src/app/core/auth.guard.ts     protected pages and sign-in redirection
src/app/greenflux/home/        home page
src/app/greenflux/report/      Power BI report of the signed-in role
src/app/demo/pages/authentication/  sign-in page
src/app/theme/                 layout (menu, top bar, footer)
e2e/portal.mjs                 browser test
```
Hash URLs (`#/report`) are used so the app works on GitHub Pages without server rewrites; each push to `main` publishes it (GitHub Actions).

## Stack
Angular 19 · Bootstrap 5 · Power BI Embedded (secure embed) · GitHub Pages

## Credits and licence
Built on the free **Datta Able** Angular template by CodedThemes (MIT). Green Flux code: MIT © 2025-2026 Saïd Mhamdi.