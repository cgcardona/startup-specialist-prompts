import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync, readdirSync } from 'fs'
import { join, resolve } from 'path'

const ROOT = resolve(__dirname, '..')
const PLUGIN = join(ROOT, 'startup-hive')

// --- Helpers ---

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, 'utf-8'))
}

function readFile(filePath) {
  return readFileSync(filePath, 'utf-8')
}

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/)
  if (!match) return null
  const frontmatter = {}
  for (const line of match[1].split('\n')) {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) continue
    const key = line.slice(0, colonIdx).trim()
    const value = line.slice(colonIdx + 1).trim().replace(/^["']|["']$/g, '')
    if (key && value) frontmatter[key] = value
  }
  return frontmatter
}

function extractFilePathsFromMarkdown(content) {
  // Match patterns like `dir/File_Name.md` in markdown tables and text
  const pattern = /`([a-z-]+\/[A-Za-z0-9_]+\.md)`/g
  const paths = []
  let match
  while ((match = pattern.exec(content)) !== null) {
    paths.push(match[1])
  }
  return [...new Set(paths)]
}

// --- Tests ---

describe('Plugin Manifest', () => {
  const manifestPath = join(PLUGIN, '.claude-plugin', 'plugin.json')

  it('exists at .claude-plugin/plugin.json', () => {
    expect(existsSync(manifestPath)).toBe(true)
  })

  it('is valid JSON', () => {
    expect(() => readJson(manifestPath)).not.toThrow()
  })

  it('has required "name" field in kebab-case', () => {
    const manifest = readJson(manifestPath)
    expect(manifest.name).toBe('startup-hive')
    expect(manifest.name).toMatch(/^[a-z][a-z0-9-]*$/)
  })

  it('has valid semver version', () => {
    const manifest = readJson(manifestPath)
    expect(manifest.version).toMatch(/^\d+\.\d+\.\d+$/)
  })

  it('has a description', () => {
    const manifest = readJson(manifestPath)
    expect(manifest.description).toBeTruthy()
    expect(manifest.description.length).toBeGreaterThan(20)
  })
})

describe('Plugin Directory Structure', () => {
  const requiredDirs = [
    '.claude-plugin',
    'agents',
    'commands',
    'skills',
    'hooks',
  ]

  it.each(requiredDirs)('has %s directory', (dir) => {
    expect(existsSync(join(PLUGIN, dir))).toBe(true)
  })

  it('has no unexpected top-level directories', () => {
    const entries = readdirSync(PLUGIN, { withFileTypes: true })
    const dirs = entries
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
    const allowed = ['.claude-plugin', 'agents', 'commands', 'skills', 'hooks']
    for (const dir of dirs) {
      expect(allowed).toContain(dir)
    }
  })
})

describe('Agents', () => {
  const agentFiles = ['hive-coordinator.md', 'startup-specialist.md', 'hive-synthesizer.md']

  it('has exactly 3 agent files', () => {
    const files = readdirSync(join(PLUGIN, 'agents'))
    expect(files).toHaveLength(3)
  })

  it.each(agentFiles)('%s exists', (file) => {
    expect(existsSync(join(PLUGIN, 'agents', file))).toBe(true)
  })

  it.each(agentFiles)('%s has valid frontmatter with name, description, and model', (file) => {
    const content = readFile(join(PLUGIN, 'agents', file))
    const fm = parseFrontmatter(content)
    expect(fm).not.toBeNull()
    expect(fm.name).toBeTruthy()
    expect(fm.description).toBeTruthy()
    expect(fm.model).toBeTruthy()
  })

  it('hive-coordinator uses opus model', () => {
    const content = readFile(join(PLUGIN, 'agents', 'hive-coordinator.md'))
    const fm = parseFrontmatter(content)
    expect(fm.model).toBe('opus')
  })

  it('startup-specialist uses sonnet model', () => {
    const content = readFile(join(PLUGIN, 'agents', 'startup-specialist.md'))
    const fm = parseFrontmatter(content)
    expect(fm.model).toBe('sonnet')
  })

  it('hive-synthesizer uses opus model', () => {
    const content = readFile(join(PLUGIN, 'agents', 'hive-synthesizer.md'))
    const fm = parseFrontmatter(content)
    expect(fm.model).toBe('opus')
  })

  it.each(agentFiles)('%s has role boundary section', (file) => {
    const content = readFile(join(PLUGIN, 'agents', file))
    expect(content).toContain('## Role Boundaries')
  })

  it('startup-specialist defines 4-section output format', () => {
    const content = readFile(join(PLUGIN, 'agents', 'startup-specialist.md'))
    expect(content).toContain('### Analysis')
    expect(content).toContain('### Recommendations')
    expect(content).toContain('### Risks')
    expect(content).toContain('### Action Items')
  })
})

describe('Commands', () => {
  const commandFiles = ['hive.md', 'hive-team.md', 'hive-roster.md', 'hive-status.md']

  it('has exactly 4 command files', () => {
    const files = readdirSync(join(PLUGIN, 'commands'))
    expect(files).toHaveLength(4)
  })

  it.each(commandFiles)('%s exists', (file) => {
    expect(existsSync(join(PLUGIN, 'commands', file))).toBe(true)
  })

  it.each(commandFiles)('%s has valid frontmatter with name and description', (file) => {
    const content = readFile(join(PLUGIN, 'commands', file))
    const fm = parseFrontmatter(content)
    expect(fm).not.toBeNull()
    expect(fm.name).toBeTruthy()
    expect(fm.description).toBeTruthy()
  })

  it('command names match file names (without .md)', () => {
    for (const file of commandFiles) {
      const content = readFile(join(PLUGIN, 'commands', file))
      const fm = parseFrontmatter(content)
      expect(fm.name).toBe(file.replace('.md', ''))
    }
  })

  it('hive-team lists all 8 presets', () => {
    const content = readFile(join(PLUGIN, 'commands', 'hive-team.md'))
    const presets = ['launch', 'fundraise', 'scale', 'pivot', 'security-audit', 'go-to-market', 'ai-product', 'web3']
    for (const preset of presets) {
      expect(content).toContain(`### ${preset}`)
    }
  })
})

describe('Skills', () => {
  const skillDirs = ['team-composition', 'startup-scenarios', 'specialist-routing']

  it('has exactly 3 skill directories', () => {
    const dirs = readdirSync(join(PLUGIN, 'skills'), { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
    expect(dirs).toHaveLength(3)
  })

  it.each(skillDirs)('%s has SKILL.md', (dir) => {
    expect(existsSync(join(PLUGIN, 'skills', dir, 'SKILL.md'))).toBe(true)
  })

  it.each(skillDirs)('%s/SKILL.md has valid frontmatter with name, description, version', (dir) => {
    const content = readFile(join(PLUGIN, 'skills', dir, 'SKILL.md'))
    const fm = parseFrontmatter(content)
    expect(fm).not.toBeNull()
    expect(fm.name).toBe(dir)
    expect(fm.description).toBeTruthy()
    expect(fm.version).toMatch(/^\d+\.\d+\.\d+$/)
  })

  it.each(skillDirs)('%s/SKILL.md description is aggressively triggerable (100+ chars)', (dir) => {
    const content = readFile(join(PLUGIN, 'skills', dir, 'SKILL.md'))
    const fm = parseFrontmatter(content)
    // Per modernization guide: descriptions should be rich with trigger phrases
    expect(fm.description.length).toBeGreaterThan(100)
  })

  it.each(skillDirs)('%s/SKILL.md is under 3000 words', (dir) => {
    const content = readFile(join(PLUGIN, 'skills', dir, 'SKILL.md'))
    const wordCount = content.split(/\s+/).length
    expect(wordCount).toBeLessThan(3000)
  })

  it.each(skillDirs)('%s/SKILL.md has Reference Files section', (dir) => {
    const content = readFile(join(PLUGIN, 'skills', dir, 'SKILL.md'))
    expect(content).toContain('## Reference Files')
  })

  it.each(skillDirs)('%s/SKILL.md has Related Skills section', (dir) => {
    const content = readFile(join(PLUGIN, 'skills', dir, 'SKILL.md'))
    expect(content).toContain('## Related Skills')
  })

  it.each(skillDirs)('%s has references/ directory', (dir) => {
    expect(existsSync(join(PLUGIN, 'skills', dir, 'references'))).toBe(true)
  })
})

describe('Skill Reference Files', () => {
  const referenceFiles = [
    'team-composition/references/team-presets.md',
    'team-composition/references/specialist-synergies.md',
    'startup-scenarios/references/scenario-playbooks.md',
    'startup-scenarios/references/phase-mapping.md',
    'specialist-routing/references/keyword-routing-table.md',
    'specialist-routing/references/domain-index.md',
  ]

  it('has exactly 6 reference files', () => {
    let count = 0
    for (const dir of ['team-composition', 'startup-scenarios', 'specialist-routing']) {
      const refDir = join(PLUGIN, 'skills', dir, 'references')
      if (existsSync(refDir)) {
        count += readdirSync(refDir).filter((f) => f.endsWith('.md')).length
      }
    }
    expect(count).toBe(6)
  })

  it.each(referenceFiles)('skills/%s exists and is non-empty', (file) => {
    const fullPath = join(PLUGIN, 'skills', file)
    expect(existsSync(fullPath)).toBe(true)
    const content = readFile(fullPath)
    expect(content.length).toBeGreaterThan(100)
  })
})

describe('Hooks', () => {
  const hooksPath = join(PLUGIN, 'hooks', 'hooks.json')

  it('hooks.json exists', () => {
    expect(existsSync(hooksPath)).toBe(true)
  })

  it('hooks.json is valid JSON', () => {
    expect(() => readJson(hooksPath)).not.toThrow()
  })

  it('has top-level "hooks" wrapper key', () => {
    const config = readJson(hooksPath)
    expect(config).toHaveProperty('hooks')
    expect(typeof config.hooks).toBe('object')
  })

  it('uses only valid event names', () => {
    const config = readJson(hooksPath)
    const validEvents = ['PreToolUse', 'PostToolUse', 'Notification', 'Stop', 'SubagentStop']
    for (const key of Object.keys(config.hooks)) {
      expect(validEvents).toContain(key)
    }
  })

  it('each hook entry has matcher and hooks array', () => {
    const config = readJson(hooksPath)
    for (const [, entries] of Object.entries(config.hooks)) {
      for (const entry of entries) {
        expect(entry).toHaveProperty('matcher')
        expect(entry).toHaveProperty('hooks')
        expect(Array.isArray(entry.hooks)).toBe(true)
      }
    }
  })

  it('each hook has type and command', () => {
    const config = readJson(hooksPath)
    for (const [, entries] of Object.entries(config.hooks)) {
      for (const entry of entries) {
        for (const hook of entry.hooks) {
          expect(hook).toHaveProperty('type')
          expect(hook).toHaveProperty('command')
        }
      }
    }
  })
})

describe('Team Presets — File Path Resolution', () => {
  const presetsContent = readFile(join(PLUGIN, 'skills', 'team-composition', 'references', 'team-presets.md'))
  const referencedPaths = extractFilePathsFromMarkdown(presetsContent)

  it('references at least 30 specialist files across all presets', () => {
    expect(referencedPaths.length).toBeGreaterThanOrEqual(30)
  })

  it.each(referencedPaths)('specialist file %s exists in repo', (relativePath) => {
    const fullPath = join(ROOT, relativePath)
    expect(existsSync(fullPath)).toBe(true)
  })
})

describe('Keyword Routing Table — File Path Resolution', () => {
  const routingContent = readFile(join(PLUGIN, 'skills', 'specialist-routing', 'references', 'keyword-routing-table.md'))
  const referencedPaths = extractFilePathsFromMarkdown(routingContent)

  it('references at least 100 specialist files', () => {
    expect(referencedPaths.length).toBeGreaterThanOrEqual(100)
  })

  it.each(referencedPaths)('specialist file %s exists in repo', (relativePath) => {
    const fullPath = join(ROOT, relativePath)
    expect(existsSync(fullPath)).toBe(true)
  })
})

describe('Domain Index — File Path Resolution', () => {
  const indexContent = readFile(join(PLUGIN, 'skills', 'specialist-routing', 'references', 'domain-index.md'))
  const referencedPaths = extractFilePathsFromMarkdown(indexContent)

  it('references at least 120 specialist files', () => {
    expect(referencedPaths.length).toBeGreaterThanOrEqual(120)
  })

  it.each(referencedPaths)('specialist file %s exists in repo', (relativePath) => {
    const fullPath = join(ROOT, relativePath)
    expect(existsSync(fullPath)).toBe(true)
  })
})

describe('Domain Index — Completeness', () => {
  const domains = [
    { dir: 'technical', label: 'Technical Excellence' },
    { dir: 'product-strategy', label: 'Product & Strategy' },
    { dir: 'blockchain-web3', label: 'Blockchain & Web3' },
    { dir: 'ai-ml', label: 'AI & Machine Learning' },
    { dir: 'creative-content', label: 'Creative & Content' },
    { dir: 'growth-analytics', label: 'Growth & Analytics' },
    { dir: 'security-quality', label: 'Security & Quality' },
    { dir: 'specialized', label: 'Business Operations' },
  ]

  const indexContent = readFile(join(PLUGIN, 'skills', 'specialist-routing', 'references', 'domain-index.md'))

  it.each(domains)('domain index covers all files in $dir', ({ dir }) => {
    const actualFiles = readdirSync(join(ROOT, dir))
      .filter((f) => f.endsWith('.md'))
      .map((f) => `${dir}/${f}`)

    for (const file of actualFiles) {
      expect(indexContent).toContain(file)
    }
  })

  it.each(domains)('domain index has section for "$label"', ({ label }) => {
    expect(indexContent).toContain(label)
  })

  it('domain index has Specialized Emerging section', () => {
    expect(indexContent).toContain('Specialized Emerging')
  })
})

describe('Preset Consistency', () => {
  const coordinatorContent = readFile(join(PLUGIN, 'agents', 'hive-coordinator.md'))
  const hiveTeamContent = readFile(join(PLUGIN, 'commands', 'hive-team.md'))
  const presetsContent = readFile(join(PLUGIN, 'skills', 'team-composition', 'references', 'team-presets.md'))

  const presetNames = ['launch', 'fundraise', 'scale', 'pivot', 'security-audit', 'go-to-market', 'ai-product', 'web3']

  it.each(presetNames)('preset "%s" appears in coordinator agent', (preset) => {
    expect(coordinatorContent.toLowerCase()).toContain(preset)
  })

  it.each(presetNames)('preset "%s" appears in hive-team command', (preset) => {
    expect(hiveTeamContent).toContain(`### ${preset}`)
  })

  it.each(presetNames)('preset "%s" appears in team-presets reference', (preset) => {
    expect(presetsContent).toContain(`## ${preset}`)
  })
})

describe('Scenario Playbooks — Completeness', () => {
  const playbooksContent = readFile(join(PLUGIN, 'skills', 'startup-scenarios', 'references', 'scenario-playbooks.md'))
  const referencedPaths = extractFilePathsFromMarkdown(playbooksContent)

  it('contains at least 12 playbooks', () => {
    const playbooks = playbooksContent.match(/^## \d+\./gm)
    expect(playbooks.length).toBeGreaterThanOrEqual(12)
  })

  it.each(referencedPaths)('specialist file %s exists in repo', (relativePath) => {
    const fullPath = join(ROOT, relativePath)
    expect(existsSync(fullPath)).toBe(true)
  })

  it('each preset-mapped playbook references its preset name', () => {
    const presetPlaybooks = ['launch', 'fundraise', 'scale', 'pivot', 'security-audit', 'go-to-market', 'ai-product', 'web3']
    for (const preset of presetPlaybooks) {
      expect(playbooksContent).toContain(`\`${preset}\``)
    }
  })
})

describe('Cross-Reference Integrity', () => {
  it('all skills cross-reference each other', () => {
    const skills = ['team-composition', 'startup-scenarios', 'specialist-routing']
    for (const skill of skills) {
      const content = readFile(join(PLUGIN, 'skills', skill, 'SKILL.md'))
      const otherSkills = skills.filter((s) => s !== skill)
      for (const other of otherSkills) {
        expect(content).toContain(`**${other}**`)
      }
    }
  })
})

describe('No Second-Person Language in Skills', () => {
  const skillDirs = ['team-composition', 'startup-scenarios', 'specialist-routing']

  it.each(skillDirs)('%s/SKILL.md avoids "you should" and "you can" in body', (dir) => {
    const content = readFile(join(PLUGIN, 'skills', dir, 'SKILL.md'))
    // Strip frontmatter before checking
    const body = content.replace(/^---[\s\S]*?---/, '')
    // Check for common second-person patterns (case-insensitive)
    const violations = body.match(/\byou (should|can|need to|must|will)\b/gi) || []
    expect(violations).toEqual([])
  })
})
