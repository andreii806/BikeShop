# Stage 10: AI log

## Tools
- Claude (Cowork)

## Conversations
- Claude (Cowork) session – no share link, Cowork sessions cannot be shared (stage 10: MariaDB and full CRUD)

## Key requests

### 1. Database schema for the bike shop
- Asked: Move the data to MariaDB in Docker, following the stage 10 guide, with my categories.
- Got: `docker-compose.yml` (MariaDB 11.4, a volume, `schema.sql` run on first start, a healthcheck, passwords from `.env`) and `database/schema.sql` with `users`, `categorii` and `piese`, primary keys, foreign keys with `ON DELETE CASCADE` / `SET NULL`, an `ENUM` for the part type and a `BOOLEAN` for the stock flag.
- Changed or rejected: The categories are the bike types from my data model (Downhill, Enduro, BMX, Road, Electric). The price is `DECIMAL(10,2)` with a `CHECK` (greater than 0, at most 100.000), so the database refuses bad prices too. One sample part has no category, to show that `LEFT JOIN` keeps it.

### 2. Backend on the database
- Asked: Rewrite the routes with a connection pool and parameterized queries.
- Got: `db.js` with a `mysql2` pool, `dotenv` and a connection check in `server.js`, routes with `?` placeholders and a `LEFT JOIN` for the category name, `GET /categorii`, and the foreign key error turned into 400.
- Changed or rejected: `mapPiesa` converts `gata` from 0/1 to true/false and `pret` from the text MariaDB returns for `DECIMAL` back to a number. Tested with curl: full CRUD, an unknown category (400), a title with `'); DROP TABLE piese; --` saved as plain text, `/piese/1 OR 1=1` rejected with 400, and data still there after restarting the server.

### 3. Editing from the detail page
- Asked: Make the form reusable for adding and editing, and add edit and delete on the detail page.
- Got: `PiesaForm` with `initial`, `onSubmit`, `submitLabel`, `resetDupaSalvare` and `arataStatus`, a category select, the category on the card, and a detail page with Editează / Șterge (`detail-edit`, `detail-delete`).
- Changed or rejected: The detail page keeps the large icon and also shows the category and the date the part was added. Tested in the browser: add with a category, toggle, edit (name, price, category, stock), cancel, and delete with confirmation, all surviving a refresh.

## What I learned / what did not work
- Values must travel separately from the SQL text (`?`); building SQL from client data allows SQL injection.
- MariaDB returns `BOOLEAN` as 0/1 and `DECIMAL` as text, so rows need mapping before they go to the frontend.
- `schema.sql` runs only on an empty volume; `docker compose down -v` is the way to reset the database.
