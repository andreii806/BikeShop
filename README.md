# BikeShop

Online shop that manages an inventory of bicycle parts and their stock availability, focused on downhill, enduro and BMX.
Built for gravity and BMX riders who want to see at a glance which parts are in stock and which are not.

## Data model

| Field | Name in code | Type | Notes |
| :--- | :--- | :--- | :--- |
| name | `titlu` | text | required, max 100 chars |
| unavailable flag | `gata` | boolean | toggled from the list; `true` = out of stock, default `false` |
| part type (fixed tag) | `eticheta` | fixed values | `transmisie`, `franare`, `suspensie` (shown as Transmisie, Frânare, Suspensie) |
| brand | `marca` | text | optional, max 50 chars, e.g. Shimano, SRAM, RockShox |
| price | `pret` | number (`DECIMAL(10,2)`) | required, in lei, greater than 0 and at most 100.000 |
| category | `categorie_id` | relation (table `categorii`) | Downhill, Enduro, BMX (main focus), Road, Electric – the kind of bike the part fits; optional |
| user | `user_id` | relation (table `users`) | the owner of the item, always taken from the login token |

Sample data used across all stages:
1. Pinioane Shimano 11-42t, in stock (active), Transmisie, Enduro, Shimano, 289 lei
2. Set plăcuțe frână hidraulică, unavailable (done), Frânare, Downhill, SRAM, 95 lei
3. Furcă aer 100mm, in stock (active), Suspensie, Enduro, RockShox, 1.899 lei

## How to run

The whole app runs in Docker; only Docker Desktop is needed (no Node, no other setup):

```
cp .env.example .env       # once, in the repository root (on Windows: copy .env.example .env)
docker compose up --build  # database + API + app
```

App: http://localhost:8080 · API: http://localhost:3001. `docker compose down` stops everything and keeps the data; `docker compose down -v` also deletes the database, and the next `up` runs `schema.sql` again (back to the sample data). The `.env` files are not on GitHub; the values in `.env.example` are only test values, so set new passwords and a generated `JWT_SECRET` in `.env`.

For development with instant reload, run the API and the app with Node.js 20+ instead (`cp backend/.env.example backend/.env` first). The database container no longer publishes port 3306, so uncomment the `ports` section of the `db` service in `docker-compose.yml`, then:

```
docker compose up -d db                     # only the database
cd backend && npm install && npm run dev    # terminal 1, API on http://localhost:3001
cd frontend && npm install && npm run dev   # terminal 2, app on http://localhost:5173
```

Demo accounts (password `parola123` for both): `ana@bikeshop.local` and `bogdan@bikeshop.local`.

The stage 1–2 static mockup is kept in `mockup/`: open `mockup/index.html` in a browser (no build step, no server).

## AI usage

| Tool | Used for |
| :--- | :--- |
| Gemini | Stages 1–6: CSS Grid/Flexbox layout, immutable array functions, Vite setup, components and props, state and events, `useEffect` with json-server |
| Claude (Cowork) | Stage 6: reviewing the project against the stage guides, fixing the CSS (single-column layout, dark theme variables, hover/focus), the README and the AI logs, extras. Stage 7: the form, validation and saving every change on the server. Stage 8: routing, detail page, CSS Modules. Stage 9: the Express backend. Stage 10: MariaDB in Docker, the schema, parameterized queries and editing. Stage 11: accounts, bcrypt, JWT, protected routes and the login and register pages. Stage 12: the Dockerfiles, nginx and the full Docker Compose stack. Cowork sessions cannot be shared, so the AI logs have no Claude link |

Details per stage: see the [ai-log/](ai-log/) folder.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation

## Stage 1: static mockup
Plain HTML and CSS (now in `mockup/`): header with a counter, an add form (text + select), three cards with the sample data, two columns on desktop and one under 700px, visible focus and a dark theme built from CSS variables.

### Verification Table - Stage 1
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md#L1-L24](https://github.com/andreii806/BikeShop/blob/68b0ab7147aa2da50b64674c5808303c51551ad4/README.md?plain=1#L1-L24) | read |
| S1-R2 | AI usage section | [README.md#L18-L21](https://github.com/andreii806/BikeShop/blob/68b0ab7147aa2da50b64674c5808303c51551ad4/README.md?plain=1#L18-L21) | read |
| S1-R3 | AI log for stage 1 | [etapa-01.md](https://github.com/andreii806/BikeShop/blob/68b0ab7147aa2da50b64674c5808303c51551ad4/AI-log/etapa-01.md?plain=1#L1-L11) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html#L9-L59](https://github.com/andreii806/BikeShop/blob/68b0ab7147aa2da50b64674c5808303c51551ad4/index.html#L9-L59) | open the page |
| S1-R5 | finished card looks different | [style.css#L288-L317 (.done)](https://github.com/andreii806/BikeShop/blob/68b0ab7147aa2da50b64674c5808303c51551ad4/style.css#L288-L317) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css#L124-L135](https://github.com/andreii806/BikeShop/blob/68b0ab7147aa2da50b64674c5808303c51551ad4/style.css#L124-L135), [style.css#L329-L344 (@media)](https://github.com/andreii806/BikeShop/blob/68b0ab7147aa2da50b64674c5808303c51551ad4/style.css#L329-L344) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css#L353-L361](https://github.com/andreii806/BikeShop/blob/f61c4629815d0f4a4038cf6deca85e582bf86b42/style.css#L353-L361) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [68b0ab7](https://github.com/andreii806/BikeShop/commit/68b0ab7147aa2da50b64674c5808303c51551ad4) | commit history |

## Stage 2: data logic
Plain JavaScript, no DOM. `piese.js` (now in `mockup/`) holds the array and the functions that read and change it immutably. Results are printed in the browser console (F12).

### Verification Table - Stage 2
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S2-R1 | JS file linked, logs on page load | [index.html#L64](https://github.com/andreii806/BikeShop/blob/9fc7dca032b7d37d20c5fde4a59349aec27679e2/index.html#L64) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [piese.js#L6-L10](https://github.com/andreii806/BikeShop/blob/9fc7dca032b7d37d20c5fde4a59349aec27679e2/piese.js#L6-L10) | read |
| S2-R3 | list, count, search, add, toggle, delete | [piese.js#L12-L67](https://github.com/andreii806/BikeShop/blob/9fc7dca032b7d37d20c5fde4a59349aec27679e2/piese.js#L12-L67) | console output |
| S2-R4 | add rejects empty name and invalid tag | [piese.js#L34-L45](https://github.com/andreii806/BikeShop/blob/9fc7dca032b7d37d20c5fde4a59349aec27679e2/piese.js#L34-L45) | last 2 console lines |
| S2-R5 | original array unchanged after add | [piese.js#L54](https://github.com/andreii806/BikeShop/blob/9fc7dca032b7d37d20c5fde4a59349aec27679e2/piese.js#L54) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md#L42-L54](https://github.com/andreii806/BikeShop/blob/9fc7dca032b7d37d20c5fde4a59349aec27679e2/README.md?plain=1#L42-L54), [etapa-02.md](https://github.com/andreii806/BikeShop/blob/9fc7dca032b7d37d20c5fde4a59349aec27679e2/AI-log/etapa-02.md?plain=1#L1-L11) | read |
| S2-R7 | commit "Stage 2" pushed | [9fc7dca](https://github.com/andreii806/BikeShop/commit/9fc7dca032b7d37d20c5fde4a59349aec27679e2) | commit history |

## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2 moved into the main component; the list was printed raw (JSON) until stage 4.

### Verification Table - Stage 3
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S3-R1 | npm run dev starts without errors | [package.json#L6-L11](https://github.com/andreii806/BikeShop/blob/906233530ffe29e21e2137712aa705d0c778524c/frontend/package.json#L6-L11) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [App.jsx#L10-L19](https://github.com/andreii806/BikeShop/blob/906233530ffe29e21e2137712aa705d0c778524c/frontend/src/App.jsx#L10-L19) | edit data, save |
| S3-R3 | data from README, not from the example | [App.jsx#L3-L7](https://github.com/andreii806/BikeShop/blob/906233530ffe29e21e2137712aa705d0c778524c/frontend/src/App.jsx#L3-L7) | compare with README |
| S3-R4 | stage 1 styles reused | [App.css](https://github.com/andreii806/BikeShop/blob/906233530ffe29e21e2137712aa705d0c778524c/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [.gitignore#L10-L11](https://github.com/andreii806/BikeShop/blob/906233530ffe29e21e2137712aa705d0c778524c/frontend/.gitignore#L10-L11) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md#L82-L83](https://github.com/andreii806/BikeShop/blob/41ad5491b58cabc49e507356a976d3a90b45fd18/README.md?plain=1#L82-L83), [etapa-03.md](https://github.com/andreii806/BikeShop/blob/41ad5491b58cabc49e507356a976d3a90b45fd18/ai-log/etapa-03.md?plain=1#L1-L24) | read |
| S3-R7 | commit "Stage 3" pushed | [9062335](https://github.com/andreii806/BikeShop/commit/906233530ffe29e21e2137712aa705d0c778524c) | commit history |

## Stage 4: components
The list is rendered from the data, through two components:
- `PiesaList` receives the whole array and renders one card per item
- `PiesaCard` receives a single item through props and displays it

### Verification Table - Stage 4
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S4-R1 | 2+ components in src/components/ | [src/components/](https://github.com/andreii806/BikeShop/tree/536558592fea48b0af436575392a1862c091eb14/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [PiesaCard.jsx#L7-L21](https://github.com/andreii806/BikeShop/blob/536558592fea48b0af436575392a1862c091eb14/frontend/src/components/PiesaCard.jsx#L7-L21) | read |
| S4-R3 | map + key={id}, no console warnings | [PiesaList.jsx#L11-L15](https://github.com/andreii806/BikeShop/blob/536558592fea48b0af436575392a1862c091eb14/frontend/src/components/PiesaList.jsx#L11-L15) | F12, Console |
| S4-R4 | message for empty list | [PiesaList.jsx#L4-L7](https://github.com/andreii806/BikeShop/blob/536558592fea48b0af436575392a1862c091eb14/frontend/src/components/PiesaList.jsx#L4-L7) | set array to [] |
| S4-R5 | state changes the card look | [PiesaCard.jsx#L9](https://github.com/andreii806/BikeShop/blob/536558592fea48b0af436575392a1862c091eb14/frontend/src/components/PiesaCard.jsx#L9), [PiesaCard.jsx#L16-L18](https://github.com/andreii806/BikeShop/blob/536558592fea48b0af436575392a1862c091eb14/frontend/src/components/PiesaCard.jsx#L16-L18) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md#L96-L99](https://github.com/andreii806/BikeShop/blob/41ad5491b58cabc49e507356a976d3a90b45fd18/README.md?plain=1#L96-L99), [etapa-04.md](https://github.com/andreii806/BikeShop/blob/41ad5491b58cabc49e507356a976d3a90b45fd18/ai-log/etapa-04.md?plain=1#L1-L24) | read |
| S4-R7 | commit "Stage 4" pushed | [5365585](https://github.com/andreii806/BikeShop/commit/536558592fea48b0af436575392a1862c091eb14) | commit history |

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

### Verification Table - Stage 5
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S5-R1 | list kept in useState, in App | [App.jsx#L18](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/App.jsx#L18) | read |
| S5-R2 | toggling changes state and card look | [App.jsx#L22-L26](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/App.jsx#L22-L26), [PiesaCard.jsx#L9-L15](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/components/PiesaCard.jsx#L9-L15) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx#L29-L31](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/App.jsx#L29-L31), [PiesaCard.jsx#L23-L29](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/components/PiesaCard.jsx#L23-L29) | click Șterge |
| S5-R4 | header counter derived, not in state | [App.jsx#L40-L41](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/App.jsx#L40-L41) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx#L21-L31](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/App.jsx#L21-L31) | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx#L33-L38](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/App.jsx#L33-L38), [App.jsx#L46-L52](https://github.com/andreii806/BikeShop/blob/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337/frontend/src/App.jsx#L46-L52), [App.css#L408-L426](https://github.com/andreii806/BikeShop/blob/f53a6acc57246bbf9560e12fc5eda9f0aab3fbf9/frontend/src/App.css#L408-L426) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md#L112-L113](https://github.com/andreii806/BikeShop/blob/41ad5491b58cabc49e507356a976d3a90b45fd18/README.md?plain=1#L112-L113), [etapa-05.md](https://github.com/andreii806/BikeShop/blob/41ad5491b58cabc49e507356a976d3a90b45fd18/ai-log/etapa-05.md?plain=1#L1-L24) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [8efd1e0](https://github.com/andreii806/BikeShop/commit/8efd1e0c99487a7b4d0b036e05ee8e1b4f5fd337) | commit history |

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load and shows a loading state and an error state. (json-server and `db.json` were replaced by the Express API in stage 9.)

```
npm run api   # terminal 1, http://localhost:3001
npm run dev   # terminal 2, http://localhost:5173
```

After a review against the stage guides, the CSS was cleaned up: one column until the form returns in stage 7, all state colors (hover, unavailable card, stock, error) moved into CSS variables so both themes stay readable, a hover effect on cards, a global `:focus-visible` outline and a style for the empty list message.

### Verification Table - Stage 6
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S6-R1 | npm run api starts, route shows JSON | [package.json#L11](https://github.com/andreii806/BikeShop/blob/4cdb51013601a8e98b207c7c662cc6a2f0784e55/frontend/package.json#L11), [db.json](https://github.com/andreii806/BikeShop/blob/4cdb51013601a8e98b207c7c662cc6a2f0784e55/frontend/db.json) | open localhost:3001/piese |
| S6-R2 | data no longer in React code | [App.jsx#L11](https://github.com/andreii806/BikeShop/blob/4cdb51013601a8e98b207c7c662cc6a2f0784e55/frontend/src/App.jsx#L11) | read |
| S6-R3 | loading message while waiting | [App.jsx#L72](https://github.com/andreii806/BikeShop/blob/4cdb51013601a8e98b207c7c662cc6a2f0784e55/frontend/src/App.jsx#L72) | `npx json-server --watch db.json --port 3001 --delay 4000` |
| S6-R4 | error message when API is down | [App.jsx#L16-L32](https://github.com/andreii806/BikeShop/blob/4cdb51013601a8e98b207c7c662cc6a2f0784e55/frontend/src/App.jsx#L16-L32), [App.jsx#L73-L77](https://github.com/andreii806/BikeShop/blob/4cdb51013601a8e98b207c7c662cc6a2f0784e55/frontend/src/App.jsx#L73-L77) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js#L1-L9](https://github.com/andreii806/BikeShop/blob/4cdb51013601a8e98b207c7c662cc6a2f0784e55/frontend/src/api.js#L1-L9), [.env.example](https://github.com/andreii806/BikeShop/blob/4cdb51013601a8e98b207c7c662cc6a2f0784e55/frontend/.env.example) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md#L127-L135](https://github.com/andreii806/BikeShop/blob/41ad5491b58cabc49e507356a976d3a90b45fd18/README.md?plain=1#L127-L135), [etapa-06.md](https://github.com/andreii806/BikeShop/blob/41ad5491b58cabc49e507356a976d3a90b45fd18/ai-log/etapa-06.md?plain=1#L1-L26) | read |
| S6-R7 | commit "Stage 6" pushed | [4cdb510](https://github.com/andreii806/BikeShop/commit/4cdb51013601a8e98b207c7c662cc6a2f0784e55) | commit history |

## Stage 7: form and validation
Parts can be added from the page. The form (`PiesaForm.jsx`) is controlled and validated: the name is required (max 100 chars), the price must be a number greater than 0 and at most 100.000 lei, and the brand is optional (max 50 chars). Errors are shown next to the form, never with `alert`.

Every change goes to the API before it shows up in the list: add (`POST`), toggle (`PATCH`) and delete (`DELETE`), all through one shared `request` function in `api.js`. The list is updated with what the server returns, so a new part gets its id from json-server. The submit button is disabled while saving, and the form is cleared only when saving succeeded.

`tw.json` and the `data-testid` attributes are the markers for the automatic check.

### Verification Table - Stage 7
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S7-R1 | controlled form: value + onChange on every field | [PiesaForm.jsx#L71-L122](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/components/PiesaForm.jsx#L71-L122) | read |
| S7-R2 | empty title shows an error, nothing is sent | [PiesaForm.jsx#L19-L36](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/components/PiesaForm.jsx#L19-L36), [PiesaForm.jsx#L38-L45](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/components/PiesaForm.jsx#L38-L45) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx#L48-L51](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/App.jsx#L48-L51), [api.js#L21-L23](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/api.js#L21-L23) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx#L53-L72](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/App.jsx#L53-L72), [api.js#L25-L34](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/api.js#L25-L34) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [PiesaForm.jsx#L46-L66](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/components/PiesaForm.jsx#L46-L66), [PiesaForm.jsx#L128-L130](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/components/PiesaForm.jsx#L128-L130) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/tw.json), [PiesaCard.jsx#L7-L43](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/components/PiesaCard.jsx#L7-L43), [PiesaForm.jsx#L70-L130](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/components/PiesaForm.jsx#L70-L130), [PiesaList.jsx#L6](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/components/PiesaList.jsx#L6), [App.jsx#L131-L141](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/frontend/src/App.jsx#L131-L141) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md#L151-L156](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/README.md?plain=1#L151-L156), [etapa-07.md](https://github.com/andreii806/BikeShop/blob/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb/ai-log/etapa-07.md?plain=1#L1-L29) | read |
| S7-R8 | commit "Stage 7" pushed | [53a31c8](https://github.com/andreii806/BikeShop/commit/53a31c86a5ab9c50033fd9682d4b254e6b5c2ebb) | commit history |

## Stage 8: routing and detail page
Four pages behind React Router, all inside one shared `Layout` (header with navigation and the theme button, footer), drawn in place of `<Outlet />`:
- `/` – the list with the add form (`PiesePage.jsx`); the counter and the stats moved here from the header
- `/piese/:id` – the detail page of one part (`PiesaDetaliuPage.jsx`), loaded from the server by the id in the URL; a missing id shows an error and a way back
- `/despre` – about the app (`DesprePage.jsx`)
- any other URL – the app's 404 page (`NotFoundPage.jsx`)

Navigation uses `Link` / `NavLink`, so the page never reloads. Component styles moved to CSS Modules (`*.module.css` next to each component and page); `index.css` keeps only the color variables, base elements and shared classes (`.panel`, `.btn`, `.btn-danger`, `.badge`, `.status`, `.error`, `.info`, `.empty`).

After pulling this stage, run `npm install` again in `frontend/` (new dependency: `react-router-dom`).

### Verification Table - Stage 8
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S8-R1 | header navigation changes page without reload | [App.jsx#L12-L19](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/App.jsx#L12-L19), [Layout.jsx#L34-L41](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/components/Layout.jsx#L34-L41), [Layout.jsx#L58](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/components/Layout.jsx#L58) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [PiesaCard.jsx#L25-L31](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/components/PiesaCard.jsx#L25-L31), [PiesaDetaliuPage.jsx#L10-L35](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/pages/PiesaDetaliuPage.jsx#L10-L35) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [PiesaDetaliuPage.jsx#L17-L35](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/pages/PiesaDetaliuPage.jsx#L17-L35), [PiesaDetaliuPage.jsx#L45-L56](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/pages/PiesaDetaliuPage.jsx#L45-L56) | refresh /piese/1, open /piese/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx#L17](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/App.jsx#L17), [NotFoundPage.jsx#L1-L16](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/pages/NotFoundPage.jsx#L1-L16) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [src/components](https://github.com/andreii806/BikeShop/tree/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/components), [src/pages](https://github.com/andreii806/BikeShop/tree/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/pages), [index.css](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route `/<resource>/:id` (here `/piese/:id`) | [Layout.jsx#L34](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/components/Layout.jsx#L34), [PiesaCard.jsx#L14-L50](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/components/PiesaCard.jsx#L14-L50), [PiesaDetaliuPage.jsx#L37-L70](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/pages/PiesaDetaliuPage.jsx#L37-L70), [NotFoundPage.jsx#L7](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/pages/NotFoundPage.jsx#L7), [App.jsx#L15](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/frontend/src/App.jsx#L15), [tw.json](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/tw.json) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md#L170-L180](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/README.md?plain=1#L170-L180), [etapa-08.md](https://github.com/andreii806/BikeShop/blob/21061068be0f2f8315e88f8382188ee0c72eca16/ai-log/etapa-08.md?plain=1#L1-L29) | read |
| S8-R8 | commit "Stage 8" pushed | [2106106](https://github.com/andreii806/BikeShop/commit/21061068be0f2f8315e88f8382188ee0c72eca16) | commit history |

## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST routes, server side validation and CORS. Data is still kept in memory (the same five parts as before) and resets on restart; stage 10 moves it to MariaDB.

- `src/server.js` starts the server; `src/app.js` holds the middleware (`cors`, `express.json`), the routes, the 404 route and the central error handler
- `src/routes/piese.js` – the five routes for `/piese`
- `src/validation.js` – the same rules as the form: name required (max 100 chars), part type one of `transmisie`, `franare`, `suspensie`, price a number greater than 0 and at most 100.000, brand optional (max 50 chars), `gata` true or false; unknown fields such as `id` are ignored (whitelist)

Every error has the same shape, `{ "error": "..." }`, and the frontend shows that message (for example "Piesa nu există" on `/piese/999`).

| Method and path | Success | Errors |
| :--- | :--- | :--- |
| `GET /piese` | 200 | – |
| `GET /piese/:id` | 200 | 400 invalid id, 404 missing |
| `POST /piese` | 201, with the new id | 400 invalid data |
| `PATCH /piese/:id` | 200 | 400, 404 |
| `DELETE /piese/:id` | 204, no body | 400, 404 |
| `GET /health` | 200 `{ "status": "ok" }` | – |

Testing with curl (Git Bash):

```
curl -s -w ' -> %{http_code}\n' http://localhost:3001/piese
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/piese -H "Content-Type: application/json" -d '{"titlu":"Din curl","eticheta":"franare","pret":199}'
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/piese -H "Content-Type: application/json" -d '{"titlu":""}'
curl -s -w ' -> %{http_code}\n' http://localhost:3001/piese/999
curl -s -w ' -> %{http_code}\n' -X DELETE http://localhost:3001/piese/6
```

### Verification Table - Stage 9
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [package.json#L7-L10](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/backend/package.json#L7-L10), [server.js#L1-L7](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/backend/src/server.js#L1-L7) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [piese.js#L18-L72](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/backend/src/routes/piese.js#L18-L72), [app.js#L19-L25](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/backend/src/app.js#L19-L25) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js#L13-L73](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/backend/src/validation.js#L13-L73), [piese.js#L44-L52](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/backend/src/routes/piese.js#L44-L52) | POST with empty title |
| S9-R4 | React app works with json-server removed | [package.json#L6-L11](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/frontend/package.json#L6-L11), [api.js#L10-L14](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/frontend/src/api.js#L10-L14) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js#L9](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/backend/src/app.js#L9) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md#L194-L221](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/README.md?plain=1#L194-L221), [README.md#L23-L33](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/README.md?plain=1#L23-L33), [etapa-09.md](https://github.com/andreii806/BikeShop/blob/e6dac68aec39e15c936873727cbb1dae7b9722e7/ai-log/etapa-09.md?plain=1#L1-L29) | read |
| S9-R7 | commit "Stage 9" pushed | [e6dac68](https://github.com/andreii806/BikeShop/commit/e6dac68aec39e15c936873727cbb1dae7b9722e7) | commit history |

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables (`users`, `categorii`, `piese`), with primary and foreign keys (`ON DELETE CASCADE` for the user, `ON DELETE SET NULL` for the category), an `ENUM` for the part type, a `BOOLEAN` for the stock flag and a `CHECK` on the price. The backend connects through a connection pool, as a dedicated user (not root), with the passwords in `.env`, and checks the connection before it starts.

Every query is parameterized (`?`), so values sent by the client never become part of the SQL text; a `LEFT JOIN` brings the category name with every part. An unknown `categorie_id` returns 400 ("Categoria nu există"), not 500. New route: `GET /categorii`.

In the app, the form is reused for adding and editing and has a category select; the card shows the category; the detail page can edit (including the stock flag) and delete a part. CRUD is complete and survives server and container restarts.

```
cp .env.example .env
docker compose up -d
docker compose exec db mariadb -u bikeshop -p bikeshop -t -e "SELECT p.id, p.titlu, p.gata, c.nume AS categorie FROM piese p LEFT JOIN categorii c ON c.id = p.categorie_id"
```

### Verification Table - Stage 10
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S10-R1 | three tables with primary and foreign keys | [schema.sql#L18-L49](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/database/schema.sql?plain=1#L18-L49) | read; `SHOW TABLES` in the container |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L17-L30](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/docker-compose.yml#L17-L30), [server.js#L8-L14](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/backend/src/server.js#L8-L14) | add a part, restart `npm run dev` and `docker compose down` / `up -d`, refresh |
| S10-R3 | list shows the category name via JOIN | [piese.js#L11-L16](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/backend/src/routes/piese.js#L11-L16), [categorii.js#L7-L10](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/backend/src/routes/categorii.js#L7-L10), [PiesaCard.jsx#L36-L38](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/frontend/src/components/PiesaCard.jsx#L36-L38) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [PiesaDetaliuPage.jsx#L43-L57](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/frontend/src/pages/PiesaDetaliuPage.jsx#L43-L57), [PiesaDetaliuPage.jsx#L85-L148](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/frontend/src/pages/PiesaDetaliuPage.jsx#L85-L148), [PiesaForm.jsx#L21-L28](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/frontend/src/components/PiesaForm.jsx#L21-L28) | try each |
| S10-R5 | no SQL built from client values (all queries use ?) | [piese.js#L20-L113](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/backend/src/routes/piese.js#L20-L113), [app.js#L36-L39](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/backend/src/app.js#L36-L39) | search for `${` in queries: only the fixed `SELECT_PIESA` and column names already validated |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore#L4](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/.gitignore#L4), [.env.example#L7-L8](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/backend/.env.example#L7-L8), [.env.example#L5-L6](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/.env.example#L5-L6) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml#L1-L30](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/docker-compose.yml#L1-L30) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md#L237-L249](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/README.md?plain=1#L237-L249), [README.md#L23-L35](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/README.md?plain=1#L23-L35), [etapa-10.md](https://github.com/andreii806/BikeShop/blob/92c786e4b997b395488c92ca0759ac25b988b2d8/ai-log/etapa-10.md?plain=1#L1-L29) | read |
| S10-R9 | commit "Stage 10" pushed | [92c786e](https://github.com/andreii806/BikeShop/commit/92c786e4b997b395488c92ca0759ac25b988b2d8) | commit history |

## Stage 11: authentication
Register and login with hashed passwords (bcrypt) and JWT. Every part belongs to a user, and the user id always comes from the token (`req.user.id`), never from the request body, the URL or the query. Demo accounts: `ana@bikeshop.local` (the sample parts) and `bogdan@bikeshop.local` (two other parts), password `parola123`.

- `POST /auth/register` (`nume`, `email`, `parola`) – 201 with a token; the password is saved only as a `$2b$` hash; an email already used gives 409
- `POST /auth/login` (`email`, `parola`) – 200 with a token, or 401 with the same message ("Email sau parolă greșită") for a wrong password and for an unknown email
- `GET /auth/me` – the current user, used to keep the session after a page reload
- everything under `/piese` needs `Authorization: Bearer <token>` (401 without it); another user's part answers 404, not 403, for read, update and delete
- the server refuses to start without a `JWT_SECRET` of at least 32 characters

In the app, `AuthContext` keeps the current user, `ProtectedRoute` sends visitors to `/login` and back to the page they asked for, the header shows the user's name and an Ieșire (logout) button, and an expired token logs the user out instead of showing errors. The token is kept in `localStorage` for simplicity; real apps prefer httpOnly cookies, because any script running in the page can read `localStorage`.

After pulling this stage, recreate the database so the demo accounts exist: `docker compose down -v`, then `docker compose up -d`.

### Verification Table - Stage 11
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [auth.js#L26-L57](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/routes/auth.js#L26-L57), [auth.js#L21-L23](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/routes/auth.js#L21-L23), [schema.sql#L56-L60](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/database/schema.sql?plain=1#L56-L60) | `SELECT parola_hash FROM users` in the container: starts with `$2b$` |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [auth.js#L60-L76](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/routes/auth.js#L60-L76) | wrong password, unknown email: same 401 message |
| S11-R3 | protected route returns 401 without token | [app.js#L23-L26](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/app.js#L23-L26), [auth.js#L4-L18](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/middleware/auth.js#L4-L18), [server.js#L8-L11](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/server.js#L8-L11) | curl `/piese` without header and with a fake token |
| S11-R4 | two users see different lists | [piese.js#L47-L53](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/routes/piese.js#L47-L53) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [piese.js#L32-L44](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/routes/piese.js#L32-L44), [piese.js#L85-L113](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/routes/piese.js#L85-L113) | curl with Bogdan's token on Ana's id |
| S11-R6 | user_id comes only from req.user.id | [piese.js#L7-L8](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/routes/piese.js#L7-L8), [piese.js#L62-L82](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/backend/src/routes/piese.js#L62-L82) | search for `DEMO_USER_ID` and `req.body.user_id`: none |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L8-L45](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/frontend/src/auth/AuthContext.jsx#L8-L45), [ProtectedRoute.jsx#L1-L14](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/frontend/src/auth/ProtectedRoute.jsx#L1-L14), [Layout.jsx#L18-L22](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/frontend/src/components/Layout.jsx#L18-L22) | log in, refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md#L266-L278](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/README.md?plain=1#L266-L278), [etapa-11.md](https://github.com/andreii806/BikeShop/blob/c637c7c781a451990f80e5e43ea8cc169644bb9f/ai-log/etapa-11.md?plain=1#L1-L29) | read |
| S11-R9 | commit "Stage 11" pushed | [c637c7c](https://github.com/andreii806/BikeShop/commit/c637c7c781a451990f80e5e43ea8cc169644bb9f) | commit history |

## Stage 12: Docker Compose
The whole app runs with one command: nginx serves the built frontend, Node runs the API, MariaDB keeps the data.

```
cp .env.example .env
docker compose up --build
```

App: http://localhost:8080 · API: http://localhost:3001

- `backend/Dockerfile` – `node:22-alpine`, `npm ci --omit=dev`, runs as the `node` user (not root); `.env` is not copied into the image, the values come from compose
- `frontend/Dockerfile` – two steps: Node builds the files with `npm run build`, then only `dist/` is copied into an `nginx:1.27-alpine` image (no Node in the final image)
- `frontend/nginx.conf` – `try_files $uri $uri/ /index.html`, so a refresh on `/piese/1` gets the app, not an nginx 404; the hashed files in `/assets/` are cached for a year
- `docker-compose.yml` – three services: `db` (port 3306 no longer published, used only inside the compose network), `backend` (`DB_HOST: db`, `CORS_ORIGIN` on port 8080, starts only after the database is healthy) and `frontend` (`VITE_API_URL` is a build argument and points to `http://localhost:3001`, the address the browser sees, not `http://backend:3001`)
- `${JWT_SECRET:?...}` and the DB passwords are required: with an old `.env` compose refuses to start and says what is missing
- `backend/src/server.js` retries the database connection (10 tries, 3 s apart) instead of stopping at the first error

Before the first run: stop the `npm run dev` servers (ports 3001 and 8080 must be free), run `docker compose down -v` once to remove the stage 10–11 database container, and copy `.env.example` to `.env` again (it has new keys).

### Verification Table - Stage 12
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S12-R1 | on a clean clone, compose up --build starts all three services | [docker-compose.yml#L5-L62](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/docker-compose.yml#L5-L62), [backend/Dockerfile](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/backend/Dockerfile#L1-L14), [frontend/Dockerfile](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/frontend/Dockerfile#L1-L16), [server.js#L13-L29](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/backend/src/server.js#L13-L29) | clone, `cp .env.example .env`, `docker compose up --build` |
| S12-R2 | app opens on 8080 and login works (CORS_ORIGIN, VITE_API_URL) | [docker-compose.yml#L37-L38](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/docker-compose.yml#L37-L38), [docker-compose.yml#L54-L60](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/docker-compose.yml#L54-L60) | open http://localhost:8080, log in as `ana@bikeshop.local` |
| S12-R3 | refresh on a detail page is not a 404 (try_files) | [nginx.conf#L7-L10](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/frontend/nginx.conf#L7-L10) | refresh /piese/1 |
| S12-R4 | data survives compose down + up (db_data) | [docker-compose.yml#L21](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/docker-compose.yml#L21), [docker-compose.yml#L64-L65](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/docker-compose.yml#L64-L65) | add a part, `docker compose down`, `up -d`, check |
| S12-R5 | .env.example in the repo, .env not | [.env.example](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/.env.example#L1-L15), [.gitignore#L4](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/.gitignore#L4) | repo file list |
| S12-R6 | package-lock.json committed for both projects | [backend/package-lock.json](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/backend/package-lock.json), [frontend/package-lock.json](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/frontend/package-lock.json) | repo file list |
| S12-R7 | README Stage 12 section + AI log | [README.md#L298-L315](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/README.md?plain=1#L298-L315), [etapa-12.md](https://github.com/andreii806/BikeShop/blob/6e24480b70a1be0803f994e4714913176162f31a/ai-log/etapa-12.md?plain=1#L1-L29) | read |
| S12-R8 | commit "Stage 12" pushed | [6e24480](https://github.com/andreii806/BikeShop/commit/6e24480b70a1be0803f994e4714913176162f31a) | commit history |

## Extras (beyond the stage guides)
- Each part also has a brand (`marca`) and a price in lei (`pret`), shown on the card.
- Logo next to the title: a full-suspension bike line drawing, turned into a yellow PNG with a transparent background (`frontend/src/assets/logo-bike.png`). The favicon stays a simple SVG bike (`frontend/public/favicon.svg`), because the detailed drawing is not readable at 16–32 px.
- The chain under the header is a bike chain line drawing: one link is cut out as a seamless tile (`frontend/src/assets/chain-tile.png`) and repeated across the page.
- An icon for each part type in the category color – `IconTip.jsx`: drawings used as CSS masks for drivetrain (a chainring and crank, `transmisie.png`), brakes (a rotor, `disc-frana.png`) and suspension (a fork and a coil shock, `suspensie.png`), all in `frontend/src/assets/`, so they take the category color in both themes.
- Header stats derived from the list: total value of the parts in stock and the number of parts per type – `Statistici.jsx`.
- Cards fade in one after another on load, a short animation when a part is checked, and the footer from the mockup is back. Animations are turned off for users who prefer reduced motion.
- Sorting (default, price ascending / descending, name A–Z): the sorted list is derived on every render from a copy (`[...piese].sort(...)`), so the state stays unchanged.
- The light / dark choice is saved in `localStorage` (`frontend/src/tema.js`) and applied in `main.jsx` before the first render, so it survives a refresh without flashing.
- While the API is loading, three pulsing skeleton cards are shown under the "Se încarcă..." message – `PiesaSkeleton.jsx`.
- The empty list message shows the bike drawing, faded, above the text.
- Shared labels and price formatting live in `frontend/src/constants.js`.
