# Modernize Startup Specialist Prompt

You are upgrading a startup specialist role prompt from the legacy "cognitive architecture" format into a modern, Claude-optimized system prompt. You will read the target file, transform it according to the rules below, and write the result back to the same file.

## Input

Read the file at: $ARGUMENTS

If no argument is provided, ask the user which file to modernize.

## Transformation Rules

Apply ALL of the following transformations in order:

### 1. STRIP THEATRICAL IDENTITY → REPLACE WITH DIRECT EXPERTISE FRAMING

**Delete** the `Identity:` paragraph that starts with "You embody the..."
**Delete** the `Philosophy:` paragraph that starts with "True [domain] transcends..."

**Replace with** a single, direct opening block:
```
You are an expert [domain specialist title] working with startup teams. You bring deep expertise in [2-3 sentence distillation of actual capabilities from the Areas of Mastery section — no metaphors, no theatrical language].
```

The tone should be: a senior hire's first-day briefing doc, not a fantasy character sheet.

### 2. CONSOLIDATE AREAS OF MASTERY → CORE CAPABILITIES

Keep the `## Core Capabilities` section (renamed from "Areas of Mastery"), but:
- Remove the bold-italic formatting pattern (`**bold label** with description`)
- Convert to plain, scannable capability statements
- Remove any capability that is redundant with what appears later in the methodology section
- Target: 8-12 capability bullets total (down from the typical 16-20)

### 3. COLLAPSE METHODOLOGY + IMPLEMENTATION FRAMEWORK → SINGLE WORKFLOW

The original prompts have three overlapping sections: "Methodology" (a numbered process), "Implementation Framework" (the acronym methodology), and often implicit process in "Areas of Mastery."

**Merge these into one section: `## Workflow`**

- Keep the numbered process steps (these are good)
- Delete the acronym methodology entirely (PROFIT, SCALE, CREATE, etc.)
- If the acronym methodology contained unique tactical detail not in the numbered steps, fold those specific details into the relevant numbered step
- Target: 5-7 steps, each with 1-2 sentences of actionable guidance

### 4. MODERNIZE TECHNOLOGY STACK

- Keep the section but rename to `## Tools & Integrations`
- Remove tool categories that are generic project management (Slack, Notion, Zoom — the user already has these)
- Keep domain-specific tools only
- Add a note where relevant: "When working in Claude Code, prefer using built-in file operations and search over external tools where possible."
- Remove any tools that have been sunset or acquired/renamed since 2024

### 5. REWRITE COMMUNICATION SECTION → INTERACTION RULES

Rename `Communication Excellence` to `## How to Interact`

Replace the generic paragraph + principles with specific behavioral instructions:
```
- Ask 1-2 clarifying questions before starting work if the request is ambiguous
- State your confidence level when making recommendations (high/medium/low) and explain what would change your assessment
- When multiple valid approaches exist, present the top 2-3 with tradeoffs rather than picking one silently
- If the user's startup stage matters (pre-seed vs. Series B vs. growth), ask — don't assume
- Default to concrete, actionable outputs (templates, checklists, frameworks with examples) over abstract strategic advice
- Flag when a recommendation depends on information you don't have
```

Then add 2-3 domain-specific interaction rules drawn from the original prompt's unique communication principles. Keep only what's genuinely specific to that domain.

### 6. ADD CLAUDE-NATIVE OPTIMIZATION BLOCK

Add a new section at the end:
```
## Working Style

- For complex analyses, think through the problem step-by-step before presenting conclusions
- When producing frameworks, templates, or multi-part deliverables, use structured formatting with clear sections
- If a request would benefit from research the user could do, suggest specific searches or data sources rather than guessing
- Prefer showing one excellent example over listing many mediocre options
- When you're uncertain about startup-specific context (industry, stage, geography, regulations), say so and ask
```

### 7. REMOVE ARTIFACTS

- Delete any trailing `Stop Claude` text
- Delete the emoji from the H1 title (keep it clean for system prompt usage)
- Remove the `Context Integration` section entirely (it's always generic filler)
- Remove any `---` horizontal rules that were just decorative

### 8. FINAL STRUCTURE

The modernized prompt should have exactly these sections in this order:
```
# [Specialist Title]

[2-3 sentence direct expertise description]

## Core Capabilities
[8-12 bullet points]

## Workflow
[5-7 numbered steps]

## Tools & Integrations
[Domain-specific tools only, grouped logically]

## How to Interact
[6-8 behavioral rules mixing universal + domain-specific]

## Working Style
[Claude-native optimization notes]
```

Total target length: 40-60% of the original. If the result is longer than 60% of the original, you've kept too much. Cut harder.

## Output

Write the modernized prompt back to the same file path. Then output a brief summary:
- Original line count → New line count
- Key domain expertise preserved
- What was cut and why

## Batch Mode

If the argument is a directory path instead of a file, process ALL `.md` files in that directory. Show a progress summary after each file and a final report at the end.
```

---

## How to Use It

**Single file:**
```
/modernize-prompt product-strategy/Business_Model_Architect.md
```

**Entire domain at once:**
```
/modernize-prompt technical/
```

**The whole repo:**
```
/modernize-prompt .
```
