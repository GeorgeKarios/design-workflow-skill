# Design workflow skill

A skill that takes a coding agent through a whole design job: look at what exists, sketch real alternatives, let you pick, build it, grade it, and fix it before calling it done. Seven design skills by different authors are built in, and it decides which one leads at each step.

George Karios made it while designing [kariosg.threedevbros.cy](https://kariosg.threedevbros.cy) and [RouteTrip](https://www.routetrip.dev).

![RouteTrip's landing page: a 3D map with a hike and a drive drawn on it, and loose tiles for each way to travel](examples/images/landing-opening.webp)

*RouteTrip's landing page, designed with this workflow. Map data © OpenStreetMap contributors. [More examples, with the ideas that lost](examples/README.md).*

## Install

```sh
npx skills add GeorgeKarios/design-workflow-skill
```

That's one skill with everything inside. You don't need to download the others.

To install by hand for Claude Code:

```sh
git clone https://github.com/GeorgeKarios/design-workflow-skill.git
mkdir -p ~/.claude/skills
cp -R design-workflow-skill/skills/design-workflow-karios-skill ~/.claude/skills/
```

Use `.claude/skills/` inside a project to install it for that project only.

If your agent has no skill support, clone the repository and tell it to read [AGENTS.md](AGENTS.md).

## Use it

Call it by name or describe the job. These are the kinds of request it was written for:

- `/design-workflow-karios-skill redesign the settings screen, here are two screenshots`
- "This section is boring to read. Show me better ideas first."
- "Grade this page. Don't change anything."

You get two or three mockups with a recommendation, you answer with a pick, and you get a preview. "Do what you think is best" makes the agent pick for itself. It doesn't merge, publish or deploy until you say so.

## How it works

| Step | What the agent does | Skill that leads |
| --- | --- | --- |
| 1. Load | Reads each design skill when its step comes | |
| 2. Look | Opens the real page on a phone and a desktop, collects the real photos, screens and data, and says in one sentence what is wrong | UX Audit |
| 3. Brainstorm | Mocks up two or three ideas that differ in concept, recommends one, waits for your pick | Brainstorming, Frontend Design |
| 4. Apply the rules | Pictures before words, only real things, one strong idea per section, movement with a reason | Frontend Design |
| 5. Build | Writes a short design note, builds on a branch, checks phone, desktop, dark, keyboard and reduced motion | Apple Look, Apple Motion |
| 6. Grade | Scores the finished page, fixes what it can, reports what is still weak | UX Audit, Impeccable, Unslop, Apple Look, Apple Motion |
| 7. Show | Sends a preview and a few questions, changes only what you comment on, repeats | |
| 8. Slide-up | Optional: a saved [phone-card arrival](skills/design-workflow-karios-skill/slide-up/README.md) with its exact values and code | Apple Motion |

A review skips the building steps. A one-word fix skips all of them.

[How the work really goes](docs/workflow.md) covers the rounds, what gets written down, and what went wrong along the way.

## What's inside

Seven skills by other people are included, with all their files. George's [workflow](skills/design-workflow-karios-skill/SKILL.md) runs them: it says which one to use at each step and who wins when they disagree.

| Skill | Its job here | Made by | Licence |
| --- | --- | --- | --- |
| [Brainstorming](skills/design-workflow-karios-skill/skills/brainstorming) | Understand the request, compare ideas, agree on a design | [Jesse Vincent](https://github.com/obra/superpowers) | MIT |
| [Frontend Design](skills/design-workflow-karios-skill/skills/frontend-design) | A visual idea that doesn't look like a template | [Anthropic](https://github.com/anthropics/skills) | Apache 2.0 |
| [Impeccable](skills/design-workflow-karios-skill/skills/impeccable) | Critique, bolder versions, final polish | [Paul Bakaus](https://github.com/pbakaus/impeccable) | Apache 2.0 |
| [Unslop](skills/design-workflow-karios-skill/skills/unslop-design) | Find and remove the generic AI look | [Marcos Novo](https://github.com/marcosnovo/unslop-design) | MIT |
| [Apple Look](skills/design-workflow-karios-skill/skills/apple-look) | Hierarchy, contrast, touch sizes, accessibility | [Peilin Wu](https://github.com/dickwu/apple-design-skill) | MIT |
| [Apple Motion](skills/design-workflow-karios-skill/skills/apple-motion) | Springs, gestures, transitions, reduced motion | [Emil Kowalski](https://github.com/emilkowalski/skills) | MIT |
| [UX Audit](skills/design-workflow-karios-skill/skills/ux-audit) | Is it clear, does it feel good, is there a reason to come back | [ioannis100](https://github.com/ioannis100/ux-audit) | MIT |

The [credits](skills/design-workflow-karios-skill/CREDITS.md) travel with the skill when someone installs it.

Each folder has the skill's references, guides, scripts and licence. One thing is left out on purpose: Apple Look's original package copies 123 pages of Apple's Human Interface Guidelines. The text is Apple's, so this version links to each official page instead, and an agent needs web access to read them.

## Set it up for yourself

There is no settings file. You change how it behaves in three places:

1. **What you say.** Your words win over everything else.
2. **Your project's `AGENTS.md` or `CLAUDE.md`.** Put your brand, colours, fonts, languages and hard limits there. They come second.
3. **The skill itself.** Edit "Design rules" (step 4) in [its SKILL.md](skills/design-workflow-karios-skill/SKILL.md) if your taste differs, or remove a row from the skills table to drop a skill.

When the skills disagree, accessibility comes next, and the skills' own opinions come last.

If you also have one of the seven installed separately, it uses your version. Otherwise it uses the one inside. UX Audit can run a whole team of agents; the workflow asks for its solo mode unless you say otherwise.

## What it needs

Reading the skills needs nothing. Some of their scripts do:

- A browser the agent can drive, for looking at pages and taking pictures.
- Impeccable downloads an engine program for your system the first time its commands run. The skill holds a list of checksums for it.
- Unslop's scanners need Python 3. Its web audit needs Node and Playwright.
- UX Audit's capture scripts need Node, Chrome and `puppeteer-core`.
- Brainstorming hands over to Superpowers' `writing-plans`. That skill isn't bundled. Without it the agent writes the plan itself.

If a script can't run, the agent applies the rules by hand and says so.

## Limits

- Grades come from the same agent that did the work. Ask for reasons, and look for yourself.
- An agent in the cloud can't hold an iPhone. Check movement, scrolling and Safari on a real one.
- It was used on two projects by one person. Yours may need different rules in step 4.

## Licences

George Karios's own work (the main skill, the slide-up pattern and these documents) is [MIT](LICENSE). Every other skill keeps its author's licence and notices, in its own folder. Screenshots show George's projects and are here as examples; map data in them is © OpenStreetMap contributors, under the [ODbL](https://www.openstreetmap.org/copyright).

[INVENTORY.md](INVENTORY.md) lists every file, its source and what was changed. This project isn't affiliated with Apple, Anthropic or any of the skill authors.
