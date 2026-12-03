# FastTutors architecture

Updated: 6 October 2026, 16:38 IST (UTC+5:30).

Source of truth for humans and AI sessions. If this file and the code disagree, the code wins. Update this file and `FLOWS.md` in the same change that alters routes, models, auth, env, or a user flow, and set **Updated** to the current date and time.

Git repo: [Shoeb-code/FastTutors_PlatForm](https://github.com/Shoeb-code/FastTutors_PlatForm) (private). Default branch `main`. Other remote branches: `asif_m`, `numbzy`, `shoeb_w`. This folder (`frontend/` and `backend/` at the repo root) is the Git root. Do not treat the parent download folder as the repo.

## Product

Parents post a tuition. Tutors browse tuitions, spend Fast Coins to apply or unlock the parent phone and email, and buy more coins. There is no chat, booking calendar, admin UI, or review-write API. Dashboard numbers for reviews, earnings, and classes are fields on the `Tutor` document.

## Stack

| App | What it is |
|---|---|
| `frontend/` | React 19, Vite, JSX (not TypeScript), React Router 7, Tailwind 4, Axios, react-hot-toast, Framer Motion, lucide-react, react-icons, `@mapbox/search-js-react` |
| `backend/` | Node, Express 5, ES modules, Mongoose, JWT cookies, bcryptjs, Redis, Cloudinary, Multer, Nodemailer, Brevo (`sib-api-v3-sdk`), Razorpay, Zod |

Zustand is in `frontend/package.json` and is unused. Auth state is `frontend/src/context/AuthContext.jsx`.

## Run

- Frontend: `npm run dev` in `frontend/` (Vite, port 5173).
- Backend: `npm run dev` in `backend/` (`nodemon src/server.js`). Listens on `env.PORT` or **7000** if unset, host `0.0.0.0`.
- Frontend API base: `VITE_API_URL + "/api"`, or **`http://localhost:8000/api`** when `VITE_API_URL` is missing.
- CORS: no `Origin`, `http://localhost:5173`, and `env.FRONTEND_URL`. Credentials on.

Those two ports are both in the code. They match only when `.env` sets `PORT` and `VITE_API_URL`.

## Backend

`backend/src/server.js` connects MongoDB, then loads `backend/src/app.js`.

`app.js` order: CORS, JSON, urlencoded, cookie-parser, `GET /`, `app.use("/api", router)`, JSON error handler (`err.status` or 500).

Every path below is under `/api`. The only mount file is `backend/src/routes/index.js`.

| Mount | File |
|---|---|
| `GET /health` | inline |
| `/auth` | `modules/auth/auth.routes.js` |
| `/tutor` | `modules/tutors/tutor.routes.js` |
| `/parents` | `modules/students/parent.routes.js` |
| `/tuition` | `modules/tuitions/tuition.routes.js` |
| `/location` | `modules/locations/location.routes.js` |

`modules/payments/payment.routes.js` defines `POST /fastcoins/order`. That router is commented out in `routes/index.js`. It is not live.

Pattern: `*.routes.js` → `*.controller.js` → `*.service.js` → `*.model.js`. Shared code is `backend/src/app/` (`config`, `middlewares`, `utils`).

### `/api/auth`

| Method | Path | Guard |
|---|---|---|
| POST | `/register` | none |
| POST | `/verify-otp` | OTP rate limit |
| POST | `/login` | login rate limit |
| POST | `/forgot-password` | forgot rate limit |
| POST | `/verify-forgot-otp` | OTP rate limit |
| POST | `/reset-password` | none |
| POST | `/logout` | `authenticateUser` |
| GET | `/me` | `authenticateUser` |
| POST | `/refresh-token` | refresh rate limit |

`POST /api/auth/resend-otp` is not registered. `frontend/src/modules/auth/api/authApi.js` still calls it.

### `/api/parents`

Folder on disk is `modules/students/`. URL prefix is `/parents`.

| Method | Path | Guard |
|---|---|---|
| POST | `/send-otp` | none |
| POST | `/verify-otp` | none |
| POST | `/login/send-otp` | none |
| POST | `/login/verify-otp` | none |
| GET | `/me` | `authenticateUser` |
| GET | `/dashboard` | `authenticateUser` |
| GET | `/my-enquiries` | `authenticateUser` |
| PUT | `/update-profile` | `authenticateUser` |
| GET | `/tuition/:id` | `authenticateUser` |
| PUT | `/tuition/:id` | `authenticateUser` |
| DELETE | `/tuition/:id` | `authenticateUser` |
| POST | `/quick-tuition` | `authenticateUser` |

### `/api/tutor`

| Method | Path | Guard |
|---|---|---|
| GET | `/profile` | `authenticateUser` |
| PATCH | `/edit-profile` | `authenticateUser` |
| POST | `/upload-media` | `authenticateUser`, Multer field `profilePhoto` |
| GET | `/applied-tuitions` | `authenticateUser` |
| GET | `/applied-tuitions/:id` | `authenticateUser` |
| GET | `/coins/history` | `authenticateUser` |
| POST | `/coins/buy` | `authenticateUser` |
| GET | `/` | public, `page` query |
| GET | `/:id` | public |

Keep `profile`, `applied-tuitions`, and `coins` above `/:id`.

### `/api/tuition`

| Method | Path | Guard |
|---|---|---|
| GET | `/recent` | public, latest 30 `active` |
| GET | `/subject/:subject` | public, `page` and `limit` (limit max 50) |
| POST | `/apply/:tuitionId` | `authenticateUser` |
| GET | `/:id` | `optionalAuth` |
| POST | `/unlock-contact/:id` | `authenticateUser` |

Keep `/recent` and `/subject/:subject` above `/:id`.

### `/api/location`

| Method | Path |
|---|---|
| GET | `/autocomplete` |
| GET | `/reverse` |

`location.service.js` calls Mapbox only. `providers/geoapify.provider.js` is not imported. `LOCATION_PROVIDER` is loaded in `env.js` and does not switch providers.

## Collections

| Model | File |
|---|---|
| `User` | `modules/auth/auth.model.js` |
| `Tutor` | `modules/tutors/tutor.model.js` |
| `Parent` | `modules/students/parent.model.js` |
| `Tuition` | `modules/tuitions/tuition.model.js` |
| `Payment` | `modules/payments/payment.model.js` |

### User

`name`, unique `email`, unique `phone`, `password` (select false, min 6), `role`, `isEmailVerified`, `otp`, `otpExpiry`, `status` (`active` \| `blocked` \| `suspended`), `isProfileCompleted`, `lastLogin`, `loginAttempts`, `avatar`.

`User.role` is only `"student" | "tutor" | "admin"`. `"parent"` is not a User role. Parents live in `Parent`.

### Parent

`name`, `email`, `phone`, `isEmailVerified` (default true), address (`country` default `"India"`, `state`, `city`, `area`, `address`, `pincode`, `formattedAddress`, `placeId`), GeoJSON `location` (`2dsphere`, coordinates `[longitude, latitude]`), `role` default `"parent"`.

`GET /auth/me` loads `Parent` when `decoded.role === "parent"`.

### Tutor

`userId` ref `User` (unique). Created when a `tutor` verifies OTP. Teaching modes on the tutor are `online` \| `offline` \| `hybrid`. Tuition modes are `online` \| `offline` \| `both`. Those enums are different. `fastCoins` default 0. `appliedTuitions[]` stores `tuitionId`, `appliedAt`, `coinsUsed` (schema default 5; apply and unlock write `tuition.fastCoins`). `status` default `pending` (`active` \| `blocked` \| `pending`). Location is city/state/country/pincode, not GeoJSON.

### Tuition

`parentId` ref `Parent`. `subject` is a string array. `applicants[]`: `tutor` ref `Tutor`, `appliedAt`, `status` `pending` \| `accepted` \| `rejected`. `fastCoins` required, schema default 100; create paths set it with `calculateFastCoins(fee)` in `tuition.validation.js`:

| Monthly fee (INR) | Coins |
|---|---|
| below 3000 | 79 |
| 3000–3999 | 100 |
| 4000–4999 | 149 |
| 5000–6999 | 199 |
| 7000 and above | 249 |

`status`: `active` \| `matched` \| `closed`.

### Payment

Razorpay order records. Used only by the unmounted payments route. Live coin credit does not write this collection. It appends `Tutor.coinPurchaseHistory` with `paymentStatus: "success"`.

## Auth

- Access token cookie name: `accessToken`. Also accepted as `Authorization: Bearer` or a raw `Authorization` value. Secret: `JWT_ACCESS_SECRET`. Middleware: `authenticateUser.js`. `req.user` is the decoded JWT (`id`, `email`, `role`).
- Refresh cookie: `refreshToken`. Redis key `refresh:${id}` for 7 days. Logout deletes that key.
- Tutor `POST /auth/verify-otp` creates the user and does not set cookies. Tutor `POST /auth/login` sets both cookies (`httpOnly`, `secure` when `NODE_ENV === "production"`).
- Parent verify-otp and parent login verify set the same cookies. Parent JWT `role` is `"parent"` and `id` is the Parent `_id`.
- `optionalAuth` attaches a user when a token exists and continues when it does not.
- Frontend: Axios `withCredentials: true`. Interceptor in `frontend/src/services/interceptors.js` retries a 401 once after `POST /auth/refresh-token`.
- `AuthContext` restores a session only when `localStorage.isLoggedIn === "true"`, then tries `GET /auth/me`, then `GET /parents/me`.
- `ProtectedRoute` sends anonymous users to `/login` and a wrong role to `/`. Guards use `"parent"` and `"tutor"`.

## Frontend routes

Router: `frontend/src/routes/AppRoutes.jsx`. Public and tutor shell: `frontend/src/layouts/MainLayout`. Parent dashboard shell: `modules/parent/layouts/ParentDashboardLayout`.

| Path | Screen | Guard |
|---|---|---|
| `/` | `modules/home/pages/HomePage` | public |
| `/recent-tuitions` | `RecentTuitionsPage` | public |
| `/become-tutor` | `BecomeTutor` | public |
| `/about` | `AboutPage` | public |
| `/find-tutors` | `FindTutorsPage` | public |
| `/subject/:subject` | `SubjectTuitionsPage` | public |
| `/tuition/:id` | `TuitionDetailsPage` | public |
| `/tutors/:id` | `modules/home/pages/TutorProfilePage` | public |
| `/tutor-register` | `modules/auth/pages/RegisterPage` | public |
| `/login` | `modules/auth/pages/LoginPage` | public |
| `/parent-login` | `ParentLoginPage` | public |
| `/post-tuition` | `PostTuitionPage` | public page; API creates the account |
| `/parent/mytuition` | `MyEnquiry` | page is outside `ProtectedRoute`; API requires auth |
| `/parent/dashboard/posts/:postId` | `ViewPost` | same |
| `/parent/dashboard/posts/:postId/edit` | `EditPost` | same |
| `/parent/dashboard` | `DashboardHome` | parent |
| `/parent/messages` | `modules/parent/pages/FindTutors` | parent |
| `/parent/posts` | `MyTuitionPosts` | parent |
| `/parent/profile` | `ParentProfile` | parent |
| `/parent/settings` | `Settings` | parent |
| `/parent/post-tuition` | `ParentQuickTuitionPage` | parent |
| `/tutor/dashboard` | `TutorDashboard` | tutor |
| `/tutor/edit-profile` | `EditTutorProfile` | tutor |
| `/tutors/applied-tuitions` | `AppliedTuitions` | tutor |
| `/tutors/applied-tuitions/:id` | `AppliedTuitionDetailsPage` | tutor |
| `/tutors/fastcoins` | `modules/fastCoins/pages/FastCoinsPage` | tutor |

`/parent/messages` is the find-tutors page. `modules/tutors/pages/TutorPublicProfile.jsx` is not mounted. `/tutors/:id` uses `TutorProfilePage`.

Frontend API files: `modules/auth/api/authApi.js`, `modules/parent/services/parentApi.js`, `modules/tutors/services/tutorApi.js`, `modules/home/service/tuitionApi.js`, `modules/fastCoins/services/fastCoinApi.js`, `services/mapboxLocation.js`.

## Environment

`backend/src/app/config/env.js`: `PORT`, `MONGO_URI`, `REDIS_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `BREVO_SENDER_NAME`, `BREVO_SENDER_EMAIL`, `BREVO_API_KEY`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `FRONTEND_URL`, `LOCATION_PROVIDER`, `MAPBOX_SECRET_TOKEN`, `NODE_ENV`.

Frontend: `VITE_API_URL`. Do not copy secret values into this file.

## Known mismatches

Record these. Do not describe them as already fixed.

1. Backend default port is 7000. Frontend fallback API port is 8000.
2. Frontend calls `POST /api/auth/resend-otp`. That route does not exist.
3. Frontend `createFastCoinOrder` calls `POST /api/payments/fastcoins/order`. The payments router is not mounted. Live credit is `POST /api/tutor/coins/buy`, which adds coins and marks history `success` without checking Razorpay.
4. `User.role` cannot be `"parent"`.
5. Geoapify and `LOCATION_PROVIDER` are unused by `location.service.js`.
6. Zustand is unused.
7. `npm test` in `backend` exits 1. There is no test suite.
8. `apply` and `unlock-contact` are separate coin charges. Both deduct `tuition.fastCoins` and both push `Tutor.appliedTuitions`. Only `apply` pushes `Tuition.applicants`. `unlock` returns parent name, phone, and email. `apply` does not. A later unlock sees `appliedTuitions` and returns the contact without a second charge.
9. `tutor.model.js` pricing fields set `default: 0` twice.

## Edit rules

- New route: module `*.routes.js`, and `backend/src/routes/index.js` if the prefix is new. Match it in the frontend API file that already owns that prefix.
- Keep `/:id` below static paths in the same router.
- Persist new fields on `User`, `Tutor`, `Parent`, `Tuition`, or `Payment` unless the feature cannot live there.
- After a route, model, auth, env, or flow change, update this file and `FLOWS.md` and set **Updated**.
- Do not describe chat, Stripe, Next.js, TypeScript, Prisma, or an admin app as part of this codebase.
