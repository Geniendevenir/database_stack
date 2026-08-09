# Mission: Database & Data Layer Architecture

## Why

Allan is building the **42AI member portal** (`~/Project/42AI_Intra`) — a real association
portal replacing Notion, with members, departments, initiatives and volunteering. Its
schema is already designed and argued through five ADRs. What is *not* yet decided is
[#11](https://github.com/Geniendevenir/42AI_Intra/issues/11): the data layer it ships on.

He needs to make that call and defend it. The deeper goal is architectural judgement:
being the person who can say *"Postgres with Drizzle, and here is the specific guarantee
Prisma would have cost us"* — and be right.

The vehicle is a benchmark project: the **real** `membership-core.sql`, implemented nine
times across SQL, PostgreSQL, `pg`, Kysely, Drizzle, Prisma, Redis, MongoDB and a NoSQL
write-up. Same schema, nine tools, so the differences between the tools become the lesson.

The schema is unusually well-suited to this. ADR-0005 states the Postgres dialect *"is not
a placeholder"* and its constraints are *"load-bearing, not hygiene"* — which converts the
tool comparison from a taste question into a pass/fail one.

## Success looks like

- Can read every line of `membership-core.sql` and say what each constraint prevents —
  the schema stops being something he approved and becomes something he owns.
- Can read and write SQL — JOINs, aggregates, transactions — without an ORM in the way.
- Can implement the schema and the five benchmark queries in each of the nine folders,
  and explain what each tool made easy and what it hid.
- Can answer **#11 with evidence**: a written recommendation naming which of the eight
  load-bearing Postgres features each tool can express, and where the rest end up.
- Can name the moment a relational database stops being the right answer — and reach for
  Redis or Mongo for a *reason*, not a vibe.

## Constraints

- **Weekend blitz** format: concentrated sessions, then maintenance. Lessons must be
  completable fast and stack into a single coherent build.
- **Starting from near-zero SQL, but strong on architecture.** He drove a five-ADR design
  process producing a schema more rigorous than most production systems, yet cannot yet
  read the SQL that expresses it. Teach the *mechanism under decisions already made
  correctly* — not design from first principles. See LR-0002.
- Environment: Docker, Node 20+, TypeScript. Everything runs locally, no cloud accounts.
- Nine tools is a lot of surface area. Depth beats coverage — a half-understood Prisma is
  worth less than a well-understood `pg`.

## Out of scope (for now)

- **Multi-tenancy and RLS.** 42AI is a single association, not a multi-tenant SaaS —
  departments are organisational units, not tenants. ADR-0003 further places access
  control in the repository/serializer, not the database. An earlier version of this
  mission assumed otherwise; it was wrong.
- Sharding, replication, and distributed consensus. Interesting, but not decisions a
  55-member portal will face.
- Data warehousing / OLAP (ClickHouse, DuckDB, Snowflake). Different problem shape.
- Vector databases and embeddings.
- Kubernetes, managed-DB pricing, and production ops. The mission is *choosing* the
  stack, not operating it at scale.
