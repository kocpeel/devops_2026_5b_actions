# DevOps — Lekcja 07: GitHub Actions (podstawy CI)

![backend-build](https://github.com/kocpeel/devops_2026_5b_actions/actions/workflows/backend-build.yml/badge.svg)

Osobne repozytorium przeznaczone do ćwiczenia z GitHub Actions (CI). Zawiera przykładową
aplikację rozwijaną na kursie — `backend/` (Node/Express API) i `frontend/` (React + Vite) —
oraz workflow CI, który uruchamia realne polecenia dla obu katalogów.

## Workflow: `.github/workflows/backend-build.yml`

Uruchamiany przy `push` do `master`, gdy zmiana dotyczy `backend/**` lub `frontend/**`,
a także ręcznie (`workflow_dispatch`). Dwa równoległe joby:

| Job | Katalog | Kroki |
| --- | --- | --- |
| `test-backend` | `backend/` | `npm install` → `npm run lint` → `npm run test` |
| `lint-frontend` | `frontend/` | `npm install` → `npm run lint` |

## Uruchamianie lokalnie

Backend:

```bash
cd backend
npm install
npm run lint
npm run test
```

Frontend:

```bash
cd frontend
npm install
npm run lint
```
