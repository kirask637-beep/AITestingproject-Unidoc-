# UniDoc frontend

UniDoc is a frontend-only school document-sharing demo built with Vue 3, TypeScript, Vue Router, and CSS. It uses local mock data; it does not connect to a backend, database, or file service.

## Run the app

From this folder:

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. To run the TypeScript check and create a production build:

```sh
pnpm build
```

## Demo routes

- Guest: `/`, `/public/documents`, `/public/documents/:id`, `/login`
- Student: `/student/dashboard`, `/student/classes`, `/student/upload`, `/student/documents`, `/student/profile`
- Teacher: `/teacher/dashboard`, `/teacher/classes`, `/teacher/upload`, `/teacher/approvals`, `/teacher/documents`, `/teacher/profile`
- Admin: `/admin/dashboard`, `/admin/users`, `/admin/academic`, `/admin/documents`, `/admin/profile`

The login page is a role preview, not authentication. Forms, approvals, profile changes, user records, academic structure, and notifications only change local page state. File selection creates a browser-only preview; no file is uploaded or stored.

## Project structure

- `src/pages/` contains role and guest pages.
- `src/components/layout/` contains shared dashboard and public layouts.
- `src/components/` contains reusable icons, status badges, and summary cards.
- `src/data/mockData.ts` contains the sample records used by the pages.
- `src/router/` maps URLs to page components.
- `src/styles.css` contains shared responsive styling and design tokens.

For Vue `.vue` TypeScript support, use the Vue (Official) extension in VS Code.
