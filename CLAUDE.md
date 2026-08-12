# Working on this repo

A learning project: build the same database with several tools (SQL/SQLite, Postgres,
`pg`, Kysely, Drizzle, Prisma, MongoDB, Redis) and compare them. One folder per tool.

## How Allan works here

- **The schema is built by hand, from the rules in `README`.** Those rules are the source
  of truth. Do not write migrations unless asked — deriving them, including the wrong
  turns and the reverts, is the point of the exercise.
- **No AI-generated lessons or tutorials.** Official documentation only; `RESOURCES.md`
  indexes it. Explaining a mechanism when asked is welcome; producing lesson files is not.
- Answer "why won't Postgres let me do this" questions directly, with the mechanism.

## Layout

- `postgres/` — the active folder. Docker Compose (postgres + dbmate), migrations in
  `db/migrations/`, dumped schema in `db/schema.sql`.
- Other tool folders are scaffolded and mostly empty.

## Checks

- `cd postgres && make ci` — resets the database from empty, replays every migration, then
  fails if the result does not match the committed `db/schema.sql`. Exit code is the verdict.
- `.github/workflows/ci.yml` runs the same `make ci` on push and on pull requests.
- `postgres/.env` is gitignored; the Makefile creates it from `.env.example` when missing,
  and its values override anything set in the environment.
