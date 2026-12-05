---
name: walk-cycle-kinematics
description: >-
  Reference procedure for building and verifying in-place 3D walk cycles with
  four canonical key poses, Catmull-Rom loop continuity, arm lag, and grounded
  foot contact constraints.
---

# Walk Cycle Kinematics

Use this skill when generating, refactoring, or validating procedural 3D walk cycles for segmented characters in Three.js or WebGL.

## 1. Coordinate & Loop Rules

- Model the cycle **in place** (`root.z = 0`). World translation belongs to the parent controller, not the pose keyframes.
- Define a 24-frame canonical cycle (`u` in `[0, 1)`). Frame 25 equals frame 1 and must **not** be included in the playback loop, otherwise the loop stutters.
- Preserve **duration in seconds** when converting frame rates: a 1.00 s natural walk is 24 frames at 24 fps and 30 frames at 30 fps.

## 2. Four Canonical Key Poses

Mirror the first half-cycle (`u = 0.0` to `0.5`) across left/right limbs and invert yaw, roll, and lateral shift (`rootX`) for the second half-cycle (`u = 0.5` to `1.0`).

| Pose | 24-fps Frames | Biomechanical Check |
|---|---:|---|
| Contact | 1, 13 | Front heel strikes with toe lifted; pelvis turns toward front leg, chest counter-rotates. |
| Down | 4, 16 | Lowest center of mass; front sole flat on floor; knee bends smoothly (≤ 30°); trailing thigh stays behind hip. |
| Passing | 7, 19 | Body rises above Contact; weight shifts slightly over the stance leg; swinging knee clears the floor. |
| Push-off | 10, 22 | Highest vertical point of the cycle; rear heel lifts as the ball/toe pushes off. |

## 3. Secondary Motion & Grounding

- **Continuous interpolation:** Use cyclic Catmull-Rom splines across the 8 half-cycle keys so velocity does not brake every 3 frames.
- **Arm lag:** Delay arm extremes by ~1.5 frames after heel Contact so arms feel driven by torso momentum rather than locked to legs.
- **Zero floor clipping:** Track heel, ball, and toe-tip world positions on both feet and shift `root.y` so `min(y) >= 0` across all poses.
- **No hyperextension:** Clamp knee and elbow flexion angles to `>= 0°`.

## 4. Verification Checklist

Before accepting any generated walk preset:
1. Verify `headY(push-off) > headY(passing) > headY(contact) > headY(down)`.
2. Verify `minFootY >= -0.002` across all four key poses.
3. Verify loop continuity between `u = 0.0` and `u = 0.999` (no sudden angle jump).
4. Remember that 8, 12, and 16-frame cadences only speed up a grounded walk; true running requires a flight phase with both feet airborne.
