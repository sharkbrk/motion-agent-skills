---
name: scene-logic-qa
description: >-
  Pre-render frame-by-frame visual QA procedure for 2.5D and 3D animated
  sequences. Catches object physics errors, foot hovering, geometry clipping,
  and lighting arc breaks before final high-resolution export.
---

# Scene Logic QA

Run this skill **after** animation blocking and lighting are assembled, and **before** launching a final 1080p/4K render.

## 1. What to Inspect

Inspect the start, middle, and end frames of every shot using a labeled contact sheet (see `video-qa-contact-sheet`). Fix obvious logic defects in the same pass before asking for human review.

## 2. Object Physics & Orientation

Apply only the checks relevant to objects present in the shot:
- **Projectiles & trajectories:** Arrows, rockets, or falling objects point along their velocity vector with fins/feathers trailing.
- **Rotating parts:** Propellers, wheels, and gears spin around their own local axle—never orbiting the parent body.
- **Timing of state changes:** Objects stay in their normal resting state until the narrative action actually triggers the change.
- **Entry & motion continuity:** Structures and vehicles enter from off-frame rather than popping or stretching into existence; moving vehicles do not freeze mid-air during secondary actions.
- **Grounded contact:** Feet, wheels, and props rest on the ground plane—no hovering and no sinking.
- **Human interaction:** Picking up an object bends the torso and shoulder naturally; held tools/weapons stay in front of the body without clipping through the head or chest.
- **Camera clearance:** Neither the camera nor characters clip through trees, walls, or foreground geometry.
- **FX coherence:** Water impacts produce splashes rather than smoke; explosions remain brief and punchy.

## 3. Living Environment & Lighting Arc

- **Depth layers:** Foreground, midground, and background separate clearly with textured ground planes (no flat empty voids).
- **Narrative lighting arc:** Light shifts intentionally across the story (e.g., warm setup → cool/night climax → warm resolution).
- **Light discipline:** Directional key light, subtle fill, rim separation, and reactive practical sources (windows, fire, moon, muzzle flash) without blowing out material albedo.

## 4. Escalation Rule

- Never overwrite previous approved renders—archive older versions before saving fixes.
- If a fix requires expensive re-simulation or breaks approved timing, flag it with the exact shot ID and wait for approval.
