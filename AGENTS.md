# AGENTS.md — Agent conventions

## Skills

This repo keeps agent skills in `.agents/skills/`. Each skill is a folder with
a `SKILL.md` (and optional `references/`). The skill registry lives in
`skills-lock.json` at the project root. The loading hooks:

- `loadSkill(name)` — `.agents/skills/loader.ts` loads a skill's `SKILL.md`
  head + body, and points at `references/checklist.md`.
- `listInstalledSkills()` — reads `skills-lock.json` so only registered skills
  are loadable.

**Every-UI activation (active):** the agent always loads `.agents/skills/vibeless-design`
first, then builds/styles every screen and component against its rules.
`loadSkill("vibeless-design")` is called before each UI screen or component
and its checklist is applied to the output before it ships.

**Custom skills:** do not pull third-party or global skills in without
requesting that the user install them under `.agents/skills/`. Place the skill
source there and add a `skills-lock.json` entry.

**Manual skill check:** after every UI build, run the skill's checklist
against the generated files before presenting the result.

## Expo

Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/
before writing any code.
