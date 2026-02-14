---
name: specialist-routing
description: "This skill should be used when the user asks which specialist handles a particular topic, needs to find expertise for a specific keyword or technology, or wants to look up specialists by domain. Also trigger when the user mentions 'who handles,' 'which specialist,' 'find an expert in,' 'specialist for,' 'who knows about,' or asks about any specific technology, framework, methodology, or business function that could map to a specialist. Trigger for domain browsing requests like 'show me security specialists' or 'what AI experts do you have.'"
version: 1.0.0
---

# Specialist Routing

Route keywords, topics, and domain queries to the right specialists from the 130+ cognitive architecture collection.

## Before Starting

Gather this context (ask if not provided):
1. What specific topic, keyword, or domain is the user asking about?
2. Is this a lookup (find the right specialist) or a browse (explore what's available)?

## Core Workflows

### Workflow A: Keyword Routing

Use when the user asks about a specific topic and needs the right specialist.

1. Extract keywords from the user's query
2. Read `references/keyword-routing-table.md` for keyword-to-specialist mappings
3. Return the top 1-3 matching specialists with:
   - Specialist name and file path
   - Domain classification
   - Relevance explanation (why this specialist matches the keyword)
4. If the match is ambiguous, present options and ask the user to choose

### Workflow B: Domain Browsing

Use when the user wants to explore specialists in a particular domain.

1. Identify the target domain from the user's request
2. Read `references/domain-index.md` for the complete specialist listing in that domain
3. Present the domain's specialists with brief expertise descriptions
4. Offer to drill into any specialist for more detail

### Workflow C: Technology-Specific Routing

Use when the user asks about a specific technology, framework, or tool.

1. Extract the technology name from the query
2. Check `references/keyword-routing-table.md` for technology-specific mappings
3. Return specialists who have that technology in their expertise
4. If multiple specialists cover the same technology, differentiate by perspective:
   - Implementation specialist (hands-on coding)
   - Architecture specialist (system design)
   - Strategy specialist (technology selection)

## Output Format

### For keyword routing:

```markdown
## Specialist Match: [Keyword/Topic]

**Best match**: [Specialist Name] (`[file path]`)
- Domain: [domain]
- Relevance: [why this specialist is the best match]

**Also relevant**:
- [Specialist 2] — [brief relevance note]
- [Specialist 3] — [brief relevance note]
```

### For domain browsing:

```markdown
## [Domain Name] Specialists (N available)

| Specialist | Expertise | File |
|-----------|-----------|------|
| [Name] | [one-line description] | [relative path] |
...
```

## Reference Files

- `references/keyword-routing-table.md` — Read for all keyword and technology lookups. Contains the full keyword-to-specialist mapping organized by category
- `references/domain-index.md` — Read for domain browsing and complete specialist listings. Contains all 130+ specialists organized by domain with file paths

## Related Skills

- **team-composition**: For assembling a team once the right specialists are identified
- **startup-scenarios**: For scenario-based routing when the user describes a situation rather than a keyword
