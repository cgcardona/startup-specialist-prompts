# Skills Collection Modernization Guide

## Purpose

Step-by-step instructions for converting monolithic role-based prompts into modular, triggerable Claude skills. Moves from "one giant persona prompt loaded every time" to focused skills that fire when relevant and stay quiet when they're not.

This guide is written for the Community Content Manager prompt specifically, but the conversion rules generalize to any role-based prompt.

---

## Why Modernize?

The old format puts identity, philosophy, methodology frameworks, tech stacks, and communication principles in one document. Claude loads all of it whether the user needs a TikTok caption or a community health report. Skills fix this with progressive disclosure:

- **Metadata** (~100 words) — always visible, used for triggering decisions
- **SKILL.md** (~1,500–2,000 words, max 3,000) — loaded only when triggered
- **Reference files** (unlimited) — loaded only when needed within a triggered skill

---

## Step 1: Audit the Source Prompt

Before decomposing, map every section of the source prompt into one of four categories:

| Category | What Goes Here | Destination |
|---|---|---|
| **Actionable capability** | Workflows, procedures, how-to steps | → Skill SKILL.md |
| **Deep reference material** | Tool lists, platform comparisons, templates, metrics glossaries | → Skill `references/` files |
| **Persistent identity/voice** | Brand voice, tone, communication style, personality | → Project Instructions or `references/brand-voice.md` (shared) |
| **Decorative scaffolding** | Mnemonic acronyms, philosophy statements, identity declarations | → Delete |

### Audit of the Community Content Manager Prompt

| Source Section | Category | Action |
|---|---|---|
| Identity paragraph | Persistent identity | Move to Project Instructions |
| Philosophy paragraph | Decorative | Delete |
| Social Media Strategy & Execution | Actionable capability | Already covered by existing `social-content` skill — see overlap analysis below |
| Community Engagement & Growth | Actionable capability | → New `community-engagement` skill |
| Content Creation & Curation | Actionable capability | Partially in `social-content`, partially in `content-research-writer` — fill gaps only |
| Analytics & Community Intelligence | Actionable capability | → New `content-analytics` skill |
| COMMUNITY Content Framework | Decorative | Delete the acronym, extract any unique steps into relevant skills |
| ENGAGE Methodology | Mixed | Extract procedures into skills, delete the acronym wrapper |
| Technology Stack lists | Deep reference | → `references/tools.md` shared across skills |
| Communication Excellence section | Persistent identity | Move to Project Instructions or `references/brand-voice.md` |

---

## Step 2: Analyze Overlap With Existing Skills

Don't build what already exists. The existing `social-content` skill (809 lines) already covers:

**Already covered — do NOT duplicate:**
- Platform strategy for LinkedIn, Twitter/X, Instagram, TikTok, Facebook
- Content pillars framework
- Post templates and hook formulas for each platform
- Content repurposing system
- Content calendar structure and batching
- Engagement strategy (proactive engagement, relationship building, handling negativity)
- Analytics and optimization (metrics, weekly tracking, optimization actions)
- Algorithm tips per platform
- Reverse engineering viral content (6-step framework)
- Scheduling best practices

**Genuinely new in the source prompt — build these:**
- Community *platform* management (Discord, Slack, Circle — not social media platforms)
- Member onboarding, retention, and lifecycle management
- UGC campaign design and ambassador/advocacy programs
- Community events, AMAs, interactive engagement at the *community* level
- Sentiment analysis and community health metrics (distinct from social media analytics)
- Crisis communication and reputation management
- Influencer identification and micro-influencer partnership development

The dividing line: `social-content` handles **broadcasting** (one-to-many content on social platforms). The new skills handle **community** (many-to-many interaction in owned spaces) and **intelligence** (analyzing what the community is telling you).

---

## Step 3: Define the Skill Map

### Final Skill Decomposition

| Skill | What It Does | Key Trigger Phrases |
|---|---|---|
| `community-engagement` | Managing owned community spaces, member lifecycle, events, UGC campaigns, advocacy programs | "Discord server," "community management," "member onboarding," "retention," "AMA," "community events," "ambassador program," "community platform" |
| `content-analytics` | Community health metrics, sentiment analysis, engagement reporting, influencer identification | "engagement metrics," "sentiment analysis," "community health," "analytics report," "influencer identification," "community insights" |
| `community-crisis` | Reactive crisis communication, reputation management, negative sentiment response | "backlash," "crisis," "reputation," "negative comments," "PR issue," "community incident," "damage control" |

### Skills NOT Created (and why)

- **`ugc-advocacy`** — Folded into `community-engagement`. UGC campaigns and advocacy programs are part of the community lifecycle, not a standalone workflow. Separating them creates a triggering ambiguity (does "I want users to share their stories" trigger `ugc-advocacy` or `community-engagement`?).
- **Anything duplicating `social-content`** — The existing skill is comprehensive. If gaps are found during testing, extend it with new reference files rather than creating parallel skills.
- **`content-creation`** — Between `social-content` (platform posts), `content-research-writer` (long-form), and `community-engagement` (community-specific content), creation is covered. No orphan use case needs its own skill.

---

## Step 4: Build Each Skill

### File Structure

```
skill-name/
├── SKILL.md              # Required — core instructions (~1,500–2,000 words)
├── references/           # Optional — deep-dive docs loaded on demand
│   ├── specific-guide.md
│   └── templates.md
├── examples/             # Optional — complete, working examples
│   └── sample-output.md
├── scripts/              # Optional — executable utilities
│   └── validate.sh
└── assets/               # Optional — files used in output (not loaded into context)
    └── template.pptx
```

Create only the directories needed for each skill. Use this guide for placement:

| Directory | Contents | Loaded Into Context? | When to Use |
|---|---|---|---|
| `references/` | Documentation, schemas, guides | Yes, on demand | Detailed knowledge Claude needs to read while working |
| `examples/` | Working code, sample outputs | Yes, on demand | Complete examples users can copy and adapt |
| `scripts/` | Executable Python/Bash utilities | Executed, not always read | Deterministic tasks rewritten repeatedly |
| `assets/` | Templates, images, boilerplate | No — used in output | Files that get copied or modified into deliverables |

### SKILL.md Template

```markdown
---
name: skill-name
description: "This skill should be used when the user asks to [specific
phrase 1], [specific phrase 2], or [specific phrase 3]. Include specific
phrases, contexts, and adjacent concepts. Err on the side of pushy —
Claude undertriggers by default."
version: 0.1.0
---

# Skill Title

One sentence: what this skill does.

## Before Starting

Gather this context (ask if not provided):
1. [Essential question — what determines which workflow to use]
2. [Essential question — what constrains the output]
3. [Essential question — what does success look like]

## Core Workflows

### Workflow A: [Name]
1. Step (imperative verb)
2. Step
3. Step

### Workflow B: [Name]
1. Step
2. Step

## Output Formats

Specify what deliverables look like. Include a skeleton or example.

## Reference Files

- `references/file.md` — Read when [specific condition]

## Related Skills

- **skill-name**: For [specific adjacent use case]
```

### Conversion Rules

**1. Strip identity and philosophy.**

Source says: *"You are the voice and heartbeat of the startup's community..."*

Skill version: Delete. Brand voice goes in Project Instructions (project-scoped, detailed) or User Preferences (persistent across projects, lightweight). See "Handling Brand Voice" section below.

**2. Convert frameworks into imperative procedures.**

Source says: *"The COMMUNITY Content Framework: C - Connect, O - Optimize, M - Manage..."*

Skill version: Flatten the acronym. Extract any steps that aren't already in another skill. Write them as numbered imperatives:

```markdown
## Workflow
1. Research target community: platforms, demographics, engagement patterns
2. Develop content strategy aligned to community interests and business goals
3. Create and curate content (original + third-party + UGC)
4. Execute daily engagement: respond, facilitate, moderate
5. Measure: engagement rate, growth, sentiment, conversion
6. Adapt strategy based on data
```

If the acronym's steps map 1:1 to steps already in another skill, don't recreate them — just cross-reference.

**3. Write aggressively triggerable descriptions.**

The `description` field in frontmatter is the primary trigger mechanism. Be specific and slightly pushy.

Bad: `"Helps with community content management."`

Good: `"This skill should be used when the user asks to manage online communities, build engagement strategies, run Discord/Slack/Circle communities, plan AMAs or community events, design member onboarding flows, develop advocacy or ambassador programs, or improve member retention. Also trigger when user mentions 'community manager,' 'member lifecycle,' 'community platform,' 'brand advocates,' 'engagement strategy,' 'community health,' or 'user-generated content campaigns,' even if they don't explicitly say 'community.'"`

**4. Move deep content to reference files.**

Technology stacks, platform comparison matrices, template libraries, and metrics glossaries go in `references/`. The SKILL.md points to them with explicit "read when" conditions:

```markdown
## Reference Files
- `references/platform-selection.md` — Read when user needs to choose
  between community platforms or is evaluating a migration
- `references/engagement-templates.md` — Read when creating welcome
  messages, event announcements, UGC campaign briefs, or
  re-engagement sequences from scratch
- `references/tools.md` — Read when user asks for tool recommendations
  or needs to set up their community tech stack
```

**5. Keep SKILL.md under 2,000 words (3,000 max, 5,000 hard fail).**

If it's growing past 2,000 words, you're probably including reference material in the main body. Move it out. Budget the SKILL.md body roughly as:

- Purpose + context gathering: ~200 words
- Core workflows: ~800–1,200 words
- Output formats: ~200 words
- Reference pointers + related skills: ~200 words

The SKILL.md covers: triggering context, what to gather, core workflow steps, output format expectations, and pointers to reference files. Everything else lives in `references/`.

**6. Write the entire SKILL.md body in imperative/infinitive form.**

Not just workflow steps — the entire body. Never use second person ("you should," "you can," "you need to"). Use objective, instructional language throughout.

Bad: *"You should start by identifying the community platform."*
Bad: *"You can use sentiment analysis to track health."*

Good: *"Identify the community platform before proceeding."*
Good: *"Use sentiment analysis to track community health."*

This applies to context-gathering sections, output format descriptions, reference file pointers, and every other section — not just numbered workflow steps.

**7. Cross-reference related skills.**

Every skill ends with a Related Skills section. This helps Claude compose skills together when a user's request spans multiple capabilities:

```markdown
## Related Skills
- **social-content**: For creating platform-specific social posts
- **content-research-writer**: For long-form content feeding community channels
- **launch-strategy**: When community activation ties to a product launch
- **marketing-psychology**: For understanding engagement and participation drivers
- **onboarding-cro**: For optimizing member onboarding conversion
```

---

## Step 5: Handle Brand Voice

The source prompt's "Communication Excellence" section and identity paragraphs describe how the brand should sound: authentic, community-first, responsive, value-driven, inclusive.

This doesn't belong in any single skill — it applies across all of them. Three options, depending on scope:

| Approach | When to Use | How |
|---|---|---|
| **Project Instructions** | Brand voice is specific to one project (e.g., "managing Brand X's community") | Add voice guidelines directly to the project's instructions |
| **Shared reference file** | Multiple skills need the same voice guidelines | Create `references/brand-voice.md` in a shared location and point to it from each relevant skill |
| **User Preferences** | Voice is personal and applies everywhere (e.g., "I always write casually") | Add to User Preferences in Settings |

For startup community management, **Project Instructions** is usually the right choice. The voice guidelines are company-specific, detailed enough to need more than a one-liner, and shouldn't leak into unrelated conversations.

If using a shared reference file, each skill points to it:

```markdown
## Brand Voice
For tone and communication guidelines, read `references/brand-voice.md`
before creating any member-facing content.
```

---

## Step 6: Build the `community-crisis` Skill Correctly

Crisis communication is reactive and time-sensitive. The standard "gather context → follow workflow" pattern doesn't fit. This skill needs a triage-first structure:

```markdown
---
name: community-crisis
description: "This skill should be used when the user faces community
backlash, brand reputation issues, social media crises, negative sentiment
spikes, PR incidents, controversial posts, or any situation requiring rapid
community damage control. Also trigger for 'crisis communication,'
'reputation management,' 'community incident,' 'backlash,' 'damage
control,' or 'negative press.' Trigger even for mild phrasing like 'we're
getting some pushback' or 'people are upset about.'"
---

# Community Crisis Response

Helps triage, respond to, and recover from community crises and
reputation incidents.

## Triage First

Before anything else, assess severity:

### Severity Levels

**Level 1 — Noise**: A few negative comments, isolated complaints,
minor misunderstanding.
→ Respond thoughtfully. No escalation needed.

**Level 2 — Emerging Issue**: Pattern of negative sentiment, growing
thread, media pickup possible.
→ Draft response within 2 hours. Brief leadership. Monitor escalation.

**Level 3 — Active Crisis**: Viral negative content, media coverage,
significant community anger, potential legal/safety implications.
→ Immediate response. War room. All hands.

Ask the user:
1. What happened? (The triggering event)
2. How widespread is it? (Number of people, platforms affected)
3. Is it still escalating or stabilizing?
4. Has leadership been briefed?
5. Are there legal, safety, or regulatory implications?

Assign a severity level based on answers, then branch:

## Level 1 Response

1. Draft a direct, empathetic reply to the specific complaint
2. Address the factual issue — don't be defensive
3. If the complaint is valid, acknowledge it and state what you'll do
4. If it's a misunderstanding, clarify without condescension
5. Monitor for 24 hours to ensure it doesn't escalate

## Level 2 Response

1. Draft a public statement addressing the issue head-on
2. Prepare internal FAQ for community managers and support
3. Identify and engage constructively with key voices driving the conversation
4. Post proactively in owned community spaces (Discord, Slack, etc.)
5. Brief leadership with situation summary and recommended actions
6. Monitor hourly. Escalate to Level 3 if sentiment worsens or media picks up

## Level 3 Response

1. Activate crisis team: leadership, comms, legal, community, support
2. Pause all scheduled content across platforms
3. Draft official statement — empathetic, factual, action-oriented
4. Identify response channels: where is the conversation happening?
5. Deploy statement across all relevant channels simultaneously
6. Designate a single spokesperson for consistency
7. Set up real-time monitoring dashboard
8. Plan follow-up communication (24h, 48h, 1 week)
9. After resolution: conduct post-mortem, document lessons, update playbook

## Output Formats

- **Crisis Brief**: Situation → Severity → Audience Impact → Recommended Actions → Timeline
- **Public Statement**: Acknowledgment → Context → Action Being Taken → Commitment
- **Internal FAQ**: Question → Approved Answer (for community managers and support)
- **Post-Mortem**: Timeline → Root Cause → Response Assessment → Changes Made

## Reference Files

- `references/crisis-templates.md` — Statement templates by crisis type
  (product failure, offensive content, data breach, employee conduct, misinformation)
- `references/monitoring-setup.md` — How to set up real-time sentiment
  monitoring during an active crisis

## Related Skills

- **social-content**: For resuming normal content after crisis resolution
- **community-engagement**: For rebuilding trust in community spaces post-crisis
- **content-analytics**: For tracking sentiment recovery over time
```

The key structural difference: this skill **branches by severity** rather than following a single linear workflow. Triage comes before context-gathering because in a crisis, the first question is "how bad is this?" not "tell me about your brand."

---

## Step 7: Specify Reference Files

Don't just say "put it in a reference file." Define what each one contains.

### Shared Reference Files

These are referenced by multiple skills. Store them in a shared location or duplicate across skill directories:

**`references/brand-voice.md`** (~100-200 lines)
- Brand personality traits (3-5 adjectives with examples)
- Tone spectrum: how formal/casual by context (crisis vs. celebration vs. daily)
- Words and phrases to use / avoid
- Example messages showing voice applied to different scenarios
- Platform-specific voice adjustments (LinkedIn more professional, Discord more casual)

**`references/tools.md`** (~150-250 lines)
- Tool categories: management, creation, analytics, community platforms, live streaming
- For each tool: name, what it does, pricing tier, best for (team size / use case)
- Recommend based on user's budget, team size, and technical comfort
- Updated quarterly or when major tool changes happen

### `community-engagement` Reference Files

**`references/platform-selection.md`** (~200-300 lines)
- Comparison matrix: Discord vs. Slack vs. Circle vs. Facebook Groups vs. Reddit
- For each platform: strengths, weaknesses, best for (audience type, community size, use case)
- Migration considerations: when to move, how to move, what you lose
- Pricing breakdown for paid tiers
- Integration capabilities (what connects to what)

**`references/engagement-templates.md`** (~200-300 lines)
- Welcome messages (3 variants: casual, professional, product-focused)
- Onboarding sequences (Day 1, Day 3, Day 7 messages)
- Event announcement templates (AMA, workshop, challenge, meetup)
- UGC campaign brief template
- Re-engagement sequences for inactive members
- Ambassador program invitation template
- Monthly community newsletter template

**`references/metrics-glossary.md`** (~100-150 lines)
- Community health metrics: definitions, how to calculate, benchmarks
- Engagement metrics vs. growth metrics vs. sentiment metrics
- Platform-specific metric names mapped to universal concepts
- Red flags: metric patterns that indicate problems
- Reporting cadence recommendations

### `content-analytics` Reference Files

**`references/reporting-templates.md`** (~150-200 lines)
- Weekly community pulse template
- Monthly community report template (metrics → highlights → challenges → recommendations)
- Quarterly strategic review template
- Influencer/advocate identification scorecard
- Sentiment analysis report template

### `community-crisis` Reference Files

**`references/crisis-templates.md`** (~200-250 lines)
- Statement templates organized by crisis type:
  - Product failure / outage
  - Offensive content posted by brand
  - Data breach / privacy incident
  - Employee conduct issue
  - Misinformation / rumor
  - Community conflict / toxicity incident
- Each template: opening, body, action, closing
- Tone guidance per severity level

**`references/monitoring-setup.md`** (~100-150 lines)
- How to set up real-time monitoring during a crisis
- Key signals to watch: volume, sentiment, platform spread, media pickup
- Escalation thresholds: when Level 2 becomes Level 3
- De-escalation signals: when to resume normal operations

---

## Step 8: Test Triggering

Write test prompts and verify each skill triggers correctly (fires when it should) and doesn't false-trigger (stays quiet when it shouldn't).

### Test Prompts for `community-engagement`

**Should trigger:**
1. "Help me set up a Discord server for our product community"
2. "Our community retention is dropping — how do we re-engage inactive members?"
3. "I want to launch an ambassador program"
4. "Plan an AMA with our CEO for next week"
5. "What's a good onboarding flow for new community members?"
6. "We're moving from Slack to Circle, help me plan the migration"
7. "How do I get more user-generated content from our community?"

**Should NOT trigger:**
1. "Write me a LinkedIn post about our product launch" → `social-content`
2. "What's our engagement rate this month?" → `content-analytics`
3. "People are furious about the outage" → `community-crisis`
4. "Help me write a blog post about community building" → `content-research-writer`

### Test Prompts for `content-analytics`

**Should trigger:**
1. "Build me a monthly community report"
2. "How do I measure community health?"
3. "Our sentiment seems to be shifting — help me analyze it"
4. "Who are the top influencers in our space we should partner with?"
5. "Set up a dashboard for tracking community engagement"

**Should NOT trigger:**
1. "Help me plan next month's content calendar" → `social-content`
2. "People are complaining about the new update" → `community-crisis`
3. "How do I grow our Discord?" → `community-engagement`

### Test Prompts for `community-crisis`

**Should trigger:**
1. "We're getting a lot of backlash about our pricing change"
2. "A negative post about us is going viral on Twitter"
3. "How do we handle this PR situation?"
4. "We need a crisis communication plan"
5. "People are upset about the outage, what do we say?"

**Should NOT trigger:**
1. "How do I handle a rude comment on our post?" → `social-content` (handling negativity section)
2. "Our engagement is down this month" → `content-analytics`
3. "Plan a community event to rebuild trust" → `community-engagement`

### Evaluation Criteria

For each test prompt:
- Does the correct skill trigger? (Target: 90%+ of should-trigger prompts)
- Does it stay quiet on shouldn't-trigger prompts? (Target: 90%+ correct)
- If multiple skills could apply, does the most relevant one take priority?
- Does the skill ask the right context questions before proceeding?
- Is the output in the expected format?

Adjust descriptions if triggering accuracy is below target. Usually the fix is adding more trigger phrases to the description or making the skill boundary more explicit.

---

## Step 9: Generalization Notes

This guide was built around the Community Content Manager prompt, but the conversion rules apply to any role-based prompt. Additional considerations for other prompt types:

### Skills That Produce Files

If the skill's output is a document, spreadsheet, or presentation (not just conversational text), the SKILL.md should specify:
- Output file format and naming convention
- Whether to use a document creation skill (`docx`, `pptx`, `xlsx`) as a dependency
- Where to save outputs

### Skills That Use External Tools

If the skill needs to interact with Notion, Google Drive, Slack, or other integrations:
- State the required tool/integration in the description
- Include fallback behavior if the integration isn't connected
- Reference the tool's API patterns in a reference file, not the main SKILL.md

### Skills With Branching Logic

Like `community-crisis` above — if the workflow branches based on user input, use a triage/assessment step before the main workflow. Don't force a linear procedure on a naturally branching process.

### Skills With Subjective Outputs

Writing, design, and creative skills can't be tested with pass/fail assertions. For these:
- Test triggering accuracy (does it fire when it should?)
- Have a human evaluate 5-10 outputs for quality
- Iterate on the skill based on where outputs miss the mark

---

## Quality Checklist

Before finalizing any skill:

- [ ] **Description is aggressively triggerable** — includes specific phrases, adjacent concepts, and common paraphrases
- [ ] **Description uses third-person voice** — "This skill should be used when..." not "Use when..."
- [ ] **Frontmatter includes version** — `version: 0.1.0` (semver format)
- [ ] **SKILL.md is under 2,000 words** (3,000 max, 5,000 hard fail) — deep content is in reference files
- [ ] **Entire body uses imperative/infinitive form** — "Do X" not "You should consider X" — applies to all sections, not just workflow steps
- [ ] **No second-person language anywhere in body** — zero instances of "you should," "you can," "you need to"
- [ ] **No abstract philosophy or identity statements** — brand voice is in Project Instructions or a shared reference file
- [ ] **No mnemonic acronym frameworks** — just clear numbered steps
- [ ] **No duplication with existing skills** — overlap audit is documented
- [ ] **Context-gathering questions are listed upfront** — skill asks before acting
- [ ] **Output formats are specified** — with skeletons or examples
- [ ] **Reference files are specified** — with content outlines, line estimates, and "read when" conditions
- [ ] **Resource directories used appropriately** — `references/` for docs, `examples/` for working code, `scripts/` for utilities, `assets/` for output files
- [ ] **Related skills are cross-referenced** — with specific handoff descriptions
- [ ] **Test prompts are written** — at least 5 should-trigger and 3 shouldn't-trigger per skill
- [ ] **Triggering accuracy tested** — 90%+ correct on test prompts
- [ ] **Brand voice handled** — placed in Project Instructions, shared reference file, or User Preferences (not in skill body)

---

## Execution Order

1. **Audit** the source prompt (Step 1)
2. **Diff** against existing skills to identify genuine gaps (Step 2)
3. **Define** the skill map with clear boundaries (Step 3)
4. **Build** each SKILL.md following the template and conversion rules (Step 4)
5. **Handle** brand voice placement (Step 5)
6. **Write** reference files with specified content and line estimates (Step 7)
7. **Write** test prompts for each skill (Step 8)
8. **Test** triggering accuracy and output quality
9. **Iterate** descriptions and workflows based on test results
10. **Cross-reference** all related skills to ensure clean handoffs
