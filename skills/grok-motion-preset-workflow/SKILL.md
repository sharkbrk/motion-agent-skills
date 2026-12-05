---
name: grok-motion-preset-workflow
description: >-
  End-to-end workflow for coding agents using xAI Grok API and Grok Build to
  generate, validate, preview, and QA procedural character motion presets.
---

# Grok Motion Preset Workflow

Use this skill when building or extending procedural animation tools powered by **xAI Grok API** and **Grok Build**.

## 1. Define Bounded Kinematic Contracts

Never ask an LLM for raw unconstrained bone matrices. Instead, expose a small, biomechanically bounded JSON contract:
- Cadence (`cadenceFrames24`: `8..64`)
- Stride multiplier (`strideScale`: `0.4..1.5`)
- Arm swing multiplier (`armSwingScale`: `0.1..1.8`)
- Torso lean offset (`torsoLeanOffset`: `-15..25` deg)
- Vertical bounce, pelvic twist, and lateral sway multipliers

## 2. Generate with Structured JSON Output

Call `https://api.x.ai/v1/chat/completions` with `response_format: { "type": "json_object" }` and low temperature (`0.2`–`0.4`). Always pass the API key via `XAI_API_KEY` environment variable—never hardcode keys in files or commits.

## 3. Validate Deterministically Before Preview

Run unit tests immediately on the returned JSON:
1. Schema & numeric range check.
2. Loop continuity check (`u = 0` vs `u = 0.999`).
3. Grounding and joint-limit check (no knee/elbow hyperextension, no floor clipping).

If validation fails, feed the exact validation error back to Grok for one corrective retry.

## 4. Visual QA Gate

Render a multi-shot contact sheet and run a Grok Vision pass (`scene-logic-qa`) before merging the preset or shipping the final animation.
