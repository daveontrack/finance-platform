/**
 * Agent skill loader.
 *
 * Loads project-local agent skills from `.agents/skills/<name>/SKILL.md`
 * so a coding agent can read a skill before building or styling UI.
 * Designed to be importable by an agent harness, not executed at run time.
 *
 * Layout expected:
 *   .agents/skills/
 *     vibeless-design/
 *       SKILL.md
 *       references/
 *         checklist.md
 *
 * Usage:
 *   import { loadSkill } from "./skills/loader";
 *   const skill = loadSkill("vibeless-design");
 *   console.log(skill.head); // YAML frontmatter + first heading block
 *   console.log(skill.checklist); // path to references/checklist.md
 */
import { readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const SKILL_DIR = ".agents/skills";
const SKILL_FILE_NAME = "SKILL.md";

function findSkillDir(name: string): string {
  const direct = SKILL_DIR + "/" + name;
  if (existsSync(direct + "/" + SKILL_FILE_NAME)) return direct;
  // Fall back to a direct file path (e.g. .agents/skills/vibeless-design/SKILL.md).
  const filePath = SKILL_DIR + "/" + name + "/" + SKILL_FILE_NAME;
  if (existsSync(filePath)) return SKILL_DIR + "/" + name;
  return direct;
}

function projectRoot(): string {
  return process.cwd();
}

const SKILL_FILE_NAME = "SKILL.md";

function findSkillDir(name: string): string {
  const direct = SKILL_DIR + "/" + name;
  if (existsSync(direct + "/" + SKILL_FILE_NAME)) return direct;
  // Fall back to a direct file path (e.g. .agents/skills/vibeless-design/SKILL.md).
  const filePath = SKILL_DIR + "/" + name + "/" + SKILL_FILE_NAME;
  if (existsSync(filePath)) return SKILL_DIR + "/" + name;
  return direct;
}

function listInstalledSkills(): string[] {
  const manifest = JSON.parse(readFileSync("skills-lock.json", "utf8"));
  return Object.keys(manifest.skills);
}

export interface LoadedSkill {
  name: string;
  path: string;
  head: string;
  body: string;
  checklist: string;
}

function readFile(path: string): string {
  return readFileSync(path, "utf8");
}

function parseFrontmatter(content: string): { frontmatter: string; body: string } {
  const match = content.match(/^---[\s\S]*?---[\s\S]*$/);
  if (match) {
    const [_, frontmatter] = match;
    const body = content.slice(frontmatter.length).trimStart();
    return { frontmatter: frontmatter.slice(3, -3).trimEnd(), body };
  }
  return { frontmatter: "", body: content };
}

export function loadSkill(name: string): LoadedSkill {
  const skillDir = findSkillDir(name);
  const skillPath = skillDir + "/" + SKILL_FILE_NAME;
  const checklistPath = skillDir + "/references/checklist.md";

  if (!existsSync(skillPath)) {
    throw new Error(
      `Agent skill "${name}" not found at "${relative(projectRoot(), skillPath)}".`
    );
  }

  const content = readFile(skillPath);
  const { frontmatter, body } = parseFrontmatter(content);
  const head = [frontmatter.trimEnd(), body.split("\n\n")[0] ?? ""].filter(Boolean).join("\n\n");

  return {
    name,
    path: skillPath,
    head,
    body,
    checklist: checklistPath,
  };
}
