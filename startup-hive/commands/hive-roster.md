---
name: hive-roster
description: "List all 130+ startup specialists available in the hive mind, optionally filtered by domain."
---

# /hive-roster — Specialist Roster

Display the full roster of available startup specialists.

## Usage

```
/hive-roster [domain]
```

## Domains

If a domain argument is provided, filter to that domain. Valid domains:

| Domain | Directory | Count |
|--------|-----------|-------|
| technical | `../technical/` | 31 |
| product | `../product-strategy/` | 8 |
| blockchain | `../blockchain-web3/` | 8 |
| ai | `../ai-ml/` | 5 |
| creative | `../creative-content/` | 12 |
| growth | `../growth-analytics/` | 16 |
| security | `../security-quality/` | 13 |
| business | `../specialized/` (business ops subset) | 16 |
| emerging | `../specialized/` (emerging tech subset) | 16 |

If no domain argument is provided, list all specialists grouped by domain.

## Execution

1. Read the domain index at `skills/specialist-routing/references/domain-index.md` within this plugin directory for the complete specialist listing
2. If a domain filter was provided, show only that section
3. If no filter, display all domains with specialist names and brief descriptions

## Output Format

```markdown
## Startup Hive Mind — Specialist Roster

### [Domain Name] (N specialists)
| Specialist | File | Expertise |
|-----------|------|-----------|
| [Name] | [relative path] | [one-line description] |
...

[Repeat for each domain or filtered domain]

**Total**: 130 specialists across 9 domains
**Tip**: Use `/hive <challenge>` to auto-select the right team, or `/hive-team <preset>` for a preset.
```
