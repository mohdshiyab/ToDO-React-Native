# TaskFlow

**Plan better. Finish faster.**

A production-shaped Android task management app built with React Native CLI (TypeScript) and a Node.js/Express/MongoDB backend, built for a technical assignment.

## Features

**Core**
- Register / log in / persistent session / logout
- Create, edit, delete, and complete tasks
- Task title, description, scheduled date/time, deadline, priority
- Every task is scoped to its owner — no user can ever see or modify another user's tasks

**Bonus**
- Categories and tags
- Search (title, description, category, tags)
- Filters: All / Today / Completed / Overdue
- Smart composite sorting (priority + deadline urgency + overdue bonus)
- Dashboard statistics (total, completed, overdue, high-priority, completion %)
- Pull-to-refresh, optimistic task completion, confirm-before-delete
- Loading / empty / error states throughout

## Tech Stack

**Mobile:** React Native CLI, TypeScript, React Navigation, Zustand, Axios, AsyncStorage
**Backend:** Node.js, Express, TypeScript, MongoDB, Mongoose, JWT, bcrypt, Zod, Helmet
**Testing:** Jest (both projects)

## Architecture

```
React Native (TypeScript)
        │  REST + JWT Bearer
        ▼
Express API  →  Routes → Controllers → Services → Models
        │
        ▼
     MongoDB
```

Business logic never lives in route handlers or React screens — it's isolated in `services/` (backend) and `store/` (mobile), which keeps each layer independently testable.

## Project Structure

```
taskflow/
├── server/      Node.js + Express + MongoDB API
│   └── src/{config,controllers,models,routes,middleware,validators,services,types,utils}
└── mobile/      React Native CLI app
    └── src/{components,screens,navigation,store,services,theme,types,utils,constants}
```

## Authentication Flow

**Register:** validate → check duplicate email → bcrypt hash → create user → sign JWT → return token
**Login:** validate → find user → `bcrypt.compare` → sign JWT → return token
**Session persistence:** token stored in AsyncStorage; on app start, `RootNavigator` calls `restoreSession()`, which validates the token against `GET /api/auth/me`. Invalid/expired tokens are cleared automatically (also triggered by any 401 response via an Axios interceptor), and the user is dropped back to Login — never left on a broken screen.

Every task route requires the JWT and every query is scoped as `Task.find({ userId })`, never `Task.find()` alone — this is what prevents User A from ever reading or mutating User B's tasks, including by guessing another task's ID.

## Database Schema

**User:** `_id, name, email (unique), passwordHash (bcrypt, never returned), createdAt, updatedAt`
**Task:** `_id, userId, title, description, scheduledAt, deadline, priority (LOW|MEDIUM|HIGH|URGENT), category (WORK|PERSONAL|STUDY|SHOPPING|HEALTH|OTHER), tags[], completed, completedAt, createdAt, updatedAt`

Indexes: `{ userId, completed }`, `{ userId, deadline }`, `{ userId, priority }`, `{ userId, category }`, and a text index over `title/description/tags` for search.

## API Documentation

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me            (auth required)

GET    /api/tasks              ?status=&priority=&category=&search=&sort=
GET    /api/tasks/:id
GET    /api/tasks/stats
POST   /api/tasks
PUT    /api/tasks/:id
PATCH  /api/tasks/:id/complete
DELETE /api/tasks/:id
```

All task routes require `Authorization: Bearer <token>`. Responses follow a consistent shape:
`{ "success": true, "data": ... }` or `{ "success": false, "message": "..." }`.

## Smart Sorting Algorithm

Tasks are ranked using a composite score rather than a plain deadline sort:

```
finalScore = priorityWeight + deadlineUrgency + overdueBonus
```

- `priorityWeight`: LOW=1, MEDIUM=2, HIGH=3, URGENT=4
- `deadlineUrgency`: ramps 0→5 as the deadline approaches within a 72-hour window
- `overdueBonus`: flat +10 once a task's deadline has passed and it's still incomplete

This means an overdue URGENT task always outranks a HIGH task due next week, which outranks a LOW task due next month. Completed tasks are always shown after active ones (unless explicitly sorted otherwise). The algorithm lives in `server/src/utils/taskScoring.ts` (and is mirrored client-side in `mobile/src/utils/taskScoring.ts` for instant local re-ranking) as a pure, unit-tested function — see `server/src/__tests__/taskScoring.test.ts`.

## Environment Variables (server/.env)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

## Installation & Running

### Backend

```bash
cd server
cp .env.example .env      # fill in MONGODB_URI and JWT_SECRET
npm install
npm run dev                # ts-node + nodemon, http://localhost:5000
npm test                   # run unit tests (task scoring, validators)
```

MongoDB: run locally (`mongod`) or point `MONGODB_URI` at a MongoDB Atlas cluster.

### Mobile (Android)

This repo includes the full `mobile/src` TypeScript source tree, `package.json`, and configs.
Because generating the native `android/` and `ios/` folders requires the React Native CLI toolchain
(Android SDK, Gradle, and — for iOS — Xcode) which aren't available in this build sandbox, finish
the native scaffold locally in one command:

```bash
npx @react-native-community/cli@latest init TaskFlowScaffold --version 0.74.5
# then copy this repo's mobile/src, App.tsx, package.json, babel.config.js,
# tsconfig.json and __tests__ into the generated TaskFlowScaffold project,
# replacing its defaults, and run:
cd TaskFlowScaffold
npm install
npx react-native run-android
npm test
```

Requirements: Node 18+, Android Studio with an SDK + emulator (or a physical device with USB debugging), and Metro running (`npx react-native start`).

**Android emulator networking:** the emulator can't reach your machine via `localhost` — it has its own virtual network. Use `http://10.0.2.2:5000/api` (already set in `mobile/src/constants/index.ts`) to reach a backend running on your host machine's port 5000. A physical device on the same Wi-Fi network should instead use your machine's LAN IP, e.g. `http://192.168.1.23:5000/api`.

## Testing

- **Backend:** `cd server && npm test` — covers task scoring, overdue detection, and both Zod validators (13 tests, all passing).
- **Mobile:** `cd mobile && npm test` — covers the mirrored smart-sorting logic (4 tests, all passing).
- Both projects type-check cleanly with `npx tsc --noEmit`.

## Future Improvements

- Refresh tokens instead of a single long-lived JWT
- Server-side debounced search with pagination for large task lists
- Push notifications for approaching deadlines
- Recurring tasks
- iOS build and Detox E2E tests
