---
name: |-
  design-workflow-karios-skill
description: |-
  Use when designing, redesigning, improving or grading a page, section or app screen: combines brainstorming with six design skills, real mockups, grading and preview rounds.
---

# Design workflow

The process that produced the Projects page and the swipeable "Who I am" section on [kariosg.threedevbros.cy](https://kariosg.threedevbros.cy). Bring over the method, not the look: each project keeps its own brand, colours, fonts and voice.

For a tiny fix (one colour, one word), just make it. For a review or rating only, do steps 1, 2 and 6 and change nothing.

## 1. Load the design skills

All seven are inside this skill, in `skills/`. Nothing else has to be installed. If the user also has one installed separately, under the name below, use that version. Read each skill and the reference files it sends you to when its step comes, then apply it. Don't just list it.

| Skill | What it is for here | Installed name | Included copy |
| --- | --- | --- | --- |
| Brainstorming | Leads the process: understand, compare ideas, agree on a design | `superpowers:brainstorming` | [brainstorming](skills/brainstorming/SKILL.md) |
| Frontend Design | A clear visual idea that doesn't look like a template | `frontend-design:frontend-design` | [frontend-design](skills/frontend-design/SKILL.md) |
| Impeccable | Critique, making a safe design bolder, final polish | `impeccable` | [impeccable](skills/impeccable/SKILL.md) |
| Unslop | Finds and removes the generic AI look | `unslop-design` | [unslop-design](skills/unslop-design/SKILL.md) |
| Apple Look | Hierarchy, readability, touch sizes, accessibility | `apple-look` | [apple-look](skills/apple-look/SKILL.md) |
| Apple Motion | Springs, swipes, transitions, reduced motion | `apple-motion` | [apple-motion](skills/apple-motion/SKILL.md) |
| UX Audit | Is it clear, does it feel good, is there a reason to keep looking | `ux-audit` | [ux-audit](skills/ux-audit/SKILL.md) |

- Each included skill is a complete folder. When its text gives its own install path, such as `.claude/skills/impeccable/scripts/…`, use the same path inside `skills/impeccable/` here. Its slash commands, such as `/impeccable audit`, exist only if it is installed separately; here, open the file that the command names and follow it.
- [Credits](CREDITS.md) name the author and licence of each one.
- Supporting references, guides, scripts and assets stay inside each skill folder. Open the files the skill tells you to read. Apple Look links to the official Apple guidelines instead of bundling their text.
- Brainstorming ends by asking for `superpowers:writing-plans`, which isn't bundled. If it isn't installed, write the plan yourself (step 5).
- If a skill's scripts can't run, apply its rules by hand and say so.
- If you can't reach a skill, tell the user which one and use the closest one you have. Never pretend you read it.
- Use UX Audit in its solo mode. Don't start a team of agents unless the user asks.

**When skills disagree:** the user's words win, then the project's own rules and brand, then accessibility, then the skills. Brainstorming decides the order of work. The others decide the quality.

## 2. Look before designing

1. Read the project's instructions, its saved design patterns and the user's earlier decisions.
2. Open the real page on a phone size and on desktop. Look at the user's screenshots and recordings.
3. Look at the sections above and below too. The new part has to flow into them.
4. Collect the real material: photos, app screens, logos, data, links.
5. Say in one sentence what is wrong now and what a visitor should feel or do instead.

Don't ask the user anything these already answer.

## 3. Brainstorm with real pictures

1. Think of several different ideas, then keep the strongest two or three. They must differ in concept, not only in colour or spacing.
2. Mock them up with the real photos and content, at phone size first.
3. Compare them: does it catch the eye in the first second, how few words does it need, does it fit one phone screen, does it fight the sections around it?
4. Recommend one and say why the others lost.

**Who picks:**

- If the user gave a free hand ("I'm letting you free", "just make it work"), pick the strongest yourself and build it as a preview.
- Otherwise, show the mockups with your recommendation and wait for the answer.

Example, "Who I am": a deck of photos you swipe, a full-screen photo behind a list of verbs, and a sentence with small pictures in it. The deck won because it showed a face at once, used the fewest words and fitted one phone screen.

## 4. Design rules

The defaults. The user's own words and the project's rules replace them.

- **Pictures before words.** Replace text nobody reads with something to look at or touch. One big word or short line per picture.
- **Only real things.** Real app, screens, photos and numbers. Never invent a demo, screenshot, link or fact. If something is missing, ask for it.
- **One strong idea per section.** Everything else stays quiet, with one or two loud buttons at most.
- **Improve, don't trash.** Keep what already works unless the user asks for a new start.
- **Make changes visible.** If the user asks for better and only small details moved, it isn't enough. Offer a bolder mockup next to the current version.
- **Movement has a reason.** It follows the finger, can be interrupted, and plays once on arrival. With reduced motion it stays still.
- **In-page, not pop-ups.** Things open where they are, and closing returns the visitor to the same place.
- **No filler.** No greetings, repeated names, badges or labels that say nothing.

## 5. Build it

1. Write a short design note: the reason, the ideas compared, the choice, how it behaves. For a big page, write a build plan too and wait for a yes.
2. Work on a branch. Reuse the project's components, sizes and colours.
3. Test the behaviour as you build.
4. Check in a real browser: a phone, a 320 px phone, desktop, light and dark, every language, keyboard, reduced motion, no JavaScript.
5. Check that every effect works in Safari, or give it a fallback. If you can't test on a real iPhone, say so.

## 6. Grade it, then fix it

Before calling it done, look at the finished page and grade it honestly:

| Skill | Question |
| --- | --- |
| UX Audit | Is it clear at once, and is there a reason to look deeper? |
| Impeccable | Is it consistent and finished? |
| Unslop | What still looks generic or equally loud? |
| Apple Look | Are contrast, text and touch sizes right? |
| Apple Motion | Does every movement feel natural, and stop when it should? |

Fix what you can. Then report the score, what is still weak, and what you need from the user to lift it.

## 7. Show it and repeat

- Send a preview that opens on a phone, plus phone and desktop pictures. Keep the same preview link for every round.
- Keep messages short: what changed, what to check, what you need.
- When a picture is the user's choice, give a small numbered set so they can answer "2".
- If they comment on one thing, change that thing and leave the rest alone.
- When they say they love a style, save its real values in the project's design patterns file so it can be reused.
- **Never merge, publish or deploy until the user clearly says so.**

## 8. Optional: the saved slide-up

Use it only if it suits the project.

- **Look:** three real app screens in phone frames. The middle one is in front and larger. The side ones stand behind it, lower, at about 83% of its width. All three run off the bottom edge, over a quiet dark background.
- **Movement:** each phone rises 150 px and fades in, once, over 0.65 s with `cubic-bezier(.16, 1, .3, 1)`. The middle one goes first, the others 90 ms later. Only `transform` and `opacity` move.
- **When:** as the page opens, or when about 30% of the picture is on screen. Never with reduced motion.
- **Full values and code:** [saved design pattern](slide-up/README.md).
