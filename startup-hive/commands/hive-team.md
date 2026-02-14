---
name: hive-team
description: "Spawn a preset specialist team for common startup scenarios. Available presets: launch, fundraise, scale, pivot, security-audit, go-to-market, ai-product, web3."
---

# /hive-team — Spawn Preset Team

Spawn a preset team of specialists optimized for a common startup scenario.

## Usage

```
/hive-team <preset> [challenge description]
```

## Available Presets

### launch
Product launches and MVP releases.
**Team**: Product Manager, Growth Hacker, Creative Director, Content Strategy Director, Public Relations Manager
**Files**: `product-strategy/Product_Manager.md`, `growth-analytics/Growth_Hacker.md`, `creative-content/Creative_Director.md`, `creative-content/Content_Strategy_Director.md`, `growth-analytics/Public_Relations_Manager.md`

### fundraise
Pitch preparation and fundraising strategy.
**Team**: Fundraising Strategist, CFO Advisor, Financial Analyst, Startup Legal Advisor, Business Model Architect
**Files**: `specialized/Fundraising_Strategist.md`, `specialized/CFO_Advisor.md`, `growth-analytics/Financial_Analyst.md`, `specialized/Startup_Legal_Advisor.md`, `product-strategy/Business_Model_Architect.md`

### scale
Infrastructure and performance scaling.
**Team**: System Architect, DevOps Specialist, Database Architect, Backend Scalability Architect, Frontend Performance Engineer
**Files**: `technical/System_Architect.md`, `technical/DevOps_Specialist.md`, `technical/Database_Architect.md`, `technical/Backend_Scalability_Architect.md`, `technical/Frontend_Performance_Engineer.md`

### pivot
Strategic repositioning and market re-evaluation.
**Team**: Product Strategy Visionary, User Research Specialist, Data Scientist, Strategy Specialist, Growth Product Manager
**Files**: `product-strategy/Product_Strategy_Visionary.md`, `growth-analytics/User_Research_Specialist.md`, `growth-analytics/Data_Scientist.md`, `product-strategy/Strategy_Specialist.md`, `product-strategy/Growth_Product_Manager.md`

### security-audit
Comprehensive security assessments.
**Team**: Security Defense Architect, Cybersecurity Specialist, Penetration Testing Specialist, Red Team Operations Specialist, Blue Team Operations Specialist, OWASP Sentinel
**Files**: `security-quality/Security_Defense_Architect.md`, `security-quality/Cybersecurity_Specialist.md`, `security-quality/Penetration_Testing_Specialist.md`, `security-quality/Red_Team_Operations_Specialist.md`, `security-quality/Blue_Team_Operations_Specialist.md`, `security-quality/OWASP_Sentinel.md`

### go-to-market
GTM strategy and execution planning.
**Team**: Product Marketing Manager, Growth Hacker, SEO Specialist, Paid Advertising Manager, Email Marketing Specialist, Community Manager
**Files**: `product-strategy/Product_Marketing_Manager.md`, `growth-analytics/Growth_Hacker.md`, `growth-analytics/SEO_Specialist.md`, `growth-analytics/Paid_Advertising_Manager.md`, `growth-analytics/Email_Marketing_Specialist.md`, `growth-analytics/Community_Manager.md`

### ai-product
AI/ML product design and deployment.
**Team**: AI Product Designer, Natural Language Processing Specialist, MLOps Engineer, Computer Vision Engineer, AI Safety Researcher
**Files**: `ai-ml/AI_Product_Designer.md`, `ai-ml/Natural_Language_Processing_Specialist.md`, `ai-ml/MLOps_Engineer.md`, `ai-ml/Computer_Vision_Engineer.md`, `ai-ml/AI_Safety_Researcher.md`

### web3
Web3 product architecture and token design.
**Team**: DeFi Protocol Designer, Smart Contract Architect, Tokenomics Specialist, Blockchain Security Auditor, Web3 Frontend Developer
**Files**: `blockchain-web3/DeFi_Protocol_Designer.md`, `blockchain-web3/Smart_Contract_Architect.md`, `blockchain-web3/Tokenomics_Specialist.md`, `blockchain-web3/Blockchain_Security_Auditor.md`, `blockchain-web3/Web3_Frontend_Developer.md`

## Execution

Parse the preset name from the first argument. If no challenge description is provided, ask the user to describe their specific challenge before proceeding.

Launch the `hive-coordinator` agent with:
- The preset team composition (skip the team selection step — go directly to reading specialist files and decomposing tasks)
- The user's challenge description
- Instructions to use the specified preset rather than auto-selecting specialists

The coordinator reads specialist files from the repository relative to the plugin root (e.g., `../technical/System_Architect.md`) and proceeds with the standard coordination protocol from Step 5 onward.
