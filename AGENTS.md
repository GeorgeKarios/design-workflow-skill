# For agents

This repository is one skill with seven others inside it. Two kinds of task bring you here.

## Using the workflow on a project

1. Read [the main skill](skills/design-workflow-karios-skill/SKILL.md). It is the order of work.
2. Don't load all seven design skills at once. Open each one when its step comes, then the reference files it names for your case.
3. Follow the project's own instructions before anything here. The order is: the person's words, the project's rules and brand, accessibility, the skills.

| The request | Steps |
| --- | --- |
| New page, section or screen, or a redesign | All of them. Mock up before you build |
| "Make it better" with no detail | Step 2 first. Name the one thing that is wrong, then continue |
| Review, grade, critique | 1, 2 and 6. Change nothing |
| One colour, one word, one margin | Just make the change |

Stop and wait for the person at two points: after the mockups (unless they gave you a free hand), and before any merge, publish or deploy.

When you report, say:

- what changed, with phone and desktop pictures
- the grade, and what is still weak
- what you couldn't check, such as a real iPhone, or a skill or script you couldn't open

Don't invent screens, numbers, quotes or links to fill a mockup. Ask for the real thing. If you need sample data, label it as sample data.

Apple Look links to developer.apple.com. If you can't open a page, say the rule wasn't checked against Apple's text.

## Changing this repository

- Each folder in `skills/design-workflow-karios-skill/skills/` belongs to its author. Keep the licence and notices, and prefer sending improvements to the original project.
- Don't add text or images copied from Apple's guidelines.
- A screenshot must be of George's own work, with sample data only: no real activities, home area, email address or other people. Credit map data to OpenStreetMap contributors.
- If you add or remove an included skill, update [the credits](skills/design-workflow-karios-skill/CREDITS.md) and the README table.
- If you add, remove or edit a file, run `node scripts/inventory.mjs` to refresh [INVENTORY.md](INVENTORY.md).
- After touching the slide-up pattern, run `node --test skills/design-workflow-karios-skill/slide-up/phone-cards.test.mjs`.
