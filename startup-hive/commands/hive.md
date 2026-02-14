---
name: hive
description: "Activate the startup hive mind. Analyzes your challenge, assembles the right specialist team from 130+ cognitive architectures, and delivers a unified multi-expert analysis."
---

# /hive — Startup Hive Mind

Activate the startup hive mind to analyze a multi-domain challenge.

## Usage

```
/hive <challenge description>
```

## What Happens

1. The hive coordinator analyzes the challenge to identify relevant domains, keywords, and startup stage
2. It selects 3-7 specialists from the 130+ cognitive architecture collection
3. It presents the proposed team for approval before proceeding
4. Upon approval, it spawns parallel specialist workers — each loaded with the full cognitive architecture of their specialist role
5. Each specialist analyzes the challenge through their domain lens, producing structured output (Analysis, Recommendations, Risks, Action Items)
6. For complex challenges (3+ specialists), a synthesizer merges all outputs into a unified deliverable with deduplicated recommendations, resolved conflicts, and a prioritized action plan
7. The final deliverable includes an executive summary, themed findings, unified action plan, and risk matrix

## Examples

```
/hive We're a B2B SaaS startup at Series A preparing to expand from 100 to 1000 customers. Our infrastructure wasn't built for scale and our go-to-market strategy needs to evolve from founder-led sales to a repeatable motion.

/hive We need to pivot our consumer social app into an enterprise collaboration tool. We have 50k users, $2M runway, and a team of 8.

/hive Launching an AI-powered legal document review tool. Need to figure out product positioning, security requirements, pricing strategy, and go-to-market for a regulated industry.
```

## Spawn the Coordinator

Launch the `hive-coordinator` agent with the user's challenge. The coordinator handles all team selection, decomposition, specialist spawning, and synthesis autonomously.

Pass the full challenge description as the coordinator's task. Include any additional context the user has provided (startup stage, constraints, team size, industry, timeline).

The coordinator reads specialist prompt files from the repository (relative to the plugin: `../technical/`, `../product-strategy/`, etc.) and injects them into specialist workers at runtime.
