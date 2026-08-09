# Strong architectural judgement, low SQL fluency — teach in that order

Allan pointed at `~/Project/42AI_Intra` as the real target. Its `docs/adr/` contains five
accepted ADRs and `docs/schema/membership-core.sql` — eight tables, one view, eleven enum
types, three partial unique indexes, an expression index, seven `CHECK` constraints,
per-edge delete behaviour, and 26 verified invariants.

**This is a more rigorous schema than most production systems ship with**, and it sits
alongside a `CONTEXT.md` glossary that bans imprecise words (`role`, `pole`, `permission`,
`delete a member`) and an ADR that self-corrects a predecessor on a Postgres keyword bug
found by *executing* the DDL rather than reviewing it.

## Why this supersedes half of LR-0001

[[0001-starting-point]] is still right that SQL fluency is near zero — he had written
`CREATE TABLE my_first_table (first_column text, second_column integer)` in `sql_lite/`
the same day. But it framed him as a beginner, and that framing is wrong in a way that
would produce bad lessons.

The accurate picture: **he can already reason about data modelling at a high level — he
just cannot yet read the artifact that encodes it.** The gap is notation and mechanism,
not judgement.

## Implications

- **Do not teach schema design from first principles.** He has done it, better than a
  lesson would. Teach him to *read* what he already owns: what
  `UNIQUE (department_id) WHERE position = 'Director'` prevents, why
  `numeric(4,1)` and not `float`, why the vacancy rule is an absent row.
- **Every example should come from `membership-core.sql`**, not from invented tables.
  He has a real schema with real subtleties; inventing toy ones wastes the advantage.
- **Pitch higher than a beginner course, but never assume syntax.** He will follow an
  argument about NULL semantics in unique constraints; he will not know `HAVING` exists.
- **The ORM comparison has a decisive axis, verified before building anything.** Prisma
  cannot express `CHECK` constraints in its schema at all
  ([prisma#3388](https://github.com/prisma/prisma/issues/3388), open since 2020) and needs
  a preview feature for partial indexes; Drizzle expresses all eight load-bearing features
  natively. Since ADR-0005 calls those constraints "load-bearing, not hygiene", this is a
  pass/fail result for issue #11 rather than a preference.
- **Corrects a wrong assumption in [[MISSION.md]]:** 42AI is single-tenant. Multi-tenancy
  and RLS are out of scope; departments are organisational units, not tenants, and
  ADR-0003 puts access control in the repository/serializer anyway.
- The workspace should use `CONTEXT.md`'s vocabulary — member, department, position,
  initiative, action — never the generic user/team/role. Two repos, one language.
