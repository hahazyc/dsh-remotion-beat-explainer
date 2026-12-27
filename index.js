/**
 * Host half: publish the bundled remotion-beat-explainer skill into the DSH skill registry.
 * The client half (client.js) also prefills the composer template when the skill is invoked.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SKILL_DIR = fileURLToPath(new URL('./skills/remotion-beat-explainer/', import.meta.url));
const SKILL_FILE = path.join(SKILL_DIR, 'SKILL.md');

export const inject = ['skills'];

function readFrontmatterValue(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(.*?)\\s*$`, 'm'));
  const value = match?.[1];
  if (value === undefined) return undefined;
  // `name` is plain YAML; description/whenToUse are double-quoted strings in the skill.
  return value.length >= 2 && value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value;
}

function readBundledSkill() {
  const raw = readFileSync(SKILL_FILE, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) throw new Error(`remotion-beat-explainer: missing frontmatter in ${SKILL_FILE}`);
  const frontmatter = match[1];
  const name = readFrontmatterValue(frontmatter, 'name');
  const description = readFrontmatterValue(frontmatter, 'description');
  const whenToUse = readFrontmatterValue(frontmatter, 'whenToUse');
  if (name !== 'remotion-beat-explainer' || !description) {
    throw new Error('remotion-beat-explainer: invalid bundled SKILL.md frontmatter');
  }
  const content = raw.slice(match[0].length).replace(/^\s*\n/, '').trimStart();
  if (!content) throw new Error('remotion-beat-explainer: bundled SKILL.md is empty');
  return {
    name,
    description,
    ...(whenToUse ? { whenToUse } : {}),
    content,
    source: 'bundled',
    provider: 'dsh-remotion-beat-explainer',
    path: SKILL_FILE,
    resourceBase: { kind: 'directory', path: SKILL_DIR },
    invocation: { modelInvocable: true, userInvocable: true },
  };
}

export function apply(ctx) {
  const skill = readBundledSkill();
  ctx.effect(() => ctx.skills.register(skill), 'dsh-remotion-beat-explainer: bundled skill');
}
