# PATCHY Frontend

Web app for the PATCHY amblyopia treatment platform. One app with four role-based spaces: Doctor, Parent, Child and Admin.

## Tech stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 4
- Recharts (charts), Motion (animations), Sonner (toasts), Lucide (icons)
- MediaPipe Face Landmarker (loaded from CDN) for in-browser face and patch detection

## Project structure

```
frontend/
├── index.html
├── vite.config.ts
└── src/
    ├── main.tsx / App.tsx        # app entry, auth state, navigation
    ├── pages/
    │   ├── auth/                 # login, register, forgot password
    │   ├── doctor/               # doctor screens
    │   ├── parent/               # parent screens
    │   ├── child/                # child screens (quest, rewards, Pip, games)
    │   ├── admin/                # admin screens
    │   └── shared/               # screens reused across roles
    ├── components/
    │   ├── ui/                   # Button, Card, Badge, Stat, DataTable, ...
    │   ├── layout/               # AppLayout, Header, Sidebar
    │   ├── data/                 # forms and selectors (PlanForm, ChildPicker, ...)
    │   ├── feedback/             # Async states, loader, error card
    │   ├── camera/               # camera preview
    │   ├── companion/            # Pip chat, settings, help
    │   └── brand/                # logo, mascot
    ├── routes/                   # role/screen dispatch + guards (screens.ts, AppRouter.tsx)
    ├── services/                 # API client (http.ts) + one module per feature
    ├── hooks/                    # useLoad, useCameraMonitor, useRoleSwitch, ...
    ├── context/                  # Auth, Nav, Unread contexts
    ├── lib/                      # utils, constants, nav-config, token storage
    ├── types/                    # shared types
    └── styles/index.css          # Tailwind theme and PATCHY palette
```

## Prerequisites

- Node.js 18+ and npm
- The backend running on `http://localhost:8080` (see `backend/README.md`)

## Run

```bash
cd frontend
npm install
npm run dev
```

App: `http://127.0.0.1:5173/`

Other scripts:

```bash
npm run build      # production build to dist/
npm run preview    # preview the build
```

## Configuration

- In development Vite proxies `/api` to the backend. Default target is `http://localhost:8080`; override with the `API_URL` environment variable.
- To call the API directly, set `VITE_API_URL` (default `/api`).
- Camera access requires `https` or `localhost`.

## Roles and screens

Navigation per role is defined in `src/lib/nav-config.ts`, and screens are mapped in `src/routes/screens.ts`.

| Role | Main screens |
|---|---|
| Doctor | Clinical overview, children, treatment plans, sessions, progress, AI reports, measurements, vision monitor, prescription OCR, clinical copilot, messages |
| Parent | Today, child profile, treatment plan, sessions, progress and reports, prescription scan, parent guide, Pip settings, messages |
| Child | My adventure, today's quest (game), Pip, game galaxy, rewards, my journey, quest history, help |
| Admin | Command center, accounts, game library, AI services, AI governance (audit), support desk |

Parents can switch to the child view from the header (the app signs in with the child's code and returns to the parent token when switching back). Children sign in with a personal code only.

## Camera monitoring

`src/hooks/useCameraMonitor.ts` runs entirely in the browser:

- Face presence and attention indicator (percentage of recent samples with a face).
- Patch detection by comparing texture between the two eye regions (tunable in `src/lib/constants.ts` under `CAMERA_TUNING`).
- Falls back to the browser `FaceDetector` API, then to manual patch confirmation, if the MediaPipe model cannot load.
- During the child's quest the game locks when the patch is off, the face is out of frame, or the camera fails.
- Only session scores are sent to the backend. No video is recorded or uploaded.

The MediaPipe bundle and model are fetched from jsDelivr and Google Storage, so an internet connection is needed for automatic patch detection.

## Demo login

Use the demo buttons on the login page (Parent, Doctor, Admin) or sign in with:

| Role | Email | Password |
|---|---|---|
| Doctor | `doctor@patchy.health` | `Patchy@123` |
| Parent | `parent@patchy.health` | `Patchy@123` |
| Admin | `admin@patchy.health` | `Patchy@123` |
| Child | code `123456` | |

## Notes

- Screens labeled "Simulated AI" (prescription OCR, parent/doctor assistant, AI report) use the backend's rule-based simulation.
- Pip companion chat and settings are front-end only for now (no backend).
- Auth token is stored in `localStorage` under `patchy_token`.
- More details on the code layout are in `src/README.md`.
