#!/usr/bin/env node
// Validate all SKILL.md files for required YAML frontmatter and section structure.

import fs from 'node:fs';
import path from 'node:path';

const skillsDir = path.resolve('skills');
const entries = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());

if (entries.length === 0) {
  console.error('No skill directories found under skills/.');
  process.exit(1);
}

let errors = 0;

for (const dir of entries) {
  const filePath = path.join(skillsDir, dir.name, 'SKILL.md');
  if (!fs.existsSync(filePath)) {
    console.error(`FAIL: Missing SKILL.md in skills/${dir.name}`);
    errors += 1;
    continue;
  }

  const text = fs.readFileSync(filePath, 'utf8');
  const fmMatch = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    console.error(`FAIL: ${filePath} is missing YAML frontmatter.`);
    errors += 1;
    continue;
  }

  const fm = fmMatch[1];
  const nameMatch = fm.match(/^name:\s*([a-z0-9-]+)\s*$/m);
  const descMatch = fm.match(/^description:\s*(.+)/m);

  if (!nameMatch) {
    console.error(`FAIL: ${filePath} missing valid kebab-case 'name' in frontmatter.`);
    errors += 1;
  } else if (nameMatch[1] !== dir.name) {
    console.error(`FAIL: ${filePath} frontmatter name '${nameMatch[1]}' does not match folder '${dir.name}'.`);
    errors += 1;
  }

  if (!descMatch) {
    console.error(`FAIL: ${filePath} missing 'description' in frontmatter.`);
    errors += 1;
  }

  if (!/^#\s+.+/m.test(text.slice(fmMatch[0].length))) {
    console.error(`FAIL: ${filePath} missing top-level Markdown heading.`);
    errors += 1;
  }

  console.log(`OK: skills/${dir.name}/SKILL.md`);
}

if (errors > 0) {
  console.error(`\nSkill validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`\nAll ${entries.length} skills passed validation.`);
