# FastTutors flows

Updated: 6 October 2026, 16:38 IST (UTC+5:30).

Step-by-step behavior of the running code. Pair this with `ARCHITECTURE.md` for routes, models, and mismatches. If a flow here disagrees with the code, the code wins. Update **Updated** whenever a flow changes.

## Request path

```mermaid
sequenceDiagram
  participant Browser
  participant Axios
  participant Express
  participant Service
  participant Mongo
  Browser->>Axios: page calls a module API helper
  Axios->>Express: credentials included, base /api
  Express->>Service: route, controller
  Service->>Mongo: Mongoose model
  Service-->>Browser: JSON success or error message
```

Axios client: `frontend/src/services/api.js`. A 401 (except the refresh call itself) calls `POST /api/auth/refresh-token` once and retries.

## Session restore

1. `AuthProvider` mounts from `frontend/src/main.jsx`.
2. If `localStorage.isLoggedIn` is not `"true"`, the user stays logged out. Cookies alone do not restore the UI.
3. If that flag is set, the client calls `GET /api/auth/me`.
4. If that returns `user`, the session is a User (tutor or student).
5. Otherwise it calls `GET /api/parents/me` and uses `parent`.
6. If both fail, it clears `isLoggedIn`.

`ProtectedRoute` waits until `loading` is false. No session goes to `/login`. Wrong role goes to `/`.

## Tutor register and login

```mermaid
sequenceDiagram
  participant Tutor
  participant API
  participant Redis
  participant Mail
  participant Mongo
  Tutor->>API: POST /api/auth/register
  API->>Redis: otp:email for 300s with hashed password
  API->>Mail: Brevo OTP
  Tutor->>API: POST /api/auth/verify-otp
  API->>Mongo: create User, and Tutor if role is tutor
  Note over API: no cookies on verify
  Tutor->>API: POST /api/auth/login
  API->>Redis: refresh:userId for 7 days
  API-->>Tutor: set accessToken and refreshToken cookies
```

Register body: `name`, `email`, `phone`, `password`, `role`. Duplicate email or phone, or an OTP key that already exists, throws. Password is bcrypt before it is stored in Redis. Verify allows 5 attempts (`otp:attempts:${email}`), then deletes the OTP. Verify does not set cookies. The UI must login afterward to get cookies.

Login looks up `User` by email, checks the password, and attaches `tutor.fastCoins` when a Tutor row exists. Logout deletes `refresh:${userId}`.

Forgot password is `POST /api/auth/forgot-password`, then `verify-forgot-otp`, then `reset-password`. There is no resend route.

## Parent posts a tuition and gets an account

Page: `/post-tuition` (`PostTuitionPage`). This page is public. The account is created at the end of the wizard.

1. `POST /api/parents/send-otp` with parent name, email, phone, and the tuition fields.
2. Redis key `parent-otp:${email}` stores the OTP and the whole payload for 120 seconds. Mail is sent.
3. `POST /api/parents/verify-otp` with email and OTP.
4. Find `Parent` by `tuitionData.email`, or create one. Mapbox coordinates are stored as GeoJSON `[longitude, latitude]`.
5. Reject if the same parent, subject, and class already has a tuition created in the last 5 minutes.
6. `fastCoins = calculateFastCoins(fee)` (see `ARCHITECTURE.md`).
7. Create `Tuition` with `parentId`, class, board, subjects, schedule, fee, and address.
8. Delete the OTP key. Issue parent JWT cookies (`role: "parent"`, `id` is the Parent id) and store `refresh:${parentId}` for 7 days.

## Parent login

Page: `/parent-login`.

1. `POST /api/parents/login/send-otp` with email. Fails when no `Parent` exists.
2. Redis key `parent-login:${email}` for 120 seconds holds OTP and `parentId`.
3. `POST /api/parents/login/verify-otp` checks the OTP, sets the same cookies, deletes the OTP key.
4. The client calls `loginParent` and sets `localStorage.isLoggedIn`.

## Parent quick tuition

Page: `/parent/post-tuition`, role `parent`.

`POST /api/parents/quick-tuition` requires an existing parent cookie. Required body fields: `subject`, `studentClass`, `board`, `teachingMode`, `fee`. Coins are calculated from `fee`. Address city/state/country/pincode are copied from the Parent document. This path does not send an OTP.

## Parent manages posts

- Dashboard: `GET /api/parents/dashboard`.
- List: `GET /api/parents/my-enquiries`.
- One post: `GET /api/parents/tuition/:id`.
- Edit: `PUT /api/parents/tuition/:id`.
- Delete: `DELETE /api/parents/tuition/:id` deletes only when `parentId` matches.
- Profile: `PUT /api/parents/update-profile`.

View and edit pages (`/parent/dashboard/posts/:postId` and `.../edit`) are not inside `ProtectedRoute`. The API still requires the cookie.

## Browse

| Screen | Call |
|---|---|
| Recent tuitions | `GET /api/tuition/recent` |
| Subject page `/subject/:subject` | `GET /api/tuition/subject/:subject?page&limit` |
| Tuition page `/tuition/:id` | `GET /api/tuition/:id` with optional auth |
| Find tutors | `GET /api/tutor?page&limit` |
| Tutor page `/tutors/:id` | `GET /api/tutor/:id` |
| Address fields | `GET /api/location/autocomplete` and `GET /api/location/reverse` (Mapbox) |

`GET /api/tuition/:id` returns the tuition plus `contactUnlocked` and `parent` (name, phone, email) only when the caller is a tutor whose `appliedTuitions` already contains that tuition id.

## Apply and unlock

These are two endpoints. Do not merge them into one flow.

```mermaid
flowchart TD
  openTuition[Tutor opens tuition]
  apply[POST /api/tuition/apply/:id]
  unlock[POST /api/tuition/unlock-contact/:id]
  applicants[Push Tuition.applicants pending]
  history[Push Tutor.appliedTuitions and deduct tuition.fastCoins]
  contact[Return parent name phone email]
  openTuition --> apply
  openTuition --> unlock
  apply --> history
  apply --> applicants
  unlock --> history
  unlock --> contact
```

Apply (`tuition.service.js` `applyTuitionService`):

1. Load Tutor by `req.user.id` (`userId`).
2. Reject if that tutor is already in `tuition.applicants`.
3. Reject if `tutor.fastCoins < tuition.fastCoins`.
4. Subtract `tuition.fastCoins`.
5. Push `appliedTuitions` and push `applicants` with status `pending`.
6. Response is the remaining coin balance. It does not include the parent contact.

Unlock (`unlockContactService`):

1. If `appliedTuitions` already has this tuition, return the parent contact and do not charge again.
2. Otherwise require enough coins, subtract `tuition.fastCoins`, push `appliedTuitions` only.
3. Return `parent` name, phone, and email, plus `remainingCoins`.
4. This path does not push `tuition.applicants`.

Because apply writes `appliedTuitions`, a later unlock is treated as already unlocked.

## Buy Fast Coins

Page: `/tutors/fastcoins`.

Live call: `POST /api/tutor/coins/buy` with `coins`, `amount`, `packageName`. The service adds `coins` to `tutor.fastCoins` and pushes `coinPurchaseHistory` with `paymentStatus: "success"`. No Razorpay verification runs on this path.

`POST /api/payments/fastcoins/order` exists in `payment.routes.js` and is not mounted. The frontend helper `createFastCoinOrder` still calls it.

History: `GET /api/tutor/coins/history` returns `coinPurchaseHistory` sorted newest first.

## Tutor profile

1. `GET /api/tutor/profile` for the dashboard.
2. `PATCH /api/tutor/edit-profile` saves the edit form sections (personal, teaching, pricing, education, work, availability, social).
3. `POST /api/tutor/upload-media` uploads one file field named `profilePhoto` to Cloudinary.
4. Applied list: `GET /api/tutor/applied-tuitions` populates the tuition and the parent name, phone, and email.
5. One application: `GET /api/tutor/applied-tuitions/:id`.

## Logout

`POST /api/auth/logout` with the access cookie. Service deletes the Redis refresh key. The client always clears `isLoggedIn` and React auth state, including when the request fails.
