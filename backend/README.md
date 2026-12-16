# PATCHY Backend (API)

REST API for the PATCHY amblyopia treatment platform. Handles authentication, role-based access, treatment plans, sessions, messaging, notifications, rewards, support and admin operations.

## Tech stack

- .NET 8 (ASP.NET Core Web API)
- Entity Framework Core 8 + SQL Server
- JWT Bearer authentication
- Swagger (Swashbuckle)

## Project structure

```
backend/
├── Controllers/
│   ├── AuthController.cs                  # register, login, child login, reset password, profile
│   ├── ChildrenController.cs              # children, doctor linking, measurements, progress
│   ├── PlansController.cs                 # treatment plans (doctor)
│   ├── SessionsController.cs              # today's session, start, complete, extra sessions
│   ├── CommunicationController.cs         # messages, notifications, support tickets
│   ├── GamesAdminController.cs            # game library + admin (accounts, AI services, audit)
│   └── AiRewardsDashboardController.cs    # AI endpoints, rewards, role-based dashboard
├── Data/
│   ├── PatchyDb.cs                        # DbContext
│   └── DbSeeder.cs                        # demo data
├── Models/Entities.cs                     # all entities
├── Services/
│   ├── Security.cs                        # password hashing, JWT, access rules, adherence stats
│   └── MissedSessionsJob.cs               # hourly background job
├── Program.cs
├── appsettings.json
└── Patchy.Api.csproj
```

## Prerequisites

- .NET 8 SDK
- SQL Server Express (instance `SQLEXPRESS`)

## Run

```powershell
cd backend
dotnet restore
dotnet run --urls http://127.0.0.1:8080
```

- Swagger UI: `http://127.0.0.1:8080/swagger`
- Health check: `http://127.0.0.1:8080/api/health`

On first start the database `LazyEya` is created automatically (`EnsureCreated`) and seeded with demo data.

## Configuration (`appsettings.json`)

| Key | Description |
|---|---|
| `ConnectionStrings:Default` | SQL Server connection string (default `.\SQLEXPRESS`, database `LazyEya`) |
| `Jwt:Key` | Signing key, at least 32 characters. **Change it before deploying** |
| `Jwt:Issuer` | Token issuer/audience |
| `Jwt:ExpiresMinutes` | Token lifetime (default 480) |
| `Cors:Origins` | Allowed frontend origins (default `http://localhost:5173`) |
| `Email:ExposeCodeInResponse` | Dev only. Returns verification codes / temp passwords in the response. Set to `false` in production |

## Demo accounts

All passwords: `Patchy@123`

| Role | Email / code |
|---|---|
| Admin | `admin@patchy.health` |
| Doctor | `doctor@patchy.health` (doctor code `DR2048`) |
| Parent | `parent@patchy.health`, `noor@patchy.health`, `hala@patchy.health` |
| Child | sign in with code `123456` (Lina Haddad) |

## Roles and access

| Role | Access |
|---|---|
| Admin | Accounts, game library, AI service health, support desk, audit log |
| Doctor | Only children linked to their doctor code: plans, measurements, sessions, messages |
| Parent | Only their own children: add child, link/unlink doctor, sessions, rewards, messages |
| Child | Only their own data, through a personal login code |

Access is enforced in `Services/Security.cs` (`Access.GetChild`, `Access.Visible`).

## API overview

| Route | Purpose |
|---|---|
| `POST /api/auth/send-code`, `register`, `login`, `child-login`, `reset-password`, `change-password`; `GET/PUT /api/auth/me` | Authentication and profile |
| `/api/children` | List, details, create, update, delete, `link-doctor`, `doctor` (unlink), `login-code`, `measurements`, `progress` |
| `/api/plans` | List, details, create, update, `complete` (doctor creates/edits) |
| `/api/sessions` | List, details, `today`, `start`, `complete`, `extra` |
| `/api/messages` | `conversations`, thread per child, send, mark read |
| `/api/notifications` | List, mark read, `read-all` |
| `/api/support` | Tickets: list, details, create, status (admin) |
| `/api/games` | Game library (admin manages) |
| `/api/rewards` | Points, level, streak, badges, redeem |
| `/api/dashboard` | Role-specific dashboard data |
| `/api/ai` | `ocr`, `assistant`, `report/{childId}` |
| `/api/admin` | `accounts`, `invite`, `ai-services`, `audit` |

## Business rules

- **Adherence** = completed sessions / sessions due (planned, up to today, extras excluded).
- **Follow-up status**: `OnTrack` (>= 80%), `NeedsReview` (60-79%), `AtRisk` (< 60%).
- **Missed sessions**: `MissedSessionsJob` runs hourly, marks unfinished past sessions as `Missed`, recalculates follow-up status and notifies parent and doctor.
- **Creating a plan** closes the child's previous active plan and generates one session per day (max 180 days).
- **Session completion** stores only scores (duration, score, attention average, face-lost count, patch confirmation). Raw video is never sent to the server.
- **Rewards**: finishing a session earns points (20 + score/2, +10 if patch confirmed).
- Doctors are notified when a session is unfinished or the face was lost 6+ times.

## Notes

- The AI endpoints (`/api/ai/*`) are simulated: rule-based on the child's real data, and the responses are flagged `Simulated`. Replace the bodies with a real model/OCR provider; the contract can stay the same.
- Camera/patch detection runs in the browser (see the frontend README).
- AI service "Check now" in the admin panel is a simulated probe.
- Replace the dev email logging in `AuthController.SendCode` with a real provider (SMTP / SendGrid) before production.
