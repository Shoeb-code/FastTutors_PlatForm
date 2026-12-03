# FastTutors frontend

Updated: 6 October 2026, 16:45 IST (UTC+5:30).

React 19 + Vite app in this folder. It is not a blank Vite starter.

Read the repo docs in the root folder before changing behavior:

- [../ARCHITECTURE-SOURCE-OF-TRUTH.md](../ARCHITECTURE-SOURCE-OF-TRUTH.md)
- [../ARCHITECTURE.md](../ARCHITECTURE.md)
- [../FLOWS.md](../FLOWS.md)
- [../API.md](../API.md)

`npm run dev` starts Vite. API base is `VITE_API_URL/api`, or `http://localhost:8000/api` when that variable is missing. Auth state is `src/context/AuthContext.jsx`. Routes are `src/routes/AppRoutes.jsx`.
