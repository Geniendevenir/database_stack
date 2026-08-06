# Starting point: strong developer, near-zero SQL

Allan self-reports **near-zero SQL** — he has shipped software, but databases were
always someone else's problem or a hosted API. He did not hedge this, so treat it as
reliable rather than modest.

This sets the difficulty floor for the whole workspace: **no lesson may assume JOIN
fluency, transaction semantics, or index intuition until each has been demonstrated.**

## Implications

- The nine-tool comparison in [[MISSION.md]] cannot start with the tools. The axis the
  TypeScript tools differ on *is* proximity to SQL, so SQL literacy is a prerequisite
  for the comparison to mean anything, not a nice-to-have. Running order in `NOTES.md`
  reflects this.
- He chose a **weekend blitz** over spaced sessions. This is in tension with storage
  strength — blitzes build fluency that decays. Mitigation: reference documents are
  doing heavy lifting as the durable artifact, and post-blitz spacing should be
  proposed once the nine folders exist.
- Target project is a **multi-tenant SaaS with users and teams**, so every example
  should use that schema rather than generic `customers`/`orders` toys. Concrete and
  on-mission beats textbook.
- He arrived having already scaffolded nine empty folders — he thinks in comparisons
  and wants to build, not read. Lessons should end in something runnable.
