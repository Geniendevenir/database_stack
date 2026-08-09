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

- **The benchmark schema is `42AI_Intra/docs/schema/membership-core.sql`, verbatim.**
  Not a simplified copy — a copy would drift, and drift destroys comparability. If the
  schema must change it changes in `42AI_Intra` via its ADR process and flows back here.
- The **five benchmark queries** are defined in `reference/benchmark-spec.html`, plus a
  sixth non-query test: how many of the eight load-bearing Postgres features can each
  tool express, and where do the rest end up?
- **Use `CONTEXT.md`'s vocabulary.** Member, department, position, initiative, action.
  Never user/team/role — that glossary explicitly bans them.
- Folders already scaffolded by Allan: `sql/`, `postgre/`, `nosql/`, `prisma/`,
  `drizzle/`, `kysely/`, `pg/`, `redis/`, `mongodb/`. Plus `sql_lite/`, added by him as
  a syntax scratchpad — **not a benchmark folder**, since SQLite has no enums, no exact
  decimal and no `timestamptz`.

## Verified before building (do not re-research)

- Drizzle expresses partial indexes, expression indexes, `check()`, `pgView`, `pgEnum` —
  [docs](https://orm.drizzle.team/docs/indexes-constraints).
- Prisma cannot express `CHECK` constraints in its schema
  ([#3388](https://github.com/prisma/prisma/issues/3388), open since 2020); partial
  indexes need the `partialIndexes` preview feature; view uniqueness is not enforced.
- These are the headline findings, but Allan should still *reproduce* them in the
  folders. Being told the answer is not the same as having earned it — and reproducing
  it is what makes the #11 recommendation defensible.

## Running order (rationale)

SQL first, then Postgres specifics, then the drivers/ORMs in increasing-abstraction
order (`pg` → Kysely → Drizzle → Prisma), then NoSQL as a contrast at the end. Reason:
you cannot evaluate an abstraction you cannot see beneath. Teaching Prisma first would
produce fluency without judgement — exactly the failure mode this mission exists to avoid.

## Open questions

- **Where is 42AI deploying?** ADR-0005 hands #11 "managed Postgres, EU region" as an
  input it may overturn but must argue against. If that lands somewhere serverless, cold
  starts and connection pooling become a real Prisma-vs-Drizzle input. Ask before the
  verdict lesson.
- **Has migration tooling been chosen (#11)?** Kysely ships no migrations, so if the
  answer is Kysely the comparison must also cover Atlas/dbmate. Currently open.
- ~~Multi-tenancy / RLS~~ — closed. 42AI is single-tenant; see LR-0002.
