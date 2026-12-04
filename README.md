# Node.js Workshop: Session Code

This is the code written live in the TSU Node.js workshop, session by session.

- **Sessions 1 to 4** each have their own folder of small, separate scripts.
- **Sessions 5 to 9** build **one project, the Books API**, in the `books-api/` folder. Every session adds to the same code.

At the end of every session the repository gets a **tag** (`session-01`, `session-02`, ...), so you can always see the code exactly as it was when that session ended.

## Sessions

| # | Date | Topic | Code | As it was after the session |
|---|---|---|---|---|
| 1 | 17 Nov | What Node.js actually is, and how a project is put together | [`session-01/`](session-01) | [`session-01`](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/tree/session-01) |
| 2 | 19 Nov | Async, and where it actually runs | [`session-02/`](session-02) | [`session-02`](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/tree/session-02) |
| 3 | 24 Nov | Files and streams | [`session-03/`](session-03) | [`session-03`](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/tree/session-03) |
| 4 | 26 Nov | HTTP from scratch | [`session-04/`](session-04) | [`session-04`](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/tree/session-04) |
| 5 | 1 Dec | Express, in TypeScript | [`books-api/`](books-api) | [`session-05`](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/tree/session-05) |
| 6 | 3 Dec | REST design, validation, errors, and API safety | [`books-api/`](books-api) | [`session-06`](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/tree/session-06) |
| 7 | 8 Dec | PostgreSQL and real persistence | [`books-api/`](books-api) | `session-07` |
| 8 | 10 Dec | Authentication and JWT | [`books-api/`](books-api) | `session-08` |
| 9 | 15 Dec | Testing with Vitest | [`books-api/`](books-api) | `session-09` |

A tag exists from the day its session ends: `session-07` and the later ones do not exist yet. The **recording** of every session is posted in the `#announcements` channel on Discord; if you cannot attend live, watch it, because each session builds on the one before.

## The Books API (sessions 5 to 9)

A REST API for books, written in TypeScript with Express 5. It starts from the template [GeorgeShani/express-ts-template](https://github.com/GeorgeShani/express-ts-template) and is built in **four layers**: a request goes down through them, and the answer comes back up.

```text
routes        which method and URL go to which controller
controllers   HTTP in and out: check the input, pick the status code
services      the rules of the application, with no HTTP in them
repositories  read and write the data; the only layer that knows where it lives
```

What each session adds:

| Session | Added to the Books API |
|---|---|
| 5 | The project from the template, the four layers, books saved in a JSON file, a logging middleware, `GET` and `POST` routes |
| 6 | Zod schemas for every input, one error shape for the whole API (`400`, `404` and `413` answers), CORS, a rate limit, a README with every endpoint |
| 7 | PostgreSQL on [Neon](https://neon.com) instead of the file, migrations (`npm run db:migrate`), a `JOIN`, a transaction, parameterized queries |
| 8 | Users: register and log in, passwords hashed with argon2, JWT tokens, routes that need a login, every user sees only their own books |
| 9 | Tests with Vitest: unit tests, fake repositories, HTTP tests with supertest, and tests against a real test database |

### What changed in one session

GitHub can show exactly what a session added, file by file. Compare one tag with the next:

- [Session 5 → 6](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/compare/session-05...session-06)
- [Session 6 → 7](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/compare/session-06...session-07)
- [Session 7 → 8](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/compare/session-07...session-08)
- [Session 8 → 9](https://github.com/GeorgeShani/Nodejs-Workshop-Sessions/compare/session-08...session-09)

### Run it on your computer

You need **Node.js 24** or newer.

```bash
git clone https://github.com/GeorgeShani/Nodejs-Workshop-Sessions.git
cd Nodejs-Workshop-Sessions/books-api
npm install
cp .env.example .env        # PowerShell: Copy-Item .env.example .env
npm run dev
```

From session 6 on, `.env` has a `CORS_ORIGIN`: the one web page allowed to call your API from a browser. Open your page at exactly that address, for example `http://127.0.0.1:5500` from VS Code's Live Server. `http://127.0.0.1:5500` and `http://localhost:5500` count as different origins.

From session 7 on, the API needs a database:

1. Create a free project on [Neon](https://neon.com) and copy its connection string (with connection pooling on).
2. Paste it into `.env` as `DATABASE_URL`.
3. Run `npm run db:migrate` to create the tables.

From session 8 on, `.env` also needs a `JWT_SECRET` of at least 32 characters.

`.env` holds your passwords and is never committed. `.env.example` shows the names without the real values.

Useful commands inside `books-api/`:

| Command | What it does |
|---|---|
| `npm run dev` | starts the API and restarts it on every save |
| `npm run typecheck` | checks the types without running anything |
| `npm test` | runs the tests once |
| `npm run check` | typecheck, tests and build: run it before you push |
| `npm run db:migrate` | runs the migrations the database has not seen yet (session 7 on) |

The endpoints are listed in [`books-api/README.md`](books-api/README.md).

### See the code as it was after a session

On GitHub, use the branch/tag dropdown and pick a tag. Or, in your clone:

```bash
git checkout session-06     # the code as it was after session 6 (read-only look)
git checkout main           # back to the latest
```

## For the instructor: the routine

**Before session 5, once:** create `books-api/` from the template, without its Git history (this repository already has one, so no `git init` inside it):

```bash
git clone --depth 1 https://github.com/GeorgeShani/express-ts-template books-api
rm -rf books-api/.git       # PowerShell: Remove-Item -Recurse -Force books-api\.git
```

**During a session:** commit after each step that works, with the session in the message:

```bash
git add books-api
git commit -m "Session 05: four layers, file repository"
```

**At the end of a session:** check, tag, push.

```bash
cd books-api && npm run check && cd ..
git tag session-05
git push origin main --tags
```

Never move a tag after it is pushed: students may already have it. A fix after the session is a normal commit on `main`.
