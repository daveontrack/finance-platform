import { readFileSync } from "node:fs";

interface LoadedSkill {
  name: string;
  path: string;
  head: string;
  body: string;
  checklist: string;
}

const SKILL_DIR = ".agents/skills";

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
  const skillDir = SKILL_DIR + "/" + name;
  const skillPath = skillDir + "/SKILL.md";
  const checklistPath = skillDir + "/references/checklist.md";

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

export function listInstalledSkills(): string[] {
  const manifest = JSON.parse(readFileSync("skills-lock.json", "utf8"));
  return Object.keys(manifest.skills);
}
