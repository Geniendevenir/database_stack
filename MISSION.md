# Mission: Database & Data Layer Architecture

## Why

Allan is building a multi-tenant SaaS (users, teams, roles, permissions) and wants to
choose its data layer deliberately rather than defaulting to whatever tutorial he read
last. The deeper goal is architectural judgement: being the person on a team who can say
*"Postgres with Drizzle, and Redis only for sessions — here's why"* and defend it under
questioning.

The vehicle is a benchmark project: one fixed SaaS schema, implemented nine times across
SQL, PostgreSQL, Prisma, Drizzle, Kysely, `pg`, Redis, MongoDB, and NoSQL modelling. Same
problem, nine tools — so the differences between the tools become the lesson.

## Success looks like

- Can read and write SQL — JOINs, aggregates, transactions — without an ORM in the way.
- Can implement the benchmark schema (users → teams → memberships → resources) in each
  of the nine tool folders, and explain what each tool made easy and what it hid.
- Can articulate the real axis the TypeScript tools differ on: how much SQL they let you
  see, and what that abstraction costs at runtime and at 2am.
- Can decide multi-tenancy strategy (shared schema + `tenant_id`, RLS, schema-per-tenant)
  for his own SaaS and say why the others were rejected.
- Can name the moment a relational database stops being the right answer — and reach for
  Redis or Mongo for a *reason*, not a vibe.

## Constraints

- **Weekend blitz** format: concentrated sessions, then maintenance. Lessons must be
  completable fast and stack into a single coherent build.
- **Starting from near-zero SQL.** Has shipped code but databases were someone else's
  problem. This sets the difficulty floor — no lesson may assume JOIN fluency until it
  has been demonstrated.
- Environment: Docker, Node 20+, TypeScript. Everything runs locally, no cloud accounts.
- Nine tools is a lot of surface area. Depth beats coverage — a half-understood Prisma is
  worth less than a well-understood `pg`.

## Out of scope (for now)

- Sharding, replication, and distributed consensus. Interesting, but not decisions this
  SaaS will face before it has users.
- Data warehousing / OLAP (ClickHouse, DuckDB, Snowflake). Different problem shape.
- Vector databases and embeddings.
- Kubernetes, managed-DB pricing, and production ops. The mission is *choosing* the
  stack, not operating it at scale.
