# Scenario Playbooks

Execution playbooks mapping common startup scenarios to specialist teams, execution sequences, and success metrics.

---

## 1. Product Launch

**Triggers**: "launching," "MVP release," "product launch," "beta launch," "feature release," "going live"
**Preset**: `launch`
**Typical Stage**: Seed to Series A

### Execution Plan
1. **Scope**: Product Manager defines launch scope, feature set, and success criteria
2. **Brand + Content** (parallel): Creative Director develops launch visual identity; Content Strategy Director plans launch content calendar
3. **Distribution**: Growth Hacker designs launch growth loops, referral mechanics, and channel strategy
4. **Amplification**: Public Relations Manager executes press strategy, media outreach, and thought leadership

### Success Metrics
- Day-1 signups / downloads
- Press coverage count and reach
- Referral loop activation rate
- Week-1 retention rate

---

## 2. Fundraising Round

**Triggers**: "raising a round," "fundraising," "pitch deck," "investor meetings," "Series A prep," "seed round," "due diligence"
**Preset**: `fundraise`
**Typical Stage**: Pre-seed to Series B

### Execution Plan
1. **Financial Foundation** (parallel): Financial Analyst builds financial model; CFO Advisor structures unit economics narrative
2. **Business Model**: Business Model Architect validates and optimizes revenue model and pricing
3. **Pitch Strategy**: Fundraising Strategist develops pitch narrative, identifies target investors, structures the round
4. **Legal Prep**: Startup Legal Advisor reviews corporate structure, equity table, and prepares for term sheet negotiations

### Success Metrics
- Investor meeting conversion rate
- Time to term sheet
- Valuation achieved vs. target
- Round close timeline

---

## 3. Infrastructure Scaling

**Triggers**: "scaling," "performance issues," "infrastructure," "growing too fast," "can't handle traffic," "database bottleneck"
**Preset**: `scale`
**Typical Stage**: Series A to Growth

### Execution Plan
1. **Architecture Assessment**: System Architect evaluates current architecture, identifies bottlenecks, designs target state
2. **Backend + Data** (parallel): Backend Scalability Architect designs microservice decomposition; Database Architect optimizes data layer
3. **Infrastructure**: DevOps Specialist designs deployment automation, monitoring, and scaling infrastructure
4. **Frontend**: Frontend Performance Engineer optimizes client-side performance, CDN strategy, and loading

### Success Metrics
- P95 latency target
- Throughput capacity (requests/sec)
- Infrastructure cost per user
- Deployment frequency and reliability

---

## 4. Strategic Pivot

**Triggers**: "pivoting," "changing direction," "product isn't working," "need to pivot," "market shift," "repositioning"
**Preset**: `pivot`
**Typical Stage**: Seed to Series A

### Execution Plan
1. **Research** (parallel): Data Scientist analyzes usage data and identifies patterns; User Research Specialist conducts user interviews and identifies unmet needs
2. **Strategy** (parallel): Product Strategy Visionary synthesizes research into pivot options; Strategy Specialist evaluates competitive landscape for each option
3. **Execution Plan**: Growth Product Manager develops execution roadmap for chosen pivot direction

### Success Metrics
- Time from pivot decision to new product validation
- User engagement metrics for new direction
- Runway consumed during pivot
- Product-market fit score (Sean Ellis test)

---

## 5. Security Assessment

**Triggers**: "security audit," "penetration test," "compliance," "SOC 2," "security review," "vulnerability assessment"
**Preset**: `security-audit`
**Typical Stage**: Series A to Growth

### Execution Plan
1. **Threat Model**: Security Defense Architect maps attack surface and designs threat model
2. **Offensive** (parallel): Penetration Testing Specialist tests for exploitable vulnerabilities; Red Team Operations Specialist simulates adversary attack paths
3. **Standards** (parallel): OWASP Sentinel audits against web security standards; Cybersecurity Specialist reviews application security posture
4. **Defense**: Blue Team Operations Specialist designs detection, monitoring, and incident response plan

### Success Metrics
- Critical vulnerabilities found and remediated
- OWASP Top 10 compliance score
- Mean time to detect (MTTD) improvement
- Compliance readiness (SOC 2, etc.)

---

## 6. Go-to-Market

**Triggers**: "go-to-market," "GTM strategy," "market entry," "new market," "demand generation," "customer acquisition"
**Preset**: `go-to-market`
**Typical Stage**: Seed to Series B

### Execution Plan
1. **Positioning**: Product Marketing Manager defines positioning, messaging, and ICP (ideal customer profile)
2. **Channel Strategy**: Growth Hacker identifies and prioritizes acquisition channels
3. **Channel Execution** (parallel): SEO Specialist builds organic strategy; Paid Advertising Manager designs paid campaigns; Email Marketing Specialist creates lifecycle sequences
4. **Community**: Community Manager activates community-led growth

### Success Metrics
- Customer acquisition cost (CAC)
- Channel-specific conversion rates
- Organic traffic growth rate
- Community engagement and referral metrics

---

## 7. AI Product Development

**Triggers**: "AI product," "ML feature," "building with AI," "LLM," "machine learning," "AI-powered," "NLP feature"
**Preset**: `ai-product`
**Typical Stage**: Any

### Execution Plan
1. **Product Vision**: AI Product Designer defines human-AI interaction patterns and AI UX strategy
2. **Domain Architecture** (parallel): NLP Specialist designs language processing pipelines; Computer Vision Engineer designs visual processing architecture (if applicable)
3. **Deployment**: MLOps Engineer designs model serving, monitoring, and retraining infrastructure
4. **Safety Review**: AI Safety Researcher audits for bias, safety, and ethical concerns

### Success Metrics
- Model accuracy / performance metrics
- User satisfaction with AI features
- Inference latency and cost
- Bias and safety audit results

---

## 8. Web3 Product Architecture

**Triggers**: "web3," "blockchain," "token," "DeFi," "smart contract," "DAO," "dApp," "tokenomics"
**Preset**: `web3`
**Typical Stage**: Any

### Execution Plan
1. **Token Design**: Tokenomics Specialist designs token economics and incentive structures
2. **Protocol + Contracts** (parallel): DeFi Protocol Designer architects protocol mechanics; Smart Contract Architect develops contract architecture
3. **Security**: Blockchain Security Auditor reviews contract security and attack vectors
4. **Frontend**: Web3 Frontend Developer designs dApp interface and wallet integration

### Success Metrics
- Total Value Locked (TVL)
- Token velocity and distribution metrics
- Smart contract audit pass rate
- User onboarding completion rate

---

## 9. Hiring and Culture Building

**Triggers**: "hiring," "building a team," "company culture," "talent acquisition," "first hires," "scaling team," "remote team"
**Custom team** (no preset)

### Recommended Specialists
| Specialist | File | Focus |
|-----------|------|-------|
| Talent Acquisition Specialist | `specialized/Talent_Acquisition_Specialist.md` | Recruiting pipeline, interviews |
| Culture Designer | `specialized/Culture_Designer.md` | Values, team dynamics, remote culture |
| Compensation Designer | `specialized/Compensation_Designer.md` | Equity, salary benchmarking |
| Remote Work Optimizer | `specialized/Remote_Work_Optimizer.md` | Distributed effectiveness (if remote) |
| Operations Manager | `specialized/Operations_Manager.md` | Process, coordination, efficiency |

---

## 10. Legal and Compliance

**Triggers**: "legal," "compliance," "GDPR," "privacy," "terms of service," "IP protection," "regulatory"
**Custom team** (no preset)

### Recommended Specialists
| Specialist | File | Focus |
|-----------|------|-------|
| Startup Legal Advisor | `specialized/Startup_Legal_Advisor.md` | Corporate structure, contracts |
| Intellectual Property Lawyer | `specialized/Intellectual_Property_Lawyer.md` | Patents, trademarks, IP strategy |
| Privacy & Data Protection Officer | `specialized/Privacy_Data_Protection_Officer.md` | GDPR, data governance |
| Compliance Officer | `security-quality/Compliance_Officer.md` | Regulatory adherence, audit prep |

---

## 11. Brand and Creative Refresh

**Triggers**: "rebranding," "brand refresh," "new visual identity," "creative strategy," "design system"
**Custom team** (no preset)

### Recommended Specialists
| Specialist | File | Focus |
|-----------|------|-------|
| Creative Director | `creative-content/Creative_Director.md` | Brand vision, creative strategy |
| Brand Identity Designer | `creative-content/Brand_Identity_Designer.md` | Logo, visual systems, brand guidelines |
| UI/UX Designer | `creative-content/UI_UX_Designer.md` | Interface design, design systems |
| Content Strategy Director | `creative-content/Content_Strategy_Director.md` | Content planning, brand storytelling |
| Copywriter | `creative-content/Copywriter.md` | Brand voice, messaging, copy |

---

## 12. Data and Analytics Foundation

**Triggers**: "analytics," "data infrastructure," "metrics," "dashboards," "tracking," "data-driven"
**Custom team** (no preset)

### Recommended Specialists
| Specialist | File | Focus |
|-----------|------|-------|
| Data Scientist | `growth-analytics/Data_Scientist.md` | Analytics architecture, modeling |
| Business Intelligence Analyst | `growth-analytics/Business_Intelligence_Analyst.md` | Dashboards, KPI tracking |
| Conversion Rate Optimizer | `growth-analytics/Conversion_Rate_Optimizer.md` | Funnel optimization, A/B testing |
| Financial Analyst | `growth-analytics/Financial_Analyst.md` | Unit economics, forecasting |
