# CLAUDE.md

This file provides guidance for AI assistants working in the startup-specialist-prompts repository.

## Repository Overview

A collection of **130 AI specialist role prompts** for startup environments, organized across 8 domain directories. Each prompt defines a professional persona with domain expertise, methodology, and interaction patterns designed to be deployed as system prompts for AI agents. This is a **documentation-only repository** — all content is Markdown with no runtime code, build system, or dependencies.

**License**: MIT (Carlos Gabriel Cardona, 2025)

## Directory Structure

```
technical/              # 31 engineering specialists (Swift, Python, Rust, Go, etc.)
product-strategy/       # 8 product and strategy specialists
blockchain-web3/        # 8 blockchain and Web3 specialists
ai-ml/                  # 5 AI and machine learning specialists
creative-content/       # 12 creative and content specialists
growth-analytics/       # 16 growth and data specialists
security-quality/       # 13 security and quality assurance specialists
specialized/            # 35 specialists (legal, finance, HR, ops, emerging tech, meta-cognitive)
.cursor/commands/       # Cursor IDE custom prompts
```

## Prompt Format

There are two formats in use across the repository:

### Legacy "Cognitive Architecture" Format (most files)

```
# [Emoji] [Specialist Title]

**Identity**: [Theatrical persona paragraph]
**Philosophy**: [Worldview paragraph]

## [Emoji] Areas of Mastery
### **[Domain 1]**
- **[Bold label]** [description]
...

## [Emoji] Context Integration
[Startup adaptation paragraph]

## [Emoji] Methodology
### **[Process Name]**
1. [Step]...

### **[Acronym Framework]** (SWIFT, PRODUCT, SCALE, etc.)
- [Breakdown of acronym letters]

## [Emoji] Technology Stack
[Tools grouped by category]

## [Emoji] Communication Excellence
[Interaction principles]
```

### Modern Claude-Optimized Format (target for modernization)

```
# [Specialist Title]

[2-3 sentence direct expertise description — no theatrical language]

## Core Capabilities
[8-12 bullet points]

## Workflow
[5-7 numbered steps]

## Tools & Integrations
[Domain-specific tools only]

## How to Interact
[6-8 behavioral rules]

## Working Style
[Claude-native optimization notes]
```

The modernization process is documented in `skills-conversion.md`. Target length is 40-60% of the original.

## File Naming Conventions

- Specialist files: `Title_Case_With_Underscores.md` (e.g., `Smart_Contract_Architect.md`, `Frontend_Performance_Engineer.md`)
- Compound names use underscores between all words
- C++ specialist uses `Cpp_Developer.md` (no special characters in filenames)

## Working in This Repository

### Adding a New Specialist

1. Choose the appropriate domain directory
2. Create a file following the naming convention above
3. Use the modern format from `skills-conversion.md` for new prompts
4. Update the specialist count and listing in `README.md`

### Modernizing an Existing Specialist

Follow the transformation rules in `skills-conversion.md`:

1. Strip theatrical identity/philosophy — replace with direct expertise framing
2. Consolidate Areas of Mastery to 8-12 Core Capabilities bullets
3. Merge Methodology + Implementation Framework into a single Workflow (5-7 steps)
4. Remove acronym-based frameworks (PROFIT, SCALE, CREATE, etc.)
5. Keep only domain-specific tools (drop generic ones like Slack, Notion)
6. Rewrite Communication Excellence as concrete How to Interact rules
7. Add a Working Style section with Claude-native optimization notes
8. Remove emojis from headings, Context Integration section, and decorative horizontal rules

### Editing Prompts

- Preserve domain-specific expertise and technical accuracy
- Keep startup context (constraints, velocity, growth focus)
- Do not add runtime code, scripts, or dependencies — this is a content-only repo
- Do not modify `LICENSE.md`

## Commit Message Conventions

The repository uses emoji-prefixed commit messages for categorization:

- Commit messages often start with an emoji indicating the domain or change type
- Examples from history: `🚀 Transform 6 technical specialists...`, `✨ Complete Product Strategy Specialists`, `🔐 Add CryptoKit Developer specialist...`
- Descriptive messages summarizing what was added or changed

## Configuration Files

- `.markdownlint.json` — Markdown lint config (currently empty / no active rules)
- `.gitignore` — Minimal exclusion rules
- `.cursor/commands/` — Custom Cursor IDE prompts (Role Prompt Creator)

## No Build/Test/CI

This repository has no:
- Package manager (no package.json, requirements.txt, etc.)
- Build scripts or task runners
- Test suites
- CI/CD pipelines or GitHub Actions
- Pre-commit hooks

Validation is manual: review prompt structure, verify domain accuracy, check formatting consistency.
