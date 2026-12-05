# Motion Agent Skills

Open-source `SKILL.md` library for coding and creative AI agents working on **3D walk-cycle kinematics**, **frame-by-frame scene-logic QA**, and **xAI Grok API procedural motion workflows**.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Included Skills

| Skill | Focus | Works With |
|---|---|---|
| [`walk-cycle-kinematics`](skills/walk-cycle-kinematics/SKILL.md) | 4-pose walk cycle, Catmull-Rom loop continuity, arm lag, and grounded foot constraints | [walk-cycle-3d-studio](https://github.com/sharkbrk/walk-cycle-3d-studio) |
| [`scene-logic-qa`](skills/scene-logic-qa/SKILL.md) | Pre-render inspection for object physics, grounding, camera clearance, and lighting arcs | [video-qa-contact-sheet](https://github.com/sharkbrk/video-qa-contact-sheet) |
| [`grok-motion-preset-workflow`](skills/grok-motion-preset-workflow/SKILL.md) | Bounded JSON preset generation with xAI Grok API + deterministic validation loop | Grok Build, Grok Bot, coding agents |

## How to Use

Copy any folder from `skills/` into your agent's skills directory (for example `.agents/skills/` or your Grok Build / coding agent skill path). Each skill follows the standard `SKILL.md` frontmatter format (`name`, `description`) followed by deterministic, actionable steps.

## Validate Locally

```bash
node scripts/validate-skills.mjs
```

## License

MIT — see [LICENSE](LICENSE).
