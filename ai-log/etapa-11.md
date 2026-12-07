# Stage 11: AI log

## Tools
- Claude (Cowork)

## Conversations
- Claude (Cowork) session – no share link, Cowork sessions cannot be shared (stage 11: authentication with JWT)

## Key requests

### 1. Accounts and tokens on the server
- Asked: Add register, login and protected routes with bcrypt and JWT, following the stage 11 guide.
- Got: `routes/auth.js` (`/auth/register`, `/auth/login`, `/auth/me`), `middleware/auth.js` with `requireAuth`, `/piese` protected in `app.js`, a `JWT_SECRET` check in `server.js` and two demo users in `schema.sql` with the password saved as a bcrypt hash.
- Changed or rejected: The demo accounts are `ana@bikeshop.local` (the sample parts) and `bogdan@bikeshop.local` (two other parts). Added a maximum length for the name. Tested with curl: the hash starts with `$2b$10$` and never contains the password, a wrong password and an unknown email get the same 401 message, a duplicate email gets 409, and no token or a fake token gets 401.

### 2. Ownership rule
- Asked: Make every part belong to the user who created it.
- Got: `DEMO_USER_ID` replaced with `req.user.id` in all queries of `routes/piese.js`.
- Changed or rejected: Checked that a `user_id` sent in the body is ignored (the part goes to the user in the token) and that another user's part answers 404 for GET, PATCH and DELETE, so its existence is not confirmed.

### 3. Login in the React app
- Asked: Add the auth context, private routes and the login / register pages.
- Got: `AuthContext` and `ProtectedRoute`, the token sent automatically by `api.js`, logout on 401, `LoginPage` and `RegisterPage` with the `login-*` and `logout` test ids, and the user's name and an Ieșire button in the header.
- Changed or rejected: Kept the bike shop look (the faded bike drawing above the forms, the yellow button, the user's name in the yellow of the logo). `localStorage` access is wrapped in try / catch, like the saved theme. Tested in the browser: a private page sends to /login and back after login, a reload keeps the session, Ieșire closes it, Ana and Bogdan see different lists, and an invalid saved token logs out without errors.

## What I learned / what did not work
- Passwords are never decrypted: bcrypt compares the typed password with the stored hash.
- The user id must come only from the signed token; anything in the body or the URL can be changed with curl.
- A JWT can be read by anyone (it is only signed, not encrypted), so it must not contain secrets.
