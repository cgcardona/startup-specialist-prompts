---
name: hive-status
description: "Show the current hive mind session status including active team composition, specialist progress, and session context."
---

# /hive-status — Session Status

Display the current state of any active hive mind session.

## Usage

```
/hive-status
```

## Execution

Check the current conversation context for any active or recently completed hive session. Report:

1. **Active Session** — Whether a hive session is currently in progress
2. **Challenge** — The original challenge being analyzed
3. **Team Composition** — Which specialists were selected and their assigned facets
4. **Progress** — Which specialists have completed, which are pending
5. **Startup Context** — Identified stage, constraints, and parameters

## Output Format

### When a session is active:

```markdown
## Hive Mind Session Status

**Status**: In Progress
**Challenge**: [original challenge summary]
**Startup Stage**: [identified stage]
**Team Size**: N specialists

### Specialists
| # | Specialist | Facet | Status |
|---|-----------|-------|--------|
| 1 | [Name] | [assigned focus] | Complete / In Progress / Pending |
| 2 | [Name] | [assigned focus] | Complete / In Progress / Pending |
...

### Session Parameters
- **Preset Used**: [preset name or "custom"]
- **Synthesis**: [pending / complete / skipped (simple query)]
```

### When no session is active:

```markdown
## Hive Mind Session Status

**Status**: No active session

Start a new session:
- `/hive <challenge>` — Auto-select specialists for your challenge
- `/hive-team <preset>` — Use a preset team (launch, fundraise, scale, pivot, security-audit, go-to-market, ai-product, web3)
- `/hive-roster` — Browse available specialists
```
