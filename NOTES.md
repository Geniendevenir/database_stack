# Working Notes

## Teaching preferences

- **Blitz cadence.** Allan wants concentrated weekend sessions, not daily drip. Design
  lessons that chain — each one should leave a working artifact the next builds on.
- **Wants comparison, structurally.** His instinct was to build the same thing nine times.
  That instinct is good and should be honoured: teach through *contrast* wherever
  possible, not through isolated feature tours.
- **Honest about level.** Self-reported near-zero SQL without hedging. Treat that as
  reliable signal and don't inflate difficulty to be flattering.

## Standing decisions

- The **benchmark schema is fixed** across all nine folders: `users`, `teams`,
  `memberships` (join table, carries `role`), `projects`. Every implementation must
  answer the same five benchmark queries. Do not let the schema drift per tool — the
  fixed schema is the entire experimental control.
- The **five benchmark queries** (defined in `reference/benchmark-spec.html` once written):
  1. Teams a user belongs to, with their role — a many-to-many JOIN.
  2. Members of a team, ordered, paginated.
  3. Create a team + owner membership atomically — a transaction.
  4. Project count per team — an aggregate with GROUP BY.
  5. Rename a team and touch its `updated_at` — an update with a returned row.
- Folders already scaffolded by Allan: `sql/`, `postgre/`, `nosql/`, `prisma/`,
  `drizzle/`, `kysely/`, `pg/`, `redis/`, `mongodb/`. Keep those names, don't rename.

## Running order (rationale)

SQL first, then Postgres specifics, then the drivers/ORMs in increasing-abstraction
order (`pg` → Kysely → Drizzle → Prisma), then NoSQL as a contrast at the end. Reason:
you cannot evaluate an abstraction you cannot see beneath. Teaching Prisma first would
produce fluency without judgement — exactly the failure mode this mission exists to avoid.

## Open questions

- Does Allan's SaaS need per-tenant data isolation guarantees (compliance, enterprise
  customers)? Changes whether RLS is a nice-to-have or mandatory. Ask around lesson 6.
- Is he deploying serverless? Materially changes the Prisma-vs-Drizzle verdict (cold
  starts, connection pooling). Ask before the ORM verdict lesson.
