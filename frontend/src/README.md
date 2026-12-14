# Frontend structure

## Application flow

`main.tsx` loads the styles and mounts `App.tsx`. The app coordinates the
authenticated workspace and composes the authentication, navigation, and unread
contexts. `routes/AppRouter.tsx` dispatches role/screen pairs from
`routes/screens.ts`. Auth and role access are enforced by the route guards.

## Folders

- `types/` — shared API and UI data shapes, exported from `index.ts`.
- `lib/` — formatting utilities, token storage, API/CV constants, and role
  navigation configuration.
- `services/` — the HTTP client plus feature-specific API modules.
- `hooks/` — data loading, mutations, camera monitoring, role switching, and
  role-scoped data helpers.
- `context/` — authentication, navigation, and unread-notification state.
- `components/ui/` — reusable visual primitives.
- `components/feedback/` — async states, loading indicators, and error cards.
- `components/brand/` — PATCHY logo and mascot.
- `components/layout/` — authenticated app layout, header, and sidebar.
- `components/camera/` — camera monitoring UI.
- `components/companion/` — reusable Pip chat, settings, and help UI.
- `components/data/` — child selectors, forms, and other data-entry UI.
- `pages/` — complete screens grouped by auth flow and user role; reusable
  screen implementations used by multiple roles live in `shared/`.
- `routes/` — role/screen dispatch and route guards.
- `styles/index.css` — the consolidated application styles.

## Adding a screen

1. Add the page under its owning role folder or `pages/shared/` when the screen
   is reused.
2. Put reusable UI in the appropriate `components/` group, data fetching in a
   feature service, and shared behavior in a hook.
3. Add the screen ID and title to `lib/nav-config.ts`, then map the role/screen
   pair in `routes/screens.ts`.
