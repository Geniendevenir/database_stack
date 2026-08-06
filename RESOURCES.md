# Database & Data Layer Resources

Curated, high-trust only. Primary sources and official docs are preferred over blog
comparisons — the "X vs Y in 2026" genre is overwhelmingly SEO content with shallow or
recycled claims, and has been deliberately excluded.

## Knowledge — SQL fundamentals

- [Select Star SQL — Zi Chong Kao](https://selectstarsql.com/)
  Free interactive SQL book. Five chapters (~30 min each) over a real Texas death-row
  dataset, run in-browser with no signup. Best starting point for someone with minimal
  SQL. **Use for:** first contact with SELECT, aggregation, GROUP BY, and JOINs.

- [SQLBolt](https://sqlbolt.com/)
  20 short interactive lessons, browser-based. Drier than Select Star but more
  systematic. **Use for:** drilling syntax once the concepts have landed.

- [PostgreSQL Exercises](https://pgexercises.com/)
  Question-and-explanation exercises on one small dataset, CC BY-SA. Goes further than
  the above — window functions, recursive CTEs. **Use for:** retrieval practice and
  spacing after a concept has been taught; deliberately harder than it looks.

## Knowledge — PostgreSQL

- [PostgreSQL Official Documentation — Tutorial & SQL Language](https://www.postgresql.org/docs/current/tutorial.html)
  The primary source. Unusually well-written for official docs. **Use for:** anything
  where a blog and the docs disagree — the docs win.

- [Use The Index, Luke! — Markus Winand](https://use-the-index-luke.com/)
  Free web edition of *SQL Performance Explained*. The definitive developer-facing
  treatment of B-tree indexing. **Use for:** why a query is slow, what an index actually
  is ([Anatomy of an Index](https://use-the-index-luke.com/sql/anatomy)), and index
  ordering rules. Read before touching `EXPLAIN`.

- [Shipping multi-tenant SaaS using Postgres Row-Level Security — Nile](https://www.thenile.dev/blog/multi-tenant-rls)
  Practical walkthrough of RLS for tenant isolation, including the superuser/`BYPASSRLS`
  and view-ownership gotchas. **Use for:** the multi-tenancy decision, directly on-mission.
  Vendor blog — cross-check claims against the Postgres docs.

## Knowledge — TypeScript data layer

Official docs only. These tools move fast enough that third-party comparisons rot within
months.

- [node-postgres (`pg`) docs](https://node-postgres.com/) — the raw driver everything else sits on.
- [Kysely docs](https://kysely.dev/) — type-safe query builder, no ORM layer, no migrations built in.
- [Drizzle ORM docs](https://orm.drizzle.team/) — TypeScript-defined schema, SQL-shaped API, no engine binary.
- [Prisma docs](https://www.prisma.io/docs) — schema DSL plus generated client; the most abstracted of the four.

**Use for:** the four-tool comparison. Read each tool's own "why we exist" page — the
sharpest statement of a tool's tradeoffs is usually its own positioning, read skeptically.

## Knowledge — NoSQL

- [MongoDB Manual — Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/)
  Official guidance on embedding vs referencing. **Use for:** the document-model contrast
  against the relational benchmark schema.
- [Redis Documentation](https://redis.io/docs/latest/)
  **Use for:** understanding Redis as a data-structure server, not "a cache" — the
  distinction is the whole lesson.

## Knowledge — Architecture (the long game)

- [*Designing Data-Intensive Applications*, 2nd ed. — Kleppmann & Riccomini](https://dataintensive.net/)
  The canonical text on data system tradeoffs. [2nd edition announcement](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html).
  **Use for:** the *why* under every choice in this workspace. Not a weekend read — treat
  it as the after-the-blitz maintenance track, one chapter at a time.

## Wisdom (Communities)

- [r/PostgreSQL](https://reddit.com/r/PostgreSQL) — practitioner-heavy, low marketing.
  **Use for:** schema-design critique. Post your benchmark schema once it exists.
- [PostgreSQL Slack](https://postgres-slack.herokuapp.com/) / [official mailing lists](https://www.postgresql.org/list/)
  — where actual Postgres contributors answer. High signal, low tolerance for
  unresearched questions. **Use for:** questions you've already tried to answer yourself.
- [r/ExperiencedDevs](https://reddit.com/r/ExperiencedDevs) — **use for:** the stack-choice
  and architecture-judgement conversations, which is the mission proper.
- Drizzle and Prisma both run Discord servers linked from their docs homepages.
  **Use for:** tool-specific "is this the idiomatic way" questions.

## Gaps

- **No high-trust neutral comparison of Prisma/Drizzle/Kysely exists.** Everything found
  was SEO content or vendor-adjacent. *This is precisely why the nine-folder benchmark
  project is the right approach* — Allan will generate his own primary evidence.
- No strong free resource found yet on *when to stop using Postgres*. Most NoSQL material
  is vendor-published. DDIA is the honest fallback.
