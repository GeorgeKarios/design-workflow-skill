---
name: |-
  apple-motion
description: |-
  Web and React Native motion and animation toolkit in eight guides: Apple-style fluid physical motion (springs, gestures, sheets, materials, typography), building an animation from scratch, Expo/React Native animation, fixing janky or dropped-frame animations, naming a motion effect from a vague description, finding places that should animate, auditing a codebase's motion into a prioritized plan, and reviewing animation code. Use for anything about animations, transitions, easing, springs, gestures, micro-interactions, haptics, reduced-motion, animation performance or motion design. Open the matching guide under guides/ and follow it.
---

# Apple motion toolkit

Eight guides by Emil Kowalski (MIT, see LICENSE) bundled as one skill. Pick the guide that matches the request, open its `GUIDE.md`, and follow it. Each guide pulls in its own extra files (`RECIPES.md`, `AUDIT.md`, `STANDARDS.md`, `PLAN-TEMPLATE.md`) from the same folder.

| The request is about... | Open |
| --- | --- |
| Apple-style fluid motion on the web: springs, drag/swipe/sheet gestures, momentum, interruptible transitions, translucent materials, typography, reduced motion | `guides/apple-motion/GUIDE.md` |
| Building a web animation or transition from scratch (whether, why, which properties, curve, duration, interruption, exit) | `guides/animate/GUIDE.md` (ready-made recipes in `RECIPES.md`) |
| Animating in React Native / Expo: Reanimated, gestures, sheets, screen transitions, haptics | `guides/animate-expo/GUIDE.md` (recipes in `RECIPES.md`) |
| An animation that is janky, choppy, stutters or drops frames; CSS vs JS; `will-change` | `guides/animation-performance/GUIDE.md` |
| "What's it called when...": naming a motion effect from a vague description | `guides/animation-vocabulary/GUIDE.md` |
| What could be animated here? Where should this app feel more alive? (read-only) | `guides/find-animation-opportunities/GUIDE.md` |
| Audit all the motion in a codebase and produce a prioritized plan (read-only on source) | `guides/improve-animations/GUIDE.md` (`AUDIT.md`, `PLAN-TEMPLATE.md`) |
| Review existing animation code or a diff against a high craft bar | `guides/review-animations/GUIDE.md` (`STANDARDS.md`) |

## How to use

1. Read only the guide that fits. Open a second one only when the first tells you to, or the request spans two (for example building an animation and then checking its performance).
2. Where a guide says "use `review-animations`" or names another skill, that means the guide of that name under `guides/`.
3. If a guide opens with a canned "Initial Response" greeting, send it only when the user gave no specific request. Otherwise go straight to the work.
4. Keep the guides' read-only rules: `find-animation-opportunities` and `improve-animations` propose or plan, they do not change source code.
