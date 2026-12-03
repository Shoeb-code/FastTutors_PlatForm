# FastTutors API responses

Updated: 6 October 2026, 16:45 IST (UTC+5:30).

Every path is under `/api`. Shapes below are what the controllers return today. If this file and the code disagree, the code wins. When a response key is added, removed, or renamed, update this file and set **Updated**.

Base URL: `VITE_API_URL/api`, or `http://localhost:8000/api` when that variable is missing. Send cookies (`withCredentials: true`).

## Shared keys

| Key | What to do with it |
|---|---|
| `success` | `true` means use the rest of the body. `false` means stop and show `message`. |
| `message` | Text for a toast or inline error. Do not parse it to decide control flow. |
| `data` | The payload for that endpoint. The shape is different on each route. Read the section below before using it. |
| `user` | Tutor or student account for the session. Put it in `AuthContext` user state. |
| `parent` | Parent account for the session. Put it in `AuthContext` user state. It is not a `User` row. |
| `tuition` | One tuition document. Use it to open or render that post. |
| `accessToken` | Duplicate of the `accessToken` cookie. Do not save it in `localStorage`. Later requests send the httpOnly cookie. |

Errors from `app.js` are `{ success: false, message }` with `err.status` or 500. Some handlers set 400 or 401 themselves with the same two keys.

Cookies, not JSON, are the session: `accessToken` (15 minutes) and `refreshToken` (7 days on tutor login, 30 days on parent verify and parent login). Also set `localStorage.isLoggedIn = "true"` after a successful login or parent verify, or the UI will not restore the session on refresh.

## Auth

### `POST /auth/register`

`201` `{ success, message, data }`

| Key | What to do with it |
|---|---|
| `data.email` | Address the OTP was sent to. Keep it and send it back to `POST /auth/verify-otp`. |
| `data.message` | Same idea as top-level `message`. Show one of them, not both. |

This response does not log the user in.

### `POST /auth/verify-otp`

`200` `{ success, message, data: { user, message } }`

| Key | What to do with it |
|---|---|
| `data.user.id` | New `User` id. |
| `data.user.name` | Display name. |
| `data.user.email` | Login email. |
| `data.user.role` | `"tutor"` or `"student"`. Route tutors to login, then `/tutor/dashboard`. |
| `data.message` | Inner confirmation. The top-level `message` is the one to show. |

No cookies are set here. Call `POST /auth/login` next.

### `POST /auth/login`

`200` `{ success, message, user }` plus cookies.

| Key | What to do with it |
|---|---|
| `user.id` | `User` id. Store on the session object. |
| `user.name` | Display name. |
| `user.email` | Display and profile. |
| `user.role` | Send `"tutor"` to `/tutor/dashboard`. |
| `user.phone` | Show on the profile. |
| `user.fastCoins` | Tutor coin balance. Show it. `0` when no Tutor row exists. |

### `POST /auth/logout`

`200` `{ success, message }`. Cookies are cleared. Clear `isLoggedIn` and the React user.

### `POST /auth/refresh-token`

`200` `{ success, message, accessToken }` and a new `accessToken` cookie. The Axios interceptor retries the failed request. Ignore `accessToken` in the JSON.

`401` `{ success: false, message }` means the session is over. Clear `isLoggedIn` and send the user to `/login`.

### `GET /auth/me`

`200` `{ success, user }`. `user` is the `User` document without `password`. Use `user.role`, `user.name`, `user.email`, `user.phone`, `user.avatar`, `user.isEmailVerified`, `user.status`.

`404` `{ success: false, message: "User not found" }` is normal for a parent cookie, because the parent id is not a `User` id. Then call `GET /parents/me`.

### `POST /auth/forgot-password`

`200` `{ success, message, email }`

| Key | What to do with it |
|---|---|
| `email` | Send this same email to `POST /auth/verify-forgot-otp`. |

### `POST /auth/verify-forgot-otp`

`200` `{ success, message }`. On success, show the new-password form for that same email. The OTP key stays in Redis until reset.

### `POST /auth/reset-password`

`200` `{ success, message }`. Send the user to `/login`. Do not set cookies.

## Parents

### `POST /parents/send-otp`

`200` `{ success, message }`. Move the post-tuition wizard to the OTP step. Body must include parent name, email, phone, and the tuition fields. Those fields are stored in Redis for 120 seconds and are not returned.

### `POST /parents/verify-otp`

`201` `{ success, message, parent, tuition, accessToken }` plus cookies.

| Key | What to do with it |
|---|---|
| `parent` | Session parent. Fields include `name`, `email`, `phone`, `role` (`"parent"`), address, and `location`. Set the auth user from this object. |
| `parent._id` | Parent id for later parent routes. |
| `tuition` | The post just created. Use `tuition._id` to open it. Use `tuition.fastCoins` as the coin price tutors will pay. |
| `accessToken` | Ignore in JavaScript. The cookie is already set. |

### `POST /parents/login/send-otp`

`200` `{ success, message }`. Show the OTP input for that email.

### `POST /parents/login/verify-otp`

`200` `{ success, message, parent }` plus cookies.

| Key | What to do with it |
|---|---|
| `parent.id` | Parent id. |
| `parent.name`, `parent.email`, `parent.phone` | Header and profile. |
| `parent.role` | Always `"parent"` here. Allow the parent dashboard. |
| `parent.city`, `parent.state`, `parent.country`, `parent.pincode` | Profile location. |

### `GET /parents/me`

`200` `{ success, parent }`. Full parent document. Use it to restore a parent session and to fill the profile form.

### `GET /parents/dashboard`

`200` `{ success, data }`

| Key | What to do with it |
|---|---|
| `data.stats.activePosts` | Count of tuitions with `status === "active"`. Show on the dashboard. |
| `data.stats.pendingPosts` | Count of tuitions with `status === "pending"`. The schema has no `"pending"` status, so this stays `0` for normal posts. |
| `data.stats.tutorResponses` | Sum of `post.responses.length`. `Tuition` has no `responses` field, so this stays `0`. Applicants live on `applicants`. |
| `data.stats.matchedTutors` | Count of tuitions with `status === "matched"`. |
| `data.recentPosts` | Up to 5 newest tuition documents. Render the list. Link each with `_id`. |

### `GET /parents/my-enquiries`

`200` `{ success, data }`. `data` is an array of that parent's tuition documents, newest first. Render one card per item. Use `_id` for view, edit, and delete.

### `GET /parents/tuition/:id`

`200` `{ success, data }`. `data` is one tuition owned by the logged-in parent. Fill the view page. `404`-style failure comes back as an error `message` through `next(error)` (`success: false`).

### `PUT /parents/tuition/:id`

`200` `{ success, message, data }`. `data` is the updated tuition. Replace the post on screen with `data`.

### `DELETE /parents/tuition/:id`

`200` `{ success, message }`. Remove the post from the list. There is no body payload.

### `POST /parents/quick-tuition`

`201` `{ success, message, data }`. `data` is the new tuition, including `fastCoins` and `status: "active"`. Add it to the parent's posts and open `data._id` if the UI shows a detail page.

### `PUT /parents/update-profile`

`200` `{ success, message, parent }`. Replace the session parent with `parent` so the header shows the new `name`, `phone`, and address fields.

## Tutor

### `GET /tutor/profile`

`200` `{ success, message, data }`

| Key | What to do with it |
|---|---|
| `data.id`, `data.name`, `data.email`, `data.phone`, `data.role` | Account block on the dashboard. `data.id` is the `User` id, not the Tutor id. |
| `data.profilePhoto`, `data.coverPhoto`, `data.headline`, `data.bio` | Hero and about section. |
| `data.subjects`, `data.teachingModes`, `data.classes`, `data.expertise`, `data.experience` | Teaching section. |
| `data.pricing` | `hourlyRate`, `monthlyRate`, `freeDemoClass`. |
| `data.education`, `data.workExperience`, `data.availability` | Those three sections. |
| `data.location`, `data.socialLinks` | City block and links. |
| `data.analytics` | Display-only counts: `totalStudents`, `totalClasses`, `totalReviews`, `averageRating`, `totalEarnings`, `profileViews`. |
| `data.fastCoins` | Coin balance in the header and before apply or unlock. |
| `data.isVerified`, `data.isProfileCompleted`, `data.isAvailable` | Badges. Do not invent a verify action from these flags. |

### `PATCH /tutor/edit-profile`

`200` `{ success, message, data }`. `data` is the updated Tutor document. Refetch `GET /tutor/profile` before painting the dashboard, because `data` is the Tutor row and does not include `name`, `email`, or `phone`.

### `POST /tutor/upload-media`

Multipart field name: `profilePhoto`.

`200` `{ success, data: { profilePhoto } }`

| Key | What to do with it |
|---|---|
| `data.profilePhoto` | Cloudinary URL. Show it as the preview. Saving the profile still goes through `PATCH /tutor/edit-profile` if the URL must be stored on the Tutor document. This handler does not write the Tutor row. |

### `GET /tutor/applied-tuitions`

`200` `{ success, data }`. `data` is `appliedTuitions`.

| Key | What to do with it |
|---|---|
| `data[].tuitionId` | Populated tuition. Use it for the card title, class, subjects, and fee. |
| `data[].tuitionId.parentId` | `{ name, phone, email }` when populated. Show contact on the applied-tuition card. |
| `data[].appliedAt` | When the tutor applied or unlocked. |
| `data[].coinsUsed` | Coins spent on that tuition. |
| `data[]._id` | Subdocument id. The details route uses the tuition id, not this id. |

### `GET /tutor/applied-tuitions/:id`

`:id` is the tuition id.

`200` `{ success, data: { tuition, application } }`

| Key | What to do with it |
|---|---|
| `data.tuition` | Full tuition, with `parentId` populated to `name`, `phone`, `email`. Render the detail page from this. |
| `data.application` | This tutor's `appliedTuitions` entry (`appliedAt`, `coinsUsed`). Show the spend. |

### `GET /tutor/coins/history`

`200` `{ success, data }`. `data` is an array, newest first.

| Key | What to do with it |
|---|---|
| `packageName` | Label in the history list. |
| `coins` | Coins added in that purchase. |
| `amount` | Money shown for that purchase. |
| `paymentStatus` | `"pending"`, `"success"`, or `"failed"`. The buy route always writes `"success"`. |
| `purchasedAt` | Timestamp for the row. |
| `paymentId` | Empty string unless something else set it. Do not treat it as proof of Razorpay. |

### `POST /tutor/coins/buy`

Body: `coins`, `amount`, `packageName`.

`200` `{ success, message, data: { fastCoins } }`

| Key | What to do with it |
|---|---|
| `data.fastCoins` | New balance. Replace the number on screen. |

### `GET /tutor`

Query: `page`, `limit` (default 12). Only tutors with `status: "active"` and `isAvailable: true`.

`200` `{ success, tutors, pagination, hasNextPage, hasPrevPage }`

This list is not inside `data`.

| Key | What to do with it |
|---|---|
| `tutors` | Cards. Each item is a Tutor document plus `userId.name`. |
| `tutors[]._id` | Tutor id for `/tutors/:id` and `GET /tutor/:id`. |
| `pagination.page`, `pagination.limit`, `pagination.totalPages` | Pager. |
| `hasNextPage`, `hasPrevPage` | Enable or disable next and previous. |

### `GET /tutor/:id`

`200` `{ success, tutor }`. `tutor` is the Tutor document with `userId` populated for the name. Render the public profile. Use `tutor._id` only as the Tutor id. The linked user name is `tutor.userId.name`.

## Tuition

### `GET /tuition/recent`

`200` `{ success, data }`. `data` is up to 30 active tuitions, newest first. Fields selected for the card: `subject`, `studentClass`, `board`, `teachingMode`, `preferredTutorGender`, `description`, `classesPerWeek`, `fastCoins`, `fee`, `address.city`, `address.area`, `address.pincode`, `createdAt`. Link with `_id` to `/tuition/:id`. Show `fastCoins` as the price to apply or unlock.

### `GET /tuition/subject/:subject`

Query: `page`, `limit`.

`200` `{ success, message, data }`

| Key | What to do with it |
|---|---|
| `data.tuitions` | Page of active tuitions whose `subject` matches, case-insensitive. |
| `data.paginations.currentPage` | Current page. The key is `paginations`, not `pagination`. |
| `data.paginations.pageSize` | Page size actually used (max 50). |
| `data.paginations.totalItems` | Total matches. |
| `data.paginations.totalPages` | Last page number. |
| `data.paginations.hasNextPage` | Load the next page when true. |
| `data.paginations.hasPreviousPage` | Enable previous when true. |

### `GET /tuition/:id`

`200` `{ success, data: { tuition, contactUnlocked, parent } }`

| Key | What to do with it |
|---|---|
| `data.tuition` | Full tuition. Render the detail page. |
| `data.contactUnlocked` | `true` when this tutor's `appliedTuitions` already contains the tuition. Show contact. `false` for guests and tutors who have not applied or unlocked. |
| `data.parent` | `null` until unlocked. Then `{ name, phone, email }`. Show those three. Do not expect the rest of the parent address here. |

### `POST /tuition/apply/:tuitionId`

`200` `{ success, message, data: { fastCoins } }`

| Key | What to do with it |
|---|---|
| `data.fastCoins` | Balance after the charge. Update the coin display. |
| `message` | `"Applied successfully"`. The parent phone and email are not in this body. Call `GET /tuition/:id` or `POST /tuition/unlock-contact/:id` to read contact. Unlock will not charge again after a successful apply. |

### `POST /tuition/unlock-contact/:id`

`200` `{ success, message, data }`

| Key | What to do with it |
|---|---|
| `data.alreadyUnlocked` | `true` when `appliedTuitions` already had this tuition. No second charge. |
| `data.parent.name`, `data.parent.phone`, `data.parent.email` | Show the contact block. |
| `data.remainingCoins` | Balance after this call. Replace the coin display. |
| `message` | `"Contact already unlocked."` or `"Contact unlocked successfully."` |

## Location

### `GET /location/autocomplete?q=`

`200` `{ success, data }` where `data` is an array. Empty array when the query is blank on the service, or when `MAPBOX_SECRET_TOKEN` is missing. A missing `q` on the controller is `400`.

| Key | What to do with it |
|---|---|
| `data[].placeId` | Store on the parent or tuition as `placeId` if the user picks this row. |
| `data[].formattedAddress` | Label in the suggestion list and `formattedAddress` on save. |
| `data[].address.country`, `.state`, `.city`, `.area`, `.pincode`, `.addressLine` | Fill the address form. |
| `data[].coordinates.longitude`, `data[].coordinates.latitude` | Save as longitude then latitude. Parent GeoJSON is `[longitude, latitude]`. |
| `data[].provider` | Always `"mapbox"` from this service. Do not branch on it. |

### `GET /location/reverse?latitude=&longitude=`

`200` `{ success, data }` with one object of the same shape as an autocomplete row. Use it to fill the form after a map pick. `404` `{ success: false, message }` means no address. Leave the form unchanged.
