# Skill Prompt Audit Rubric

Use this rubric to evaluate every skill prompt as it's committed. Score each criterion, flag violations, and provide specific fix instructions.

---

## How to Use This Rubric

For each committed skill prompt:

1. Run through all sections below
2. Score each criterion: **PASS**, **WARN** (minor issue, non-blocking), or **FAIL** (must fix before shipping)
3. Write up findings using the Audit Report Template at the bottom
4. If any FAIL, return to the authoring agent with specific fix instructions

---

## Severity Tiers

Not all FAILs are equal. A broken trigger description is far more damaging than a missing line estimate on a reference file. Use these tiers to prioritize fixes:

| Tier | Meaning | Sections | Impact |
|---|---|---|---|
| **CRITICAL FAIL** | Blocks triggering or causes wrong-skill activation | 1 (Frontmatter & Triggering), 4 (Overlap & Boundaries) | Skill never fires, or fires when it shouldn't |
| **STANDARD FAIL** | Quality issue that degrades skill effectiveness | 2 (Structure & Length), 3 (Instruction Quality), 5 (Reference Files), 6 (Brand Voice) | Skill fires but produces subpar output |
| **MINOR FAIL** | Nice-to-have that affects edge cases or maintainability | 7 (Crisis/Reactive), 8 (Testability) | Skill works but has gaps in specific scenarios |

**Triage rule:** Fix all CRITICAL FAILs before shipping. Fix STANDARD FAILs before the next iteration. Track MINOR FAILs as improvements.

---

## 1. Frontmatter & Triggering

### 1.1 Description Quality — CRITICAL

The description is the single most important field. Claude undertriggers by default, so descriptions must be pushy.

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Includes specific trigger phrases | 5+ explicit phrases listed | 3-4 phrases | Generic or missing phrases |
| Covers adjacent concepts | Includes paraphrases and related terms user might say | Covers main terms only | Only exact-match terminology |
| Includes "even if" clause | Has language like "even if they don't explicitly say X" | — | Only triggers on exact terminology |
| Uses third-person voice | "This skill should be used when..." | — | "Use when...", "Load this skill when..." |
| No false-trigger risk | Clear enough to not fire on unrelated queries | Minor overlap with another skill (documented) | Broad enough to hijack unrelated queries |

**Test:** Read the description and ask: "If a user said [common paraphrase], would this trigger?" If the answer is "maybe not," the description needs work.

### 1.2 Name and Version

| Check | PASS | FAIL |
|---|---|---|
| Lowercase, hyphenated | `community-engagement` | `CommunityEngagement`, `community engagement` |
| Descriptive in 1-3 words | `community-crisis` | `skill-7`, `misc-tools` |
| Version field present | `version: 0.1.0` (semver format) | Missing or non-semver |

---

## 2. Structure & Length

### 2.1 SKILL.md Length

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Word count in range | < 2,000 words | 2,000–3,000 words | > 3,000 words (> 5,000 is hard fail) |
| Deep content in references | Templates, tool lists, platform guides are in `references/` | Some deep content in main body | Main body is a dumping ground |

### 2.2 Required Sections Present

| Section | Required? | Check |
|---|---|---|
| Frontmatter (name + description + version) | Yes | Present and complete |
| "Before Starting" / context gathering | Yes | Lists specific questions to ask |
| Core Workflows | Yes | At least one numbered workflow |
| Output Formats | Yes | Specifies deliverable structure |
| Reference Files | If references exist | "Read when" conditions specified |
| Related Skills | Yes | Cross-references with handoff descriptions |

### 2.3 File Structure

| Check | PASS | FAIL |
|---|---|---|
| SKILL.md at root of skill directory | `skill-name/SKILL.md` | Nested or misnamed |
| References in `references/` subdirectory | `skill-name/references/` | Scattered or flat |
| No unnecessary files | No README, CHANGELOG, INSTALLATION_GUIDE | Auxiliary docs present |

---

## 3. Instruction Quality

### 3.1 Imperative/Infinitive Form (Entire Body)

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Workflow steps use imperative verbs | "Draft a response," "Identify key voices" | Mixed imperative and passive | "You should consider," "It would be good to" |
| Steps are specific actions | "Post in owned community spaces within 2 hours" | "Engage with the community" (vague) | "Be authentic and responsive" (philosophy) |
| No second-person language anywhere in body | Zero instances of "you should," "you can," "you need to" | 1–2 minor instances in non-workflow sections | Second person used throughout |
| Non-workflow sections use imperative/infinitive | "Gather context before proceeding," "Read `references/tools.md` when..." | Mostly imperative with minor lapses | Narrative or conversational tone |

### 3.2 No Decorative Content

| Check | PASS | FAIL |
|---|---|---|
| No identity statements | — | "You are the voice and heartbeat of..." |
| No philosophy paragraphs | — | "We believe that community is an art..." |
| No mnemonic acronyms | — | "The ENGAGE framework: E - Explore..." |
| No emoji-heavy headers | Minimal or no emoji | "🎯 Areas of Mastery 🚀" |

### 3.3 Context Gathering

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Questions are specific | "What platform does the community live on?" | "Tell me about your community" (too open) | No context gathering at all |
| Questions determine workflow | Answers drive which workflow path to follow | Nice-to-know but don't change behavior | Questions are decorative |
| Reasonable number | 3-6 questions | 7-8 questions | 10+ questions (interrogation) |

### 3.4 Workflow Completeness

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Steps are sequenced logically | Clear order, each step builds on prior | Minor ordering issues | Random collection of tips |
| Edge cases addressed | Branching for common variations | Main path only | Only happy path, no variations |
| Output is specified at end | "Deliver a [format] containing [elements]" | Implied but not stated | No clear deliverable |

---

## 4. Overlap & Boundaries

### 4.1 No Duplication With Existing Skills

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Audited against existing skills | Documented what's new vs. existing | Minor overlap noted | Duplicates large sections of `social-content` or other skills |
| Clear boundary defined | "This skill handles X, not Y" | Boundary implied | Ambiguous — could fire instead of existing skill |

**How to discover existing skills to check against:**

1. List all skill directories in the project: find all directories containing a `SKILL.md` file
2. Read each skill's frontmatter `description` field
3. Compare the new skill's trigger phrases and workflows against each existing skill's description
4. Document any overlap found and how it was resolved (deduplicated, cross-referenced, or boundary clarified)

Do not maintain a hardcoded list of skills — it goes stale as skills are added or removed. Always discover the current set at audit time.

### 4.2 Related Skills Section

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Lists related skills | 2+ related skills listed | 1 related skill | No related skills section |
| Handoff descriptions are specific | "For creating platform-specific social posts" | "For social media" (vague) | Just skill names, no context |
| Boundaries are clear from cross-references | Reading the related skills section tells you what this skill does NOT do | Partial clarity | Confusing — unclear what goes where |

---

## 5. Reference Files

### 5.1 If References Are Mentioned

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| "Read when" condition specified | "Read when user needs to choose between platforms" | "See references for more" | No guidance on when to read |
| Content scope defined | Outline or description of what's in the file | Title only | No description of contents |
| Line estimate provided | "~200-300 lines" | — | No size guidance (risk of bloat) |
| Actually exists (or marked as TODO) | File is present or clearly marked for creation | — | Referenced but nonexistent and unmarked |

### 5.2 Reference File Quality (if file is included)

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Focused on one topic | Platform selection guide | Mixed topics in one file | Dumping ground |
| Actionable content | Templates, comparison matrices, checklists | Mostly narrative | Philosophy or background reading |
| Under 300 lines | < 250 lines | 250-300 lines | > 300 lines (needs TOC or split) |

---

## 6. Brand Voice Handling

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| No brand voice in SKILL.md body | — | Mild tone guidance in SKILL.md | Extensive voice/personality in skill |
| Voice placed correctly | In Project Instructions, User Preferences, or shared `brand-voice.md` | Not placed yet but not in skill body | Brand voice baked into skill instructions |
| If shared reference: pointed to from skill | "Read `references/brand-voice.md` before creating member-facing content" | — | Voice file exists but skill doesn't reference it |

---

## 7. Crisis / Reactive Skills (if applicable)

Only applies to skills handling time-sensitive or reactive scenarios.

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Triage before workflow | Severity assessment is first step | Triage exists but buried | Linear workflow forced on reactive scenario |
| Branching by severity/type | Different paths for different situations | Partial branching | One-size-fits-all response |
| Escalation criteria defined | Clear thresholds for escalating | Vague escalation guidance | No escalation path |

---

## 8. Testability

| Check | PASS | WARN | FAIL |
|---|---|---|---|
| Should-trigger prompts written | 5+ realistic prompts that should fire the skill | 3-4 prompts | No test prompts |
| Shouldn't-trigger prompts written | 3+ prompts that should NOT fire (with correct skill noted) | 1-2 prompts | No negative tests |
| Boundary cases included | At least 1 prompt testing the edge between this skill and an adjacent one | — | No boundary tests |

---

## Audit Report Template

Use this format for every audit:

```markdown
# Skill Audit: [skill-name]

**Auditor:** Claude
**Date:** [date]
**Commit/Version:** [reference]

## Summary

**Overall:** PASS / PASS WITH WARNINGS / FAIL
**Critical FAILs:** [count]
**Standard FAILs:** [count]
**Minor FAILs:** [count]
**Warnings:** [count]

## Findings

### [CRITICAL/STANDARD/MINOR] FAIL — [criterion name]
**What:** [specific issue]
**Where:** [line number or section]
**Fix:** [exact instruction for the authoring agent]

### WARN — [criterion name]
**What:** [specific issue]
**Where:** [line number or section]
**Suggestion:** [recommended improvement]

### Notable PASS
[Optional — call out anything particularly well done]

## Overlap Check

**Checked against:** [list of skills diffed]
**Duplications found:** [none / list]
**Boundary clarity:** [clear / needs work]

## Test Prompt Review

**Should-trigger coverage:** [X/Y pass]
**Shouldn't-trigger coverage:** [X/Y pass]
**Boundary cases:** [X/Y pass]
**Recommendation:** [ship / iterate descriptions / restructure]

## Action Items

1. [FAIL fix — blocking]
2. [FAIL fix — blocking]
3. [WARN fix — recommended]
```

---

## Quick Reference: Common Failures

| Failure | What It Looks Like | Fix |
|---|---|---|
| Weak description | "Helps manage communities" | Add 5+ trigger phrases, adjacent concepts, "even if" clause |
| Philosophy dump | "You are the heart of..." | Delete. Move voice to Project Instructions |
| Acronym framework | "The ENGAGE method: E - Explore..." | Flatten to numbered steps, delete acronym |
| SKILL.md too long | > 3,000 words in body | Move detailed content to `references/` files, target 1,500–2,000 words |
| Tool list in body | "Tools: Hootsuite, Buffer, Canva..." | Move to `references/tools.md` |
| Vague steps | "Engage authentically with members" | "Respond to all new posts within 4 hours. Ask follow-up questions on substantive threads." |
| No output format | Workflow ends without specifying deliverable | Add "Output Formats" section with skeletons |
| Missing overlap check | Duplicates `social-content` platform strategy | Audit against existing skills, remove duplicates, cross-reference |
| Linear crisis workflow | "Step 1: Understand. Step 2: Respond. Step 3: Monitor." | Add triage/severity assessment first, then branch |
| No test prompts | — | Write 5 should-trigger, 3 shouldn't-trigger, 1+ boundary |
