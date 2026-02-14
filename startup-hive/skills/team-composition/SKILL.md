---
name: team-composition
description: "This skill should be used when the user asks to assemble a team of specialists, choose which experts to consult, compose a specialist panel, or select a team preset. Also trigger when the user mentions 'which specialists,' 'expert team,' 'team composition,' 'assemble a team,' 'who should I consult,' 'specialist panel,' 'multi-expert,' 'hive team,' or any of the preset names (launch, fundraise, scale, pivot, security-audit, go-to-market, ai-product, web3). Trigger even when the user asks 'who can help with X' or 'what specialists do you have for Y.'"
version: 1.0.0
---

# Team Composition

Select and compose specialist teams from the 130+ cognitive architecture collection for startup challenges.

## Before Starting

Gather this context (ask if not provided):
1. What challenge or domain needs specialist input?
2. What is the startup stage (pre-seed, seed, Series A, growth, scale)?
3. Are there constraints (budget, timeline, team size) that affect team composition?

## Core Workflows

### Workflow A: Preset Team Selection

Use when the challenge maps cleanly to one of the 8 preset teams.

1. Match the challenge description to preset categories
2. Read `references/team-presets.md` for the full preset composition including file paths
3. Present the preset team with each specialist's role and assigned facet
4. Confirm with the user before proceeding
5. Pass the team to the hive-coordinator for execution

### Workflow B: Custom Team Assembly

Use when the challenge spans multiple domains or no preset fits cleanly.

1. Identify the 2-4 primary domains the challenge touches
2. Read `references/specialist-synergies.md` for natural pairings
3. Select 3-7 specialists based on:
   - Direct relevance to a challenge facet
   - Synergy with other selected specialists
   - Coverage of all major challenge dimensions
4. Verify no critical domain is left unaddressed
5. Present the custom team with rationale for each selection
6. Confirm with the user before proceeding

### Workflow C: Team Adjustment

Use when the user wants to modify a proposed or active team.

1. Review the current team composition
2. Identify the user's concern (missing expertise, too many specialists, wrong focus)
3. Suggest additions, removals, or replacements
4. Re-validate synergies and coverage after changes
5. Present the adjusted team

## Team Size Guidelines

| Challenge Complexity | Team Size | Synthesis |
|---------------------|-----------|-----------|
| Single-domain, focused question | 1-2 specialists | Skip synthesizer |
| Multi-domain, defined scope | 3-5 specialists | Full synthesis |
| Complex, ambiguous challenge | 5-7 specialists | Full synthesis with sequential chains |

## Output Format

```markdown
## Proposed Team: [Challenge Summary]

**Preset**: [preset name] or **Custom**
**Size**: N specialists
**Synthesis**: Required / Not needed

| # | Specialist | Domain | Assigned Facet |
|---|-----------|--------|----------------|
| 1 | [Name] | [Domain] | [What they'll analyze] |
| 2 | [Name] | [Domain] | [What they'll analyze] |

**Synergies**: [Brief note on how specialists complement each other]
**Coverage gaps**: [Any domains not covered and why that's acceptable]
```

## Reference Files

- `references/team-presets.md` — Read when the user requests a preset team or the challenge matches a common scenario
- `references/specialist-synergies.md` — Read when composing a custom team to identify natural specialist pairings

## Related Skills

- **startup-scenarios**: For mapping startup milestones to appropriate teams
- **specialist-routing**: For keyword-based specialist lookup when team composition starts from a specific topic
