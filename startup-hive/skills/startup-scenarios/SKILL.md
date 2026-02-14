---
name: startup-scenarios
description: "This skill should be used when the user describes a startup scenario involving launching a product, raising funding, scaling infrastructure, pivoting strategy, entering a new market, building an AI product, preparing for an audit, or navigating any startup milestone. Also trigger when the user mentions 'launching,' 'fundraising,' 'raising a round,' 'scaling,' 'pivoting,' 'go-to-market,' 'GTM strategy,' 'Series A preparation,' 'product-market fit,' 'runway,' 'burn rate,' 'growth stage,' 'pre-seed,' 'seed round,' 'IPO preparation,' or any startup lifecycle transition."
version: 1.0.0
---

# Startup Scenarios

Map startup scenarios and milestones to the right specialist teams and execution playbooks.

## Before Starting

Gather this context (ask if not provided):
1. What is the specific scenario or milestone? (launching, raising, scaling, pivoting, etc.)
2. What startup stage is the company at currently?
3. What constraints apply? (runway, team size, timeline, industry regulations)

## Core Workflows

### Workflow A: Scenario-to-Team Mapping

Use when the user describes a scenario and needs the right specialists.

1. Identify the primary scenario from the user's description
2. Read `references/scenario-playbooks.md` for the matching playbook
3. Determine if the scenario maps to a preset team or requires custom composition
4. Extract the recommended specialist team and execution sequence
5. Present the playbook overview with team composition
6. Hand off to the hive-coordinator for execution

### Workflow B: Stage Transition Planning

Use when the user is transitioning between startup stages.

1. Identify the current stage and target stage
2. Read `references/phase-mapping.md` for the transition requirements
3. Identify the critical capabilities needed during transition
4. Map capabilities to specialist teams (often 2-3 sequential sessions)
5. Present a multi-session plan with team compositions for each phase

### Workflow C: Scenario Diagnosis

Use when the user describes symptoms without naming a specific scenario.

1. Collect symptom descriptions (e.g., "growth is stalling," "team is burning out," "investors are asking hard questions")
2. Map symptoms to likely scenarios using the playbook triggers in `references/scenario-playbooks.md`
3. Present 1-3 possible scenarios with rationale
4. Let the user confirm which scenario matches their situation
5. Proceed with the confirmed scenario's playbook

## Startup Stage Reference

| Stage | Typical Characteristics | Common Scenarios |
|-------|------------------------|-----------------|
| Pre-seed | Idea, no product, 1-3 founders | Validation, first hire, initial fundraise |
| Seed | MVP, early users, small team | Product-market fit, seed round, first GTM |
| Series A | Product-market fit signals, 10-30 people | Scaling team, repeatable GTM, infrastructure |
| Series B | Proven model, 30-100 people | Market expansion, enterprise sales, platform |
| Growth | Market leader, 100+ people | IPO prep, international, M&A, optimization |

## Output Format

```markdown
## Scenario Analysis: [Scenario Name]

**Current Stage**: [stage]
**Scenario**: [description]
**Playbook**: [playbook name from references]

### Recommended Approach
[2-3 paragraph summary of the playbook execution strategy]

### Specialist Team
[Team composition table — delegates to team-composition skill]

### Execution Sequence
1. [Phase 1] — [specialists involved] — [expected output]
2. [Phase 2] — [specialists involved] — [expected output]
...

### Key Success Metrics
- [Metric 1]: [target]
- [Metric 2]: [target]
```

## Reference Files

- `references/scenario-playbooks.md` — Read when mapping a user scenario to an execution playbook. Contains 12+ playbooks with trigger conditions, team compositions, and execution sequences
- `references/phase-mapping.md` — Read when the user is transitioning between startup stages. Contains stage transition requirements and multi-session team plans

## Related Skills

- **team-composition**: For assembling the specialist team once the scenario is identified
- **specialist-routing**: For finding specific specialists when the scenario requires niche expertise
