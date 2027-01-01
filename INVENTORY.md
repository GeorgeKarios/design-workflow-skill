# Inventory

Prepared for `GeorgeKarios/design-workflow-skill`. The root MIT licence covers George Karios’s original main workflow, the saved slide-up material and its standalone adaptations, and original collection documentation. It does not replace the licences or notices of any other skill. Each third-party skill retains its own licence.

## Scope and version selection

- The main `design-workflow-karios-skill` was found only in the supplied skill-library copy, last edited 23 December 2026 at 15:47:25 UTC. No second tracked version was found in the two source repositories or searched installed-skill locations. George authorized its publication under MIT, copyright George Karios. Its private links have been replaced with repository-relative paths.
- Apple Motion has equivalent substantive content in the skill-library and site copies. Differences are YAML formatting, transport metadata and Markdown table spacing. The library copy was selected; its page edit timestamp is 12 December 2026, later than the site file’s 3 November timestamp. Import timestamps are not proof of a substantive revision.
- UX Audit’s library page has a later import/edit timestamp than the site copy. Differences found in the entrypoint are transport frontmatter, line wrapping, HTML paragraph/line breaks, escapes and table separators. The site folder's 42 files are retained, and the author's `research/` folder (22 files) is added from the [official repository](https://github.com/ioannis100/ux-audit) at `ba150db`. Upstream it sits beside the skill folder; here it is inside, so `../research/` in SKILL.md reads `research/`. That is the only change to UX Audit.
- The site source was inspected at `6b2c182`; the RouteTrip source at `acc074c3`. Source repositories, installed skills and skill-library pages were read only. No source Git history was copied.

## Skills, authors and licences

| Skill | Files | Author | Licence | Official source |
| --- | ---: | --- | --- | --- |
| [design-workflow-karios-skill](skills/design-workflow-karios-skill/SKILL.md) | 8 | George Karios | MIT, root LICENSE | Owner-provided workflow |
| [brainstorming](skills/design-workflow-karios-skill/skills/brainstorming/SKILL.md) | 9 | Jesse Vincent | MIT | [Official source](https://github.com/obra/superpowers/tree/main/skills/brainstorming) |
| [frontend-design](skills/design-workflow-karios-skill/skills/frontend-design/SKILL.md) | 2 | Anthropic | Apache-2.0 | [Official source](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| [impeccable](skills/design-workflow-karios-skill/skills/impeccable/SKILL.md) | 67 | Paul Bakaus | Apache-2.0; MIT-derived platform guidance | [Official source](https://github.com/pbakaus/impeccable) |
| [unslop-design](skills/design-workflow-karios-skill/skills/unslop-design/SKILL.md) | 215 | Marcos Novo | MIT | [Official source](https://github.com/marcosnovo/unslop-design) |
| [apple-look](skills/design-workflow-karios-skill/skills/apple-look/SKILL.md) | 8 | Peilin Wu (dickwu) | MIT for original wrapper and code; Apple HIG not licensed by wrapper | [Official source](https://github.com/dickwu/apple-design-skill) |
| [apple-motion](skills/design-workflow-karios-skill/skills/apple-motion/SKILL.md) | 15 | Emil Kowalski | MIT | [Official source](https://github.com/emilkowalski/skills) |
| [ux-audit](skills/design-workflow-karios-skill/skills/ux-audit/SKILL.md) | 64 | ioannis100 | MIT | [Official source](https://github.com/ioannis100/ux-audit/tree/main/ux-audit) |

The copied sources are the owner’s skill-library exports for Brainstorming, Frontend Design, Impeccable, Unslop and Apple Motion, and the site’s `.claude/skills/apple-look` and `.claude/skills/ux-audit` folders. Private library URLs and transport identifiers are excluded. Official notices supplement the exports where their archive omitted the licence. Impeccable retains its upstream NOTICE and the MIT notice for the derived platform references.

## George Karios’s MIT material

The root [LICENSE](LICENSE), Copyright (c) 2026 George Karios, covers only his own work in `skills/design-workflow-karios-skill/` (except its `skills/` folder), together with original collection documentation (`README.md`, `AGENTS.md`, `INVENTORY.md`, `FILE-REFERENCES.json`, `docs/`, `scripts/` and `examples/`). All other skill folders retain their original licences and notices. No copied Apple guideline text is included or covered by George’s licence.

The release is one skill. The main SKILL.md is the entrypoint, the seven included skills are in its `skills/` folder, the slide-up is in `slide-up/`, and every link between them is relative, so they work after an install. The slide-up pattern contains the original saved values, extracted CSS, standalone observer logic, an inert HTML template without screenshots, and four tests. It was adapted from the referenced site markup, CSS, project/arrival controllers and tests, without importing unrelated app code or personal assets.

## Runtime prerequisites

Impeccable’s launchers refer to platform-specific engine binaries obtained from its official release service at runtime. The supplied scripts, version and checksum manifest are included. Those downloaded runtime binaries are not supplied skill files and were not fetched or run. Project files such as PRODUCT.md, DESIGN.md, application code, generated audit reports and mockups are expected in the consuming project. They are not missing distribution assets. [FILE-REFERENCES.json](FILE-REFERENCES.json) records every Markdown-link and inline file candidate checked, with resolution classifications.

## Changes made

- Removed private skill-library transport identifiers from the five exported SKILL.md entrypoints.
- Added original upstream licences omitted from exports.
- Added Impeccable’s official NOTICE and its derived-work licence notices.
- Apple Look is a link-based distribution. The original MIT wrapper, hand-written companion guidance and retrieval utility are included. The utility was not run. Bundled-page claims were corrected. Copied Apple prose and summary text were removed, and local HIG references were replaced with official links.
- Apple Motion’s direct Apple quotation was replaced with its original talk link.
- The SKILL.md files of Brainstorming, Frontend Design, Impeccable, Unslop and Apple Motion are the originals, without the formatting that the library export had added. Unslop's description is in quotes, because installers reject the unquoted colon in it.
- The seven skills moved inside the main skill, so one install brings all of them. Their files were not changed by the move. `CREDITS.md` and a copy of the licence were added beside the main SKILL.md.
- The main skill was adjusted for general use: the design rules are marked as defaults, the note about one person's phone became a Safari check, and links work after an install.
- Apple Look's code audit states each Apple rule in its own words with a link to the page, and its Liquid Glass table replaces the excluded curated checklist.
- Preserved the rest of the supplied folder structures and files, including scripts, guides, nested skills and assets.

- `skills/design-workflow-karios-skill/skills/apple-look/SKILL.md` — Converted omitted local HIG-page references to official Apple URLs.
- `skills/design-workflow-karios-skill/skills/apple-look/references/code-audit.md` — Converted omitted local HIG-page references to official Apple URLs.
- `skills/design-workflow-karios-skill/skills/apple-look/SKILL.md` — Updated bundled-HIG claims, loading instructions, search and citations for a link-only distribution.
- `skills/design-workflow-karios-skill/skills/apple-look/README.md` — Removed inaccurate bundled-HIG claims and replaced inventory/update section with distribution scope.
- `skills/design-workflow-karios-skill/skills/apple-look/references/code-audit.md` — Removed quoted Apple HIG prose; retained source-search patterns and official citations.
- `skills/design-workflow-karios-skill/skills/apple-look/references/hig-lookup.md` — Replaced copied-summary index with original title-and-official-link index.
- `skills/design-workflow-karios-skill/skills/apple-motion/guides/apple-motion/GUIDE.md` — Removed direct Apple quotation; retained official talk link.
- `skills/design-workflow-karios-skill/skills/impeccable/third-party/ehmo-LICENSE` — Added original MIT notice required by official Impeccable NOTICE.md for platform-design-skills-derived iOS and Android references.
- `skills/design-workflow-karios-skill/skills/impeccable/scripts/modern-screenshot-LICENSE` — Added verified MIT notice for byte-identical vendored modern-screenshot4.7.0 by wxm, and documented it in NOTICE.md.

## Excluded Apple material

Apple Look’s 123 copied HIG pages and one curated derivative are not included. The original summary index was replaced with titles and official links only. The wrapper’s MIT licence does not grant rights to Apple’s text. Consult [Apple’s official HIG](https://developer.apple.com/design/human-interface-guidelines/) or the [original wrapper repository](https://github.com/dickwu/apple-design-skill).

| Original file | Reason |
| --- | --- |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig-lookup.md` | Contains copied Apple summaries; replaced by original link-only index. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/accessibility.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/action-sheets.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/activity-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/airplay.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/alerts.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/app-clips.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/app-icons.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/app-shortcuts.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/apple-in-app-purchase.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/apple-pay.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/apple-pencil-and-scribble.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/augmented-reality.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/boxes.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/branding.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/buttons.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/charting-data.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/charts.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/collaboration-and-sharing.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/collections.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/color-wells.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/color.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/column-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/combo-boxes.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/context-menus.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/controls.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/dark-mode.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/design-principles.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/designing-for-games.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/designing-for-ios.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/designing-for-ipados.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/designing-for-iphone-duo.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/designing-for-macos.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/disclosure-controls.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/dock-menus.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/drag-and-drop.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/edit-menus.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/entering-data.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/feedback.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/file-management.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/focus-and-selection.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/game-controls.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/gauges.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/generative-ai.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/gestures.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/going-full-screen.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/gyro-and-accelerometer.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/home-screen-quick-actions.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/icloud.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/icons.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/image-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/image-wells.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/images.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/inclusion.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/keyboards.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/labels.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/launching.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/layout.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/liquid-glass.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/lists-and-tables.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/live-activities.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/live-viewing-apps.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/loading.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/machine-learning.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/managing-accounts.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/managing-notifications.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/maps.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/materials.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/menus.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/modality.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/motion.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/multitasking.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/nfc.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/notifications.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/offering-help.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/onboarding.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/outline-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/page-controls.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/panels.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/path-controls.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/pickers.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/playing-audio.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/playing-haptics.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/playing-video.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/pointing-devices.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/pop-up-buttons.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/popovers.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/printing.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/privacy.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/progress-indicators.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/pull-down-buttons.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/rating-indicators.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/ratings-and-reviews.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/right-to-left.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/scroll-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/search-fields.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/searching.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/segmented-controls.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/settings.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/sf-symbols.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/sheets.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/sidebars.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/sign-in-with-apple.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/siri.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/sliders.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/snippets.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/split-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/status-bars.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/steppers.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/tab-bars.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/tab-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/text-fields.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/text-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/the-menu-bar.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/toggles.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/token-fields.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/toolbars.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/typography.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/undo-and-redo.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/virtual-keyboards.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/voiceover.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/web-views.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/widgets.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/windows.md` | Apple guideline text or close derivative omitted; official link substituted. |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig/writing.md` | Apple guideline text or close derivative omitted; official link substituted. |

## Examples

The pictures in [examples](examples/README.md) show George Karios's own projects. Each one was checked before it was added. The activities and tracks are sample data; none shows a recorded activity, a home area, an email address or another person. Map data in them is © OpenStreetMap contributors, under the ODbL.

## Full file inventory

Paths are relative to the repository. `node scripts/inventory.mjs` rewrites this table. INVENTORY.md itself is listed without a self-referential digest.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `AGENTS.md` | 2271 | `7ff1cf1a76d17eb3cda4e13e7ea25a8fbaa1701bc9f8b5cc09d2ac1fc491842b` |
| `FILE-REFERENCES.json` | 217904 | `b7000541de5de3b0e282c811e6aed2d630ed10e53f902f187dca082e094509fe` |
| `INVENTORY.md` | self | self |
| `LICENSE` | 1070 | `0fb89709ed6b13406e01a79ce241480acefe6a37320a5d8245d54755ac090fb7` |
| `README.md` | 7444 | `8061088ba36046d03bfb9170c1b56d037835843b5714d1cb2b1c40392be9b37c` |
| `docs/workflow.md` | 4425 | `e93e3636f9b65de9f16c8b6b092b3b15d8af129e642b364a36ab341491a021b5` |
| `examples/README.md` | 6901 | `b8e61a5e10c39025201021cffad2152345d13c6f091a7183db4bfd000de173da` |
| `examples/images/gpx-before-after.webp` | 167770 | `f10f0f2b3a0193d80b72bf23c03b72cb6bc7d40aba7066d7c61d2b471583c4dc` |
| `examples/images/gpx-three-options.webp` | 98816 | `163751812ead9a48fca16e218fcdd6d3f5d11df269861f0b60182cbaff62f53f` |
| `examples/images/landing-day.webp` | 189746 | `e3c4add117711932ae6ccc74c0f74a1f9b74c08d70e3ac6efd6840d7411f7537` |
| `examples/images/landing-not-picked.webp` | 123886 | `d1c5ece5fd20869ad50179e482c01b8b44addad7ea8acc26befdee43636c8a99` |
| `examples/images/landing-opening.webp` | 135590 | `3af288bad763976566f0c7ee02c8a23d81ab527fc2036983bc857b1296ff8cda` |
| `examples/images/landing-phone.webp` | 140922 | `6fefa66c803b87979abbe68f66885296cd8319151beb39cbe06622b058d840bf` |
| `examples/images/landing-phones.webp` | 107184 | `b1b2ef142320601235bbf1f8ab6b92c84f2da3c968e953e29a0fb34da0b8a3f4` |
| `examples/images/landing-tiles.webp` | 39806 | `73dbcf9555e1934737f1ee4dab3220bd1b64b419e47caed832ea8821c1438325` |
| `examples/images/login-built-desktop.webp` | 130118 | `9a95228df6a0f598bfbcabacd9daebfbc8e5fbdc20e1de6d752f54408107d8bb` |
| `examples/images/login-built-phone.webp` | 110356 | `5babcecfd4f8f14d58229804b2a971f561bf9fb49e77502eb7dac470f0d9fcb1` |
| `examples/images/login-printed-map.webp` | 172452 | `0fd7a50932968b3130849ee9404be75c1ac6a188eaf84b13f14a3b2bf7402e0d` |
| `examples/images/login-route-border.webp` | 169764 | `03cbd28cfde77d09d317b6cd453c352ae8659dd631bfa78bddd22c5e9669ceba` |
| `examples/images/login-side-by-side.webp` | 149562 | `98da277937d8b99c3234775d68854e794bcc4ad24587b09c574c34656c3bc608` |
| `examples/images/site-projects-card.webp` | 78122 | `fbf11d2db7621970f6034967b211b01291b536e6f68f8f8219a97d395b7c16b1` |
| `examples/images/site-who-i-am.webp` | 88026 | `dfeb9b6987648d6c7d35dc6f2dce71eccb13f46cda34768ef5de1fcc6d2f18d9` |
| `examples/images/sports-built-phone.webp` | 78084 | `a69ed6d32d310d518774fe6e9971983e45bb7e4ac38c3f71cc23021620521222` |
| `examples/images/sports-built-trends.webp` | 104342 | `7e39f827e72dbb5ac959f8626d6826db1ae21fd68b83007249a5b70d0c7f9887` |
| `examples/images/sports-built-workouts.webp` | 97330 | `9c4313f5d8e9f843fa26ac1db96cd90106d9ab8d80fdd44bc02a4bddfcba88da` |
| `examples/images/sports-one-page.webp` | 79064 | `77a863406c71e9440b0b422e1279762d7d3e66790846eb03f46cfbe67ca64549` |
| `examples/images/sports-three-tabs.webp` | 69718 | `2fdfce733572069688b7dc5444ccb87f9d6ee43fe59df364fc82f33f5a6a9490` |
| `scripts/inventory.mjs` | 1662 | `17259d8b1117a29395ee662d9827359a3da96b661535660b2d5cb917b31f9e56` |
| `skills/design-workflow-karios-skill/CREDITS.md` | 2121 | `2b8327b6ffde0bbe73090f0cb333344011caf1d939e53fe4e349263a0029c548` |
| `skills/design-workflow-karios-skill/LICENSE` | 1070 | `0fb89709ed6b13406e01a79ce241480acefe6a37320a5d8245d54755ac090fb7` |
| `skills/design-workflow-karios-skill/SKILL.md` | 7985 | `8d7b98be3f2fd0b5cfa52d0ab689c04a3cb17718efa7c9dd4e283a4c927d8407` |
| `skills/design-workflow-karios-skill/skills/apple-look/DISTRIBUTION-CHANGES.md` | 638 | `5e395e665f2c571b200b559dfe917b9594acae7cd070fe846b92712200a29208` |
| `skills/design-workflow-karios-skill/skills/apple-look/LICENSE` | 1066 | `6c57f1c4a59df247a04182c9d95a45d8e040cf6995b44f1eb51d92a02ca47365` |
| `skills/design-workflow-karios-skill/skills/apple-look/README.md` | 7644 | `e2e14f89688f818fcc1c3c663f259dc45e80d4934b4b503565bc7bc818e7885c` |
| `skills/design-workflow-karios-skill/skills/apple-look/SKILL.md` | 46775 | `961d589aa6871bb9bd455f0793b32e9e4e25e57a956259b2a27ca602e6b2e955` |
| `skills/design-workflow-karios-skill/skills/apple-look/references/code-audit.md` | 14001 | `df949a4a0b187d167dda11393724acda41f25e0815a9110bd69e5ab04029ca02` |
| `skills/design-workflow-karios-skill/skills/apple-look/references/cross-platform.md` | 3079 | `65b47876fd3320726efc80c75b3e07dc1ee2c7291573f0b047cdd3b1eebc17ed` |
| `skills/design-workflow-karios-skill/skills/apple-look/references/hig-lookup.md` | 11665 | `72ef73c2cfdf86f0c41dd0350aecd9208c7799d37acb647b753450f1941761a3` |
| `skills/design-workflow-karios-skill/skills/apple-look/scripts/pull-hig.mjs` | 34149 | `45dc5000c63d8b427d96f3df7bf21a34e3d1f29f2fcd25d20ea1e30658fbb1e8` |
| `skills/design-workflow-karios-skill/skills/apple-motion/LICENSE` | 1070 | `4ff5bdb7887ec1435c9cab0e8d1a7caee704d894d65c2a008ccc68b1cc2f260b` |
| `skills/design-workflow-karios-skill/skills/apple-motion/SKILL.md` | 2861 | `3ef41d6ffb876049c3ae1e363d7a1522c496e0c1ce113a9eb74ec9c928134276` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/animate-expo/GUIDE.md` | 17324 | `991f0e8fdb36f7ea7af718d76a03d30419a4eb3c49ad19c176deb2244f7dd29d` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/animate-expo/RECIPES.md` | 16808 | `1193cb71334da2e2341778dd92bec9ac79d989cb07fd55d661f324ed5871e718` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/animate/GUIDE.md` | 11349 | `2a1c28eb977959f7d0bfd53ad237c4b5e3a7de57bcf7288a68ff8989bdf5fd3c` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/animate/RECIPES.md` | 7957 | `21ff63d84391db8d96ecdf9170095f55a42c836ccc36fd3269c4772bab031ba2` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/animation-performance/GUIDE.md` | 13106 | `cb24043e20adf6e228df79726f96be9144ea60e02fe3283fdadc3a50677c7dcf` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/animation-vocabulary/GUIDE.md` | 12945 | `a513922c51e6923e9996bc5418af79c494de6d96d89b705e9bd8ccfdd7e1d8df` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/apple-motion/GUIDE.md` | 22526 | `47f20032e94f0cb80dc9686ba893180486f01aecbff0ed69abfc2eac6b833de1` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/find-animation-opportunities/GUIDE.md` | 9392 | `c5ac6ff819ac2f10551d5b625f7856405779daeaeb04c62d53fc958db4588b06` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/improve-animations/AUDIT.md` | 7387 | `551c8473e20e5f4774680bc24d45e1c68e50992582720905c6b077756b7b5a55` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/improve-animations/GUIDE.md` | 7711 | `6222813d81d30944cc597048b1602bed86fb8e33c1eaf847853501a60135ef7f` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/improve-animations/PLAN-TEMPLATE.md` | 3100 | `0a08ac8e23fd2082d7ffb86aeed7b789de77328c3cf874b16f1a755f2ef0a6ad` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/review-animations/GUIDE.md` | 8170 | `48d841fca0a778dbf8a0f7184afc16cc3c6e04e30e73dfbf7696d6dd4059617e` |
| `skills/design-workflow-karios-skill/skills/apple-motion/guides/review-animations/STANDARDS.md` | 9801 | `e7d3605034acda54ca13e43aec9e64d65b53de20f75b11b8d694e373012fbe07` |
| `skills/design-workflow-karios-skill/skills/brainstorming/LICENSE` | 1070 | `a37e0e9697144819e1d965176ac4ae5bc3fa02d11e7812036bbcadf6dafe2400` |
| `skills/design-workflow-karios-skill/skills/brainstorming/SKILL.md` | 17707 | `76fc1645fc9f1d0945e523808d7cbcc4df5edc03dfa6b634f52bc20d7f7733d3` |
| `skills/design-workflow-karios-skill/skills/brainstorming/builder-check-prompt.md` | 881 | `36d51a4723d6f0a3ce5811a0ea3b3a8424f07533947e1355f5d8cb8cce40c55e` |
| `skills/design-workflow-karios-skill/skills/brainstorming/scripts/frame-template.html` | 8379 | `82b828d8cb1551238550355eff264e065482272961457e226598b25f9fb9cf0a` |
| `skills/design-workflow-karios-skill/skills/brainstorming/scripts/helper.js` | 7020 | `e295414bfd3e8c96fa8b805bdff987d07df32499506bc371b91b67b89b89d7c3` |
| `skills/design-workflow-karios-skill/skills/brainstorming/scripts/server.cjs` | 25699 | `763abf96510e0b892a1141397b31aa82ef900cf87ed34dde94bc8782baf4a7ca` |
| `skills/design-workflow-karios-skill/skills/brainstorming/scripts/start-server.sh` | 8124 | `e017fb924d456497e1ebc903dd59e8f06dfaef922b436e5bd02f9c128b7a5048` |
| `skills/design-workflow-karios-skill/skills/brainstorming/scripts/stop-server.sh` | 3263 | `0b5ccbbd57f62d3ed88993f7940b5ee0e5c0fc9b21c550c623da4f6292e47daf` |
| `skills/design-workflow-karios-skill/skills/brainstorming/visual-companion.md` | 14188 | `508018aaf70a317f74b3c74e6c8f8f32aecf8f05765826fd909a26a1b3cd3cc9` |
| `skills/design-workflow-karios-skill/skills/frontend-design/LICENSE.txt` | 10174 | `0d542e0c8804e39aa7f37eb00da5a762149dc682d7829451287e11b938e94594` |
| `skills/design-workflow-karios-skill/skills/frontend-design/SKILL.md` | 9390 | `d91970639e9f5c37682ac7ab60094d35f1c7c1f38d731bd56396563aee10c1d3` |
| `skills/design-workflow-karios-skill/skills/impeccable/LICENSE` | 10766 | `02bb8c3b4e70190e3986c0404ad2fd8d639b4f534252d82379cc1b502b6d1812` |
| `skills/design-workflow-karios-skill/skills/impeccable/NOTICE.md` | 2291 | `8dc3670f1a276d71ee8b519170ce504b43ff2b51522b46dd02f7d326ef3f2a81` |
| `skills/design-workflow-karios-skill/skills/impeccable/SKILL.md` | 12679 | `0fd732f6f72709c34989b6b1f2b0e462755aeae51877cb0c2b8d24b2682020ab` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/adapt.md` | 11375 | `ea9dfb9576f5f6566d488e3f2b9b3770e974e2b4b05d6e69724898f1e16845dd` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/adapt.native.md` | 3910 | `acbeecbcbf6558d438ed4aec6b85027d72587bf181b8ae12d4dfbe8dce62e9a5` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/android.md` | 4203 | `43780abcf10ac12a569d98001ae38af2b337727a0f7ce66268246ac1d54b5d34` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/animate.md` | 8753 | `bcfeac70dae3a796e79eb126a44d0b41bd7235a0a734159ebd3adbfcec37b1f8` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/audit.md` | 12607 | `0c51b8309a4f4e892b51e3eefc3b78817cf6200f363d937e02cb5046b0a7adaf` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/audit.native.md` | 9235 | `4104fa0fb99352eb0a0768622b1eeffe970e10435ae72bcaef13cf783534b14d` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/bolder.md` | 3497 | `bd217b7bc011c2346ce94902071ecd940aa017e8f563539e31c1ad38ce256401` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/clarify.md` | 4590 | `6c382f8283756e8a693d832b750f7e4cbff1ca5bdcc3825b2b4ef4da9f21876a` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/colorize.md` | 4537 | `d1fbd55074abb2251bdaa03749d34acc42c38e46e47549f18f5848df57d43c42` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/component-review.md` | 8017 | `6996198844d6459392b816e7bfb7d256f07b6884614e88069ffab5544b4886df` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/craft-floor.md` | 4749 | `9ed569418edc4a348ca6ac85cc2436e95e9ebfa624cabd352b809b7c1f2ff8b7` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/craft.md` | 555 | `9205e222bc6565b37fb504ceec93233c2d2a456802b69d16e6b1c44723907c4c` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/critique-rubric.md` | 19937 | `ba070404e3f61c62b40c25a5d096b803825408de12a0fbb559b1587c89692866` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/critique.md` | 29418 | `baa74a585f4e5ec731b040ae08b7f50288252d333e3ce79596507f10c7707d88` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/degraded/asset-producer.md` | 8478 | `153936d4487fd9bf495f50b96c0c4fee258144583192d7f040310fc08384a02d` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/degraded/documenter.md` | 3834 | `5a175082e1357b20cbf25c965e18b520700aa441d9fdb76757cc43fc590b9305` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/degraded/finish-reviewer.md` | 16751 | `905e318d3664baae7ac01afa8d52446e8e9aff92ed549a582cd71f6569411ae9` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/degraded/manual-edit-applier.md` | 7685 | `357b19acc7ef688c337a4f020633a49db23c84620b13636f9ff20d3ab934df1a` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/degraded/motion-reviewer.md` | 6666 | `363003cd992724abdec08c30d54e79e33829d1938b5f875a7770be98d15e043f` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/delight.md` | 3716 | `56500b1f9d2fcec8324d7f448d813048b5831a46d3feeb1055bd3eb17ec3660f` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/distill.md` | 5626 | `a5702d46b5a17a38c555044439c2e76585848ee8c5a74b8470fa5de06aaa03f8` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/doctor.md` | 6034 | `729b2d4779652b14f0dd8ac4c128583ab54199a3c6fa35936ba74a8653ef98a9` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/document.md` | 28328 | `6a729b362d2a63ba7a17d14a122fa35963d0cf5923121204cc59708edd004a7b` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/extract.md` | 3337 | `29044a3df6598786b2f9023af89aa6683b9745b7cd9a0c89386da2d0e50e0166` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/foundations.md` | 8053 | `14b82972d43d8285a1a02c4741b92ac93a5d7d968773a17615650b2a6e0bdec5` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/generate.md` | 13418 | `d85a316324bcd676a1b81a7adf1f321d997885829fedc038145af9558a5a680c` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/harden.md` | 10748 | `98244db22d907a134cac0c94ffb829ba480ba61cfac67ae155ac2f46444da7c9` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/hooks.md` | 17759 | `d9bbd42c311ed28c38be9fc4dc460a23ed6042c6b8911cdb73df8b746da27718` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/init.md` | 12583 | `21d4145ce76c4385e47db7c3e08660034afe730e8e1f6925d31b63d92c73c066` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/ios.md` | 3812 | `40c87038b5f75147a5952a96237acf312a327bf70c1bcd8e0a5f064625ae9668` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/layout.md` | 5161 | `64802d14087fc96b38ef3881fef8098b36068d07f3b942031637b18eef3dd2af` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/live-setup.md` | 8447 | `ceddbcf4515c3c45f5a2bb57c188a620f0cf8001f2288df73c58d530f895689e` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/live.md` | 42347 | `e3136b2f1a6000e7451559dd3e5fe75cf485ddd4de1ee3f5662ce3855ddbdcd4` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/mode-operate.md` | 4716 | `7a52dd7a94ee75f6ae89542c86a1b6e1d306812b16e0d9dbf12d4acad44d148b` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/mode-persuade.md` | 3638 | `21e78c8a77badb3f83290cd4577ed3b24bd4dd3b57136d7da75733d4f3ee9ac0` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/mode-read.md` | 4396 | `a569989e6a3d6453b4c45e9474e162a15cc54e11732ac6baa7990a6e7cccc0b5` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/new-work-comp.md` | 14549 | `71a592003a996a4833ee027b128c36a93a98cfddb69e12754397f3d9ebdb4136` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/new-work-world.md` | 20026 | `9a5e6d6e6d5a5563f84c3c535bc556f8daf06a093e3f5013cad6c81de96e2f4f` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/new-work.md` | 35236 | `710c72eab7a172a9edd8f8b6ae1de2c8783e8f6cb0dddc58937d7ff0e8d6c876` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/onboard.md` | 7966 | `9fa9e5cd55b00cc17ddf0d8053b8f238ad833d0d4527933257d9f1622833c8de` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/operate.md` | 4145 | `a9d2203acd45ca33a13d5c68b02b23ed512425ac15f0e8438318ed124b43729d` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/optimize.md` | 7577 | `7ecc07226fa99b198eba37ea57f3c3e2465a80cc65093f0098dc888f7ee27273` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/overdrive.md` | 9192 | `3dcde0d10ba7098b8fc10557663ec10af3505d72cb78282e9a9168ade0ef1009` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/polish.md` | 6728 | `48b1b024c2c2d168197570382ecd7e19e5c25983fc7c014ee79d53de5517037a` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/quieter.md` | 4996 | `51592b206ae91048701d221391a1ecd9011c6a103ecf8f2c29d7c0896198ecf5` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/region-map.md` | 3361 | `4ea8e05d0f88d24f182ad554da84317f90b9730e29fad262143ddf423a1f8645` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/routing.md` | 3336 | `56285b28b0ffe471761c2ad062d3f933ed2346ca1b617f1323a30fed99a1a852` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/shape.md` | 3547 | `a55f016c046cb6a27c55bd7f346375aeb506a755c4fbca19a5f92dbd42309c23` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/typeset.md` | 7035 | `1c6cf66f66276da34b52f059cf64bfbb1e4020bab27cc3fd11ce399e58edcb8f` |
| `skills/design-workflow-karios-skill/skills/impeccable/reference/visualize.md` | 14053 | `3138cd268dd74f2726c480b4172742a36eb84b4a0ca9b55b644b409491389e6c` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/VERSION` | 7 | `ad293b715e631d84895611a4991dfa1d0f824c1ed575cf93edb6a51492ed9e69` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/command-metadata.json` | 8318 | `c6dcbeed7f13152205ca022c8f24d08683770835083f0a7325261c1c2d5f215c` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/data/font-index-failures.json` | 2437 | `835f19a0a3812f3652dd6979a2ce5597f654fd01f26e1b420b92d5f42b997ce4` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/data/font-index.json` | 1100013 | `47edbdfaf27073c47033d1ac7dfee881be49e2dcbda7671d1157300481dde6da` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/engine-checksums.txt` | 787 | `343d11ab21d990cb0948efb1d7cafc97c6438bc748a9bc95a917504a7baea4d1` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/impeccable` | 15173 | `44bfbfffee8c455dbae7da8190c1199efa509f4589461077e5d3138a5f46fb14` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/impeccable.cmd` | 17217 | `a26f093ef228d407a4d9e04fb7218e19e536d55cce1c02b44e1a3222c3126995` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/live-browser-dom.js` | 12283 | `4b379aff87ce0f485008a2b6a0dc711d00a869f5cf0ec2459279d6364fbf0c9e` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/live-browser-ignores.js` | 10423 | `ba8905ab865fde5162e34fc17eb80eba26cc990b319b14a6eed6ca89fd491897` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/live-browser-session.js` | 5838 | `e042339a54d4521fc47555b602013ed5b51410ec9d7d8878d99a526f5f237f68` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/live-browser.js` | 567090 | `a106fe7b4bb4e24667f9a7d1eabd78b54bf3ce90c9932be93f38078236bb0959` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/modern-screenshot-LICENSE` | 1077 | `1daae2db27daba18a7e21bb56e12e19b8de6c1197658921f09bbe550f7106579` |
| `skills/design-workflow-karios-skill/skills/impeccable/scripts/modern-screenshot.umd.js` | 29290 | `bb36665889124a0b6e15f16045265737449c3bdcf2712cdb08af3cfa01563e2b` |
| `skills/design-workflow-karios-skill/skills/impeccable/third-party/ehmo-LICENSE` | 1056 | `1126322e2cc8d165adc4c792eeb195717de2bcc7b39be1ce77959d78e87ef685` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.claude-plugin/icon.png` | 48078 | `28e9dc3a20b8d48ca49d6a05a39c9f40834c0bb0c87001a9668f93b7d0e4ceb8` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.claude-plugin/marketplace.json` | 420 | `e86e14dbd554e2918160725b7ce98129df5e868132a0e2f0290978e9743b2a53` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.claude-plugin/plugin.json` | 763 | `e6488e1d6b0c1e8d59e7bf2eb2a537590ceb8c6f90a6a2c69ac246d758ccb6f9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.github/ISSUE_TEMPLATE/config.yml` | 27 | `13064e7bea658e01e718b414fbb7b3b244f36411fe25ee2055c151f7b534547a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.github/ISSUE_TEMPLATE/feedback.yml` | 537 | `b1c6b9f84a9d2a85fc17ea7078721b46734acb3cd9671b71a0a8f82ff4af22e9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.github/ISSUE_TEMPLATE/new-fix.yml` | 807 | `e061fd2f88f4f34fecc4199b4862740ffad52a0bf236e161922408900836ebba` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.github/ISSUE_TEMPLATE/score-report.yml` | 2112 | `0801c15b52ee64412396372fa519e477ab13ec733d51f1018eb96d42ca761a1c` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.github/workflows/release.yml` | 4241 | `0123cfb9f735cb5d000876c3cbb72d7e27d5fa7bac0965ccc81d7cbdba3abf8f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.github/workflows/test.yml` | 568 | `2c46a9b094459c0bfbd60a1d85d49a00efd987175bf336850e2adb02924e7ea9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/.gitignore` | 51 | `53b086f4189c031a4011e8e48b1108e5dcb17bed9465372c777280266ac70014` |
| `skills/design-workflow-karios-skill/skills/unslop-design/CHANGELOG.md` | 38596 | `5d6063ed50d5cafb7fcccad8b251b2ef4ade962ec685cf3eabc319494b8b62d6` |
| `skills/design-workflow-karios-skill/skills/unslop-design/CONTRIBUTING.md` | 2776 | `c48d833d995031d6eb58787dcbffe1c67fff78ee47b32a05419dabb5c24ffb4d` |
| `skills/design-workflow-karios-skill/skills/unslop-design/LICENSE` | 1068 | `e8dc36cc875027f03d696207f56f70db5a19d1c7fd329d420e498dbe21bb1b16` |
| `skills/design-workflow-karios-skill/skills/unslop-design/README.md` | 13792 | `685cfdfc353517137c7512575b358f0c385c99307e05bdfd6bd08de6f8b15eba` |
| `skills/design-workflow-karios-skill/skills/unslop-design/SKILL.md` | 18116 | `6de17aee42fcc11d8f40c42a5b0954ee4d5af56f45d91a7219804703587cddfe` |
| `skills/design-workflow-karios-skill/skills/unslop-design/action.yml` | 6025 | `85dbb1d0039d81bd923c28da9acdc66676669844ab94abb8df079d190d33d187` |
| `skills/design-workflow-karios-skill/skills/unslop-design/agents/openai.yaml` | 360 | `8b7e77f1aab27ebb9a396f82c475e57b40d36b069158b4a90bb15ac8c9f27344` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/hero.png` | 912783 | `d550e10ca7e8a268afe1443be83e339f31431f0d25728098491fbdae0544f596` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/hook.gif` | 51451 | `0b2b966c03a868d1e8657faf62963de4d0869b7fcd8cad6540778541924fb0bf` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/pr-comment.png` | 261285 | `eee389cb2c9ef3ba0d294be801cdfa6b8b896dbaafb36604f8698a654bc4ecad` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/process.png` | 55185 | `a863c6b2038055505a17aeddc1f301b89668d0454644796f32d23e4310ab16f6` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/process.svg` | 2153 | `ba93f6249d0298507c32c904935bb02848b1e2c57a0e1c73c7b54a37e576ba3b` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/refil-mapa.gif` | 1094315 | `8464327072ff7dacbedfb1253a964012a2c7202e8547df828613af4a04dcff51` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/refil-perfil.gif` | 1244618 | `5657edcd458e9054e1e3a4590e0bdf696d79aa347fd1f99335dcd0490beb2c62` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/social-preview.png` | 234643 | `bae677c3c2265ad3dcb90375e70c2a190c4b72cd79c68b853d9e285563aff721` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/swiftui-before-after.png` | 446555 | `cf5fae8ee100bed035190a4bc07948775b5e26f2043b7c96a22225b9d4573e8d` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/videos/hook.mp4` | 327159 | `7cbb5f334141cd4a1736c3b14961898a7934da3788ec08d5a1d4e3f0cad0d5f2` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/videos/refil-mapa.mp4` | 1115116 | `627defd87058d29bf860195f77df77472367289788af6d73077f6185613bdf2f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/videos/refil-perfil.mp4` | 1181755 | `8b3e575b069d40141f86a442f2f1ef480d158f0fe092aa312f161d8fa95abc84` |
| `skills/design-workflow-karios-skill/skills/unslop-design/assets/web-before-after.png` | 336573 | `a9020b9d6b1f8f89f7b42500b5bc079a8b7ecc4a79b4dce1c93a1a65c88f6cf1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/bin/unslop.mjs` | 6277 | `b7f243a41330d8dc97286b0fb76c09b930f8a60130a120bf991363807ceac42a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/checklist.md` | 31621 | `e62b92463e8e93490a46f0486fa75395616610fd9ced8079ca86b396f53d6e69` |
| `skills/design-workflow-karios-skill/skills/unslop-design/context.md` | 3989 | `abd741683cda624fee21c0c93e0fe30c1ad3c57e0248c8e3e45781d7ef7c3b2e` |
| `skills/design-workflow-karios-skill/skills/unslop-design/critique.md` | 4008 | `f7c7cb9159cd6cf8c8599d7ef465e8d1f91300290db88d6666a46c094e5d0765` |
| `skills/design-workflow-karios-skill/skills/unslop-design/docs/demo/after.html` | 11533 | `8552512c153fb1a96d1e63e211f73edd7be04357a6c7a1359bb47e8d7ec4b901` |
| `skills/design-workflow-karios-skill/skills/unslop-design/docs/demo/before.html` | 5026 | `0aa992615cf230d8eb9363ef2fcd70cd6be70685249f7f1aa949b99c559e9be4` |
| `skills/design-workflow-karios-skill/skills/unslop-design/docs/index.html` | 16973 | `202e3be824b22bfe0208384537e20f0fcb7b2210063b1039f0bfac55d78207b1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/compose/after/SettingsScreen.kt` | 3514 | `8a0d8fb878236bc8292c0d44a5039b5e2b9a4c0fe4933c7702ee4b5da1dd323a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/compose/after/SettingsState.kt` | 659 | `4dd608999262350fc3239e76ef8e829a5b83e0fbb6c2d35de05b92f469d86dc0` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/compose/after/theme/Tokens.kt` | 983 | `25ec1c569a7c4cc69e2e8ace2186ada29d9f1a0acb4c06a0f9d7743ba3ba27cc` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/compose/before/SettingsScreen.kt` | 2087 | `d0c079c9b02f21f35e0d063aa36522d23729e73c77aba27b4a3dabde8a5bef6a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/compose/before/SettingsState.kt` | 471 | `6591fc7164551c714dae97e1deaf8063b29c6e3b15078fda9a6f20b34e943bf9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/compose/before/theme/Color.kt` | 271 | `431fbdcc705684b13335f49140fe6128ce1029d5892fac26d90c7e9045f687cd` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/dashboard-after.html` | 11533 | `8552512c153fb1a96d1e63e211f73edd7be04357a6c7a1359bb47e8d7ec4b901` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/dashboard-before.html` | 5026 | `0aa992615cf230d8eb9363ef2fcd70cd6be70685249f7f1aa949b99c559e9be4` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/swiftui/after/SubscriptionsView.swift` | 1833 | `d03a0a9857d7be671ed2491f099bb077d687a359a47714e15186ae592f49a5c1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/swiftui/after/Theme.swift` | 756 | `dacd5796b4619e23dbd39efdfbe4c1bc4dc6aafb011e1777a796ae3217c1b477` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/swiftui/after/mock.html` | 2872 | `db112f2b667dd654e018fb53a410a344d6a89611215710e0eee8f877054ebcc5` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/swiftui/before/SubscriptionsView.swift` | 3762 | `2f0e098624ed03bc85db572d2a6281e43cec76d2ea56712927667ed55cc4d863` |
| `skills/design-workflow-karios-skill/skills/unslop-design/examples/swiftui/before/mock.html` | 3062 | `b254713d06ed26beb3b031a3dffed55fb5c1245d5832d4d0bf2e6ba5caf5b0b1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/guide/automation.md` | 3816 | `708aa8977a8fda05475b0f2204395e5c1267a109a8f7f7bba99ca203e240c473` |
| `skills/design-workflow-karios-skill/skills/unslop-design/guide/faq.md` | 2069 | `433b26f9e5a355481a5796310e01a0c4f16c8126e2eb2943005f2355c0a41da1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/guide/how-it-works.md` | 7041 | `1ff32b36c97c9e07fcf13aa71e012988b7e252a753a4c40c92264d7a08e16852` |
| `skills/design-workflow-karios-skill/skills/unslop-design/guide/install.md` | 3232 | `9c56dbbe7a199abe7a102fd90e4b5ad4a3a6cc270f63a40f71ac5fe3a1c56900` |
| `skills/design-workflow-karios-skill/skills/unslop-design/hooks/hooks.json` | 527 | `a62cac45d9cbd75d0bcdabb2d3554d6bbf71b4dc7553f908d382f6764f037f7b` |
| `skills/design-workflow-karios-skill/skills/unslop-design/hooks/unslop-hook.mjs` | 5901 | `94bcf55f61a6736faaf94a22148831721832aaedc3b90323306d84730eccc647` |
| `skills/design-workflow-karios-skill/skills/unslop-design/install.sh` | 4214 | `3422013d7ca398213ff135c55dc54216220b6612da6938e92d99d7e269ba6b7b` |
| `skills/design-workflow-karios-skill/skills/unslop-design/package.json` | 989 | `6bd2df69035ed2bce5991dbe4191860b0a9905823d6c9f75b3d154780e9b5eca` |
| `skills/design-workflow-karios-skill/skills/unslop-design/platforms.md` | 4524 | `79d19f3a649204d12aae02decb6986d753696a10ef00b08911386aa0db5a6199` |
| `skills/design-workflow-karios-skill/skills/unslop-design/process.md` | 21928 | `3844f17a0e8730fe0022167fb797debe602d7a3e232fcc7166dff2a125df95ad` |
| `skills/design-workflow-karios-skill/skills/unslop-design/references.md` | 8156 | `99dd824838b3dcc4680476953fb90c363b9f6fb569bf8bf730d07a8b5b41c930` |
| `skills/design-workflow-karios-skill/skills/unslop-design/scripts/contrast.py` | 3496 | `4d5fa0d06251e8f528156ad12c0c8584e0a7cfd9ad9be19058751e3600a0b73f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/scripts/slop-scan.py` | 50582 | `aaa20a4319a2b2077b335d76774871d2a3aba1db2001599ea94f216e32f07489` |
| `skills/design-workflow-karios-skill/skills/unslop-design/scripts/test.py` | 7826 | `7c15814430d5676a3bfea0a8a366a96264647bd8328d3794c5c21ff41cb1be94` |
| `skills/design-workflow-karios-skill/skills/unslop-design/scripts/unslop-score.py` | 17033 | `ee707d366781f2043687fd839dcba35b152f24904e21b9632b7f32a3e9bcb55b` |
| `skills/design-workflow-karios-skill/skills/unslop-design/scripts/validate.py` | 2908 | `90d5bbc34cb988722a2ed4bc604e4e03a873122e708fa55bed160c8eba29e73e` |
| `skills/design-workflow-karios-skill/skills/unslop-design/scripts/web-audit.mjs` | 41569 | `caee0ce29931daa3a173742f5527b16a75669a1b4ba69df956d4bc08674ff279` |
| `skills/design-workflow-karios-skill/skills/unslop-design/spec-card.md` | 2314 | `af722db604ad470860d52520bb36d16b683ba8ef6920d8d98a772bef8e7b2f8b` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/baselines/dash-before.json` | 1077 | `7c332d975d405b5da7c02cbb90075b14c039580b91895c71ce71e4974322617f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-css-image-hero/page.html` | 401 | `836f4f2c2835eacc5ed09f5f15be02e0154e764c8294eb9c1ad5679e634c0d40` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-faded-icons/faded.html` | 673 | `0409abe5d0e96f91b435d5f592f206b0603c9b3d0668ea317e24286dd8430b9e` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-gradient-own-bg/index.html` | 524 | `6dec7715f7b76a9b7ecc87a66fdc492a7def8cc791a06ddb21db4b5a67c2d4cb` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-gradient-text/page.html` | 320 | `739a8826dac3b4880aa96f5a2ac4bce5f4dc18dda52c156bbf9b7eb9a35dbe62` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-grid-edges/page.html` | 325 | `08d2f0c049c504cac6cee6d5ef0fbff8efc4602acaf3191f96190463ea872ff1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-reading/layering.html` | 4200 | `bfc1a7eb7c30a787a98da9b57ce8aca9cac2512c840ba8ade463bd1a27474e30` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-root-200/root200.html` | 193 | `04a20ee987a0d1cc5039eab1d03690f0b33eaa40230cb59b82dd5ee0623d155a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-svg-chart/index.html` | 714 | `7028878a7cec4bd7d59567d8d44fc1fbd018befde942dde6e4bb21f46c7a4f6d` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-svg-text/page.html` | 348 | `e1cbb0d56a6b6b2ccad7d165aa0f6cf031c7a7e9f22a31ee15322f8c58764483` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-typographic-marks/check.html` | 207 | `117583549fea2f2d0cc525bd5ba396a755a89bbbffdd0b4d142f753be72e8191` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/audit-ua-button/page.html` | 136 | `e8f05e34c9aba5f6c108a0a544c3a0d8ccb9a20bf9794a02a8c056977fcc3b94` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/canvas-react-leaflet/MapPage.tsx` | 177 | `3515d1cff84f6510c42eb9324a4825e3eec1e5516fc9ed79962ceb855b0645f8` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/canvas-swiftui-map-tabview/canvas-swift.swift` | 146 | `a2f9b78fff6e278adabae0267179291a025fc32f52a6f5e5c2455e1dc2f955c7` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/canvas-two-screens-one-file/canvas-ok.kt` | 181 | `2a9a7017361503a7b0e68924c7824f89d12837126079ff3ea91a78ee37d9f75f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/canvas-web-new-map/Prices.tsx` | 145 | `806aba60a6b5f9f062787a258ca5704c099fc6da48f78db8f54c26daee3eed08` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/caps-tracked/A.swift` | 57 | `bae075893500a72dd8ec992f20f6ac8c431bcfd6acc7462c9c3b9913a633ad86` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/caps-tracked/B.swift` | 67 | `e2457612df95c013d8a37df8032fcbfdb0ae561c1b8a211692c0cbd75da1193f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/caps-tracked/C.kt` | 127 | `6bebda0acbf603ebc246c733b27a6549e55e7dea13173ac5cd2bf12c59daffdf` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-grid-button-outside/a.html` | 215 | `68d49433b3466f6e88407ef6f8f1578d8ecf9b549223469b8ef263cea28b6dcc` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-jsx-style-objects/Home.tsx` | 562 | `63a0c46cf4652cfc261dba906077bc522cd0b633d241aad9ff0c1162e017acd0` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-mapped/Home.tsx` | 219 | `7eb52b674379c1286c5d6f62bb2c084fe56281659a8e4096cb7bdc500f3e6374` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-mixed-parents/a.html` | 268 | `bb738d295703bd064208e666713d6cf509ed673280357b5237b602b6151a6668` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-pricing-tiers/Pricing.tsx` | 500 | `f3890bb4eb3c6ec126869458028d10e4347ecf8c17da86f00e213d00a15d4254` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-stacked-divs/a.html` | 183 | `3232ddc0710a285ff7fd95ef0a05dbaca7974c0fbd9f762fd8c08b04e9738b01` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-swiftui-declared-first/Home.swift` | 204 | `9a1e4b89db5357182374c7e7cdc9c4e2d4501010076283786945fa12b05661f3` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-swiftui-grid/HomeView.swift` | 443 | `8472e81e46f38e813dd03d4fa3a16d8412b2ed7bf96265c5a55d69db8c9ad142` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-swiftui-vstack-list/List.swift` | 134 | `dd4ccb617887c6e2d23125970c088ecbd20ed2461901bb8d78ef5cf096455ce9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/cards-tailwind-stat-row/Home.tsx` | 657 | `3042c961e671af5ddc4356dc964e5bcade820d98bdcd3db37e12f3b3fbc723cd` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/claims-adjective/index.html` | 94 | `3fc236f879d9e4a1fd6d5c8634843a88a60f47fa7f952612699fb5438f08e84e` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/claims-comparatives/index.html` | 165 | `4017188a4a5a7f423680b24e05ce7f0438511398904732e3f3dcded656cab0d9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/claims-split-lines/split.html` | 111 | `3cca21682ec4a56b5140c4ba6288560bb6dac70ba64488080201c3726b825366` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/copy-false-positives/fp.swift` | 152 | `c9c15b9aed259cad8dc1d33a46774d5d71a89c87e1884a6a62a76827dc9e9e52` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/copy-false-positives/fp.tsx` | 234 | `57bc561a12b3a0c40a159bd6266c9ac6df40061382792ba43936bd342e70518e` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/copy-hype-crushing/index.html` | 48 | `14a6c56d0622812421c4934eab31b3ec73a58a9a0b6b581ac406f22b6fe2c458` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/copy-plural-hack/List.tsx` | 328 | `b172707a02888631875928d5adb60b42014cfb1f5fe66630bb2872e30628db4a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/copy-plural-hack/Summary.swift` | 113 | `50175fbbb94ee30a3f9c4b91a9e95b6388a2b0454ca2970c5828371cb08f226c` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/copy-pressure/Baseline.swift` | 44 | `6a323dbb495f77e4a609e06dd27efcae941259b406ce32f6abaf7390f8b187b8` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/copy-pressure/Offer.swift` | 168 | `a8f3fe1ce0edc10c5fd5470a9dabdea612e34bf56a9179d0b808441d6139fa9d` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/copy-pressure/tagged.html` | 33 | `8f0c260e226a778c4a5b333802615e9a189b74490c412e68b81265f26fc3627d` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-bounce-easing/Dot.tsx` | 164 | `2d1c33115e6c3de335f56abfc494a4d16b4ee2c8c17fb06ead118522e1b0b2f3` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-bounce-easing/motion.css` | 302 | `253259265b15ba1ba76c525540e681005fc0d69d46fade6cf62f4c1e0ae87d1d` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-ghost-card/Card.tsx` | 436 | `b594d23da1d8d07b4b84dd83d75025ff194a4c86bad7677857796fa548879337` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-ghost-card/card.css` | 318 | `bdf37edad5e18aaf07a4a3fe8d67bd23207117e9d3399dbb22a3f227051ad194` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-hard-shadow/Badge.jsx` | 182 | `edefb769d859ce8de1822e37cf908693eba001f126f7d54da4558323fc9b8f76` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-hard-shadow/brutal.css` | 310 | `52d348ebb0772db1aa0478f48589cc92057d10dad8391f4563ba3b19c526d22b` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-mono-disguise/Hero.tsx` | 144 | `14ba46df1a1ad8f59e3b35cf40f095a9833d4fe8759484b978beba2ed0e0c924` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-mono-disguise/site.css` | 259 | `beab328b6781ad78353874e0f2f0d03dc89f8c126d44958f78c478207e49efa8` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-side-stripe/Alert.tsx` | 281 | `2782c30c8242c481335c301b494c0e3bce5703a618e79ecec8511337a2e97cef` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/craft-side-stripe/cards.css` | 476 | `1d17a7004e5222ca7dedb6e9e66cecaecba190ec58ccd045224544abbf481c62` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/framework-next-shadcn/page.tsx` | 409 | `f69ad6714f4b247d44dfb6650679c93e83ac1acd95a96c3d5d8433deb0f7b0e0` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/framework-svelte/Toast.svelte` | 211 | `4b25bbc5b40fa8c654f44026f58609dc5dc401037a90e34fa1a9f73367109d93` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/framework-vue-sfc/Plan.vue` | 300 | `d8e1b0ab777a4bd932daf8f0979a493b592d1a31b1fc97ea7a2c2f0b6e1977f5` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/glow-inline-style/card.html` | 358 | `79b387e0fbc53fd1f69d7c9c65353a9e866aca97079848648223c726bc84da66` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/native-elevation-translucent-empty/Screen.kt` | 202 | `d53d89681d9c917c56c36ff4f48781aa291ed000735233bac312b73a3275e810` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/native-elevation-translucent-empty/View.swift` | 161 | `f186a74640c726c667b7997f2d286d54ebdac02897007b4baed341a5192874f1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/native-token-files/Tokens.kt` | 983 | `25ec1c569a7c4cc69e2e8ace2186ada29d9f1a0acb4c06a0f9d7743ba3ba27cc` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/native-token-files/Type.swift` | 74 | `1f38d14850193c787937f2410d6187108f9b39aa4d867b9d7ce6e38529ae484f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/nav-faq-details/faq.html` | 182 | `a2f7a0f8055c0e48cd6bb7b3f06e66ccb47158253737f51f4c148d9501e84143` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/nav-menu-inside/menu-ok.html` | 188 | `1762775ad3db8ec735eb562557602abc0c046468ac7306dca88263994b2b8f62` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/nav-menu-outside-target/menu-outside.html` | 167 | `c587902a7667d598bf5a82455bb8cdb1aeb4c139e5607c095300256b2fad3ed6` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/project-decisions/page.css` | 139 | `f02236aeab599e0be762913680696528b79ec77a5b23bbf3f8feb4e47da68dae` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/project-decisions/page.html` | 156 | `b92c4784c3cf9b60f265a237cd9834ba7b9c73eacca019f99eb6ba11604d91cd` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-bare-delta/Stat.swift` | 127 | `126429fb06da90bcf6b7ca030cb1f95d853a38a5007531808d07630d31c3b316` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-bare-delta/kpis.html` | 418 | `8f17c0c2e509642b0e68beac948174664f1bdf39519df9374624b3f6c15786af` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-color-scheme-missing/app.css` | 158 | `a582f38d7521535ee92706be4d24c61fa953b71cb8c777ee313b9d52e50bb2fd` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-color-scheme-ok/app.css` | 184 | `d137de80497b1493b875df937107cf9cc5fc2b2396579ff5614eb1e527f4b474` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-count-pill/Nav.tsx` | 330 | `f89ba3300345b07b8b40233f8cc8099f0da6a0f2c435af2c5b8386a997103768` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-fixed-width/Card.tsx` | 138 | `ef282866553389929a72677a7a7f4e0dca22319fe4ee04bb38bc505a73815817` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-fixed-width/layout.css` | 457 | `e5f6763aa44f4c3ce30f575e268f8bc0e4afa39c323b318669678cd12b41dec1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-icon-circle/Empty.tsx` | 128 | `b0594ca91edf746990b58cef1dfff904b4a6b844bd58f56a85bb7e76ff43f8c9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-icon-circle/List.tsx` | 360 | `f38bba954f004d0d635c15bf087e437b2eb39f844409123b5598eacac10767a7` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-justify-tracking/Hero.tsx` | 193 | `796795cb82903324bc5a4018ee18db7f3dd3e7cc501380ab96fe5d167e84414d` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-justify-tracking/type.css` | 198 | `a4c1d09a8feeeda4dc5d6f3fab14b7705dcfae741fed2c86c5fea898325454ad` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-multiple-h1/ok.html` | 54 | `5783898724da31f8ea669a7c41cff3ffadf930634f6288047ff9aa00b7896491` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-multiple-h1/page.html` | 98 | `f6fbf749ddc2da61058ffb8a6f716da9678c0878f17dcf7001634507d439fa01` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-placeholder-content/Team.tsx` | 284 | `31ffd3a41ebaaf1809803e6dd27cbf35c1e63fcf9f1d3e27d94dc874b874bb7a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-reduced-motion-missing/spin.css` | 102 | `6c363f8019f17bd74ea92c6da191e19b9d72ab25bc1526c79747423e2f185936` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-reduced-motion-ok/Dot.tsx` | 80 | `2baf568ef3c8595b11c22cf68e927637a9f97ae04248d705c0c0d5ad897d7dfa` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-reduced-motion-ok/spin.css` | 175 | `7b95fcff7b21869c7dfcae3461455e97f9becbb6b972481cd765adccc490d5b9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-section-numbers/landing.html` | 175 | `2edf11c1e6cfb4f38b623de08089e483430198f6f1bdef2499183b68cb630406` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-section-numbers/ok.html` | 59 | `3309b1719e6399c05d83af339be82ff0ca975647349b3df388233c5d6be90334` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/r-straight-quotes/page.html` | 491 | `4eafed9707d50f9a34e997ca86fcd3445f1ef7bf575b5c889f08a4090ecbe424` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-article-after/layering-after.html` | 3994 | `86a4c1cc27a6ca0bbe4cfb20db2a61585e60bd9ac6ef194d6071eca9ef09936e` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-article-before/layering.html` | 4200 | `bfc1a7eb7c30a787a98da9b57ce8aca9cac2512c840ba8ade463bd1a27474e30` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-dash-after/analytics.after.html` | 7443 | `05e0b092dc9c3f06ad9ec7b41232065cf9cd00eee1a59a455d45d406104fb459` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-dash-before/analytics.html` | 3954 | `aeab5b06ac89b31320b1ac858d803001c762d0e346fc11d8b13cc39611a45d31` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-after/app.css` | 4401 | `8899e5c1ad60d1034f78da150793ee5a4bf155f47eb3e32a08b5a2c0493fc9ed` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-after/library.html` | 1891 | `09dfadb1a3b13a05c22ac3b1c66c30a20e2b8e0e49075875963313a28dde41f1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-after/recipe.css` | 3245 | `f64df6e4038e515f29a6afda58a7f07a802994623b3eaf4d9091c92bf510ee7f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-after/recipe.html` | 3546 | `cc5fa5a3108920a7a0c8f4e01682dcefe12eb6fe5d26365fbfeff1af98a1fc1f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-after/settings.html` | 2482 | `d0f7218bf18c5172e066c7a921b2806209cafea2ff84b1a5b31ec0e30c976039` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-after/tokens.css` | 2381 | `5fa28e4e2ac26fc6000c13f2ba42f8065ca0c83e958f43d1942faefd3bb540ab` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-before/app.css` | 3577 | `d2164e349e313e1a45535f644370bdab1b54774e4abc8fc914b78d75a7d0897f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-before/library.html` | 1486 | `2fb10174e3e5241cd199b95ef370f43afccd03095b873756ef2eb58827bf1097` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-before/recipe.html` | 1788 | `715b4551e27cb376eb9553bf0973b51a2817635c567f2c5bc55fe6d59e4e59d0` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-mise-before/settings.html` | 1404 | `068f78c5fde78852035408ec68906368d0d5fc082f372d6c1a8ba6b443bbaf39` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-order-after/after.html` | 3208 | `593173a94d3afeaae63f4708290af12c5e30fcac2349affe5e46aa57d29752cc` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-order-before/before.html` | 1968 | `6c63ed3cf9bfa2afc291f3fe554f3dcdffb2866d0ae6ac4535079a94f46f83f1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-paywall-before/PaywallView.swift` | 3415 | `102a32da9b2249388a87724afbb24e8265ba8980529ceaf96f6a8ef9ec298ecc` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-pulse-after/proposed/SettingsScreen.kt` | 3514 | `8a0d8fb878236bc8292c0d44a5039b5e2b9a4c0fe4933c7702ee4b5da1dd323a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-pulse-after/proposed/SettingsState.kt` | 659 | `4dd608999262350fc3239e76ef8e829a5b83e0fbb6c2d35de05b92f469d86dc0` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-pulse-after/proposed/theme/Tokens.kt` | 983 | `25ec1c569a7c4cc69e2e8ace2186ada29d9f1a0acb4c06a0f9d7743ba3ba27cc` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-pulse-before/app/src/main/java/com/pulse/ui/SettingsScreen.kt` | 2087 | `d0c079c9b02f21f35e0d063aa36522d23729e73c77aba27b4a3dabde8a5bef6a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-pulse-before/app/src/main/java/com/pulse/ui/SettingsState.kt` | 471 | `6591fc7164551c714dae97e1deaf8063b29c6e3b15078fda9a6f20b34e943bf9` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-pulse-before/app/src/main/java/com/pulse/ui/theme/Color.kt` | 271 | `431fbdcc705684b13335f49140fe6128ce1029d5892fac26d90c7e9045f687cd` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-relay-after/index.html` | 4726 | `29e8c64826c6c90b13c4e755a1dfed202b9f35b938726f259712f6c59c0610b7` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-relay-after/out.css` | 16780 | `a8655f631d2e45811604a45b5a7addda69daf6bd01b1a0933894a57c938a0b1f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-relay-before/index.html` | 5705 | `b66ee79eb9149c1a33958556aa7ccae2ff5e7dd6a78dbb53d7fccb0678532006` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-relay-before/out.css` | 16268 | `ab56946267560e163d4f7b6db9479ab7fd166774b9f8519c638a14687d43da05` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-stride-after/after.html` | 6039 | `643f97230d179043086266d237a6c94c957bcbce1e30fb1d438252292ef05c34` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-stride-before/before.html` | 4463 | `996b2839f116dd70b6a0859ef3a9c73fe8e9485b9574caf7af3d0971cab08fee` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-subscriptions-after/SubscriptionsView.swift` | 1833 | `d03a0a9857d7be671ed2491f099bb077d687a359a47714e15186ae592f49a5c1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-subscriptions-after/Theme.swift` | 756 | `dacd5796b4619e23dbd39efdfbe4c1bc4dc6aafb011e1777a796ae3217c1b477` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-subscriptions-after/mock.html` | 2872 | `db112f2b667dd654e018fb53a410a344d6a89611215710e0eee8f877054ebcc5` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-subscriptions-before/SubscriptionsView.swift` | 3762 | `2f0e098624ed03bc85db572d2a6281e43cec76d2ea56712927667ed55cc4d863` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-subscriptions-before/mock.html` | 3062 | `b254713d06ed26beb3b031a3dffed55fb5c1245d5832d4d0bf2e6ba5caf5b0b1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-after/mock-dark-approach.html` | 9939 | `bce5a95696c88c571656bec4cd99e68efa8ec78b0770052a2e1c8bca9ab54055` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-after/mock-dark-junction.html` | 10099 | `072aab7b076978ea786929eebd7d2b7bc9a4abf4f84df4e5dccc87f38329a0ed` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-after/mock-light-approach.html` | 9943 | `a2c2c4a5747d90b7e0c768627c506d27baf54304ecab8b9c9eba182aef45ef91` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-after/mock-light-junction.html` | 10103 | `b92ad8004b953c7d6ca3030649baddbfbf6dac21223fe9479318bc7818f87e20` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-after/ui/TrailScreen.kt` | 1235 | `93cf4aa58d83833aecda029fd128d47f13d8c33d8559174f3dcc8e3f60c716f6` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-after/ui/theme/Color.kt` | 602 | `8a6842da6ac079dfaf43ffec581bdc94687408f9c24af40b8d8194526c2a49d5` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-before/mock.html` | 9811 | `75db0c6a8667ba920e2009efcbe6dd1967a77f91353e633009eec537a9d3e3a4` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-before/ui/TrailScreen.kt` | 2280 | `d8d2c078e03e821e84695e6651ce2be51d1746f503638af2beb4cae30c64ca01` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/screen-trail-before/ui/theme/Color.kt` | 286 | `b64058f0921a686e4c7404810c4f441330f923ca4bfd8b6a94fb715a23c25197` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/stock-kit-compose-template/Color.kt` | 277 | `482ce4c41c2877a50d95848ccf07ce6ba8c01f154cbcb729303a7de0899b541b` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/stock-kit-shadcn-kept-grays/globals.css` | 127 | `292d1decf8fe00375e7ec60e94af192976950181c6218e682d9cd25c626e3e9a` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/stock-kit-shadcn-v3-zinc/globals.css` | 138 | `6b37d2d9d9cb5497c1e6c1ebc0544fdd48c1f6f551c319605ad81faf3ab21de0` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/stock-kit-shadcn-v4-customized/globals.css` | 1129 | `5fc0aaf2c105e0e2609485d0103e40ad8e915b80f93a99f555b4e28fa2d3e85f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/stock-kit-shadcn-v4-default/globals.css` | 1145 | `986f7d4692fed122ab731a802c8240e3bc41b7e9cb894c67e1435373fc8cf9b1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/title-case-nouns/index.html` | 190 | `2f09fc6005d0506cee09e9da979a9914f450be5f4328164344bd8107eb6c24ea` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-dangling-rename/app.css` | 4401 | `8899e5c1ad60d1034f78da150793ee5a4bf155f47eb3e32a08b5a2c0493fc9ed` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-dangling-rename/library.html` | 1891 | `09dfadb1a3b13a05c22ac3b1c66c30a20e2b8e0e49075875963313a28dde41f1` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-dangling-rename/recipe.css` | 3245 | `f64df6e4038e515f29a6afda58a7f07a802994623b3eaf4d9091c92bf510ee7f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-dangling-rename/recipe.html` | 3546 | `cc5fa5a3108920a7a0c8f4e01682dcefe12eb6fe5d26365fbfeff1af98a1fc1f` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-dangling-rename/settings.html` | 2482 | `d0f7218bf18c5172e066c7a921b2806209cafea2ff84b1a5b31ec0e30c976039` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-dangling-rename/tokens.css` | 2385 | `b84bc84c8c3955d61416aaa1378f8b6ceef0e43e990da855761786b51b29c797` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-dark-in-media/page.css` | 292 | `a5d447478d0ac514086ea27786b77688e7cee9f6b8abb38a1e5f65b3a64112ed` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-jsx-def-and-min/Bar.tsx` | 120 | `08c8246a3ef85a86aa8adcb2241b7f97920357bd06f2ba2b49967ac2a5800373` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-jsx-def-and-min/lib.min.css` | 30 | `abd618eb84a3e51fcc99772da6e75e9fb3b649a9ada6281108a2e2bc7e5485ad` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-jsx-def-and-min/tokens.css` | 18 | `eef0b823a3c7085585c7a1b94a3bf0b8895c8077a804d414523c41cf22b1ee00` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/cases/tokens-var-fallback/fallback.css` | 44 | `46bbaf095669a4022ba7b8bda4aa34830529eb06e9b1b9cf9d8e465606315e70` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/context/context.md` | 142 | `a4b11794e85082a289aeb58a4f689ca3f95174cb63959984ed07f6277648529e` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/expected.json` | 26319 | `8516a53ba755f1d364a624386e4b5934410c68ba6f0af64d01b3dc8319a90cae` |
| `skills/design-workflow-karios-skill/skills/unslop-design/tests/hook-files/margin.css` | 23 | `7f4562d9ce9fd019fa13144a2aeed53a444d1138e6a26a792146797e0d4e9610` |
| `skills/design-workflow-karios-skill/skills/unslop-design/web.md` | 7164 | `86932e9e91883d097f0b8f8e5a5b8b40709ae457d248557b13a46e5d8d253a97` |
| `skills/design-workflow-karios-skill/skills/ux-audit/LICENSE` | 1067 | `a0ee3e66f2131cfcd2b20a7f657dcf5dad4e410041d240c122f869da1555e3ad` |
| `skills/design-workflow-karios-skill/skills/ux-audit/SKILL.md` | 24571 | `71c3d208f3c49d53b4954037a0a24691945dc753fb12213d7d9d6285a0a3e34d` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/_contract-native.md` | 6526 | `3967b0ea6663475eb7b80405c983f49a29a2f9a9bbd94c559ffd5422c5e15922` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/_contract.md` | 11958 | `98f9bcd805c66cec8f0d9c6e82993966d5caf769b317abce8b73aba670c57b13` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/access-perf.md` | 4589 | `8240f1eb9f8289d286033a917b562aa1769be805e7ff28cece8e7c260730a31b` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/experience-director.md` | 13460 | `dfe50bbb43063d5d892705bb92c0670437f2e2bce1f4af102d6a0294bc401206` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/first-timer.md` | 2490 | `c174e80dcc69ef421f79c78c76a7d97409275d3b905273132c543eeceb4ddd8d` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/flow-breaker.md` | 2050 | `cdfd83d204c0761ea84f490f7b07847ff8eccb326e5735974da219a3d690f8f2` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/interaction-detail.md` | 6352 | `e094fb5e8ec6b71509dd2c25a7a92beb7dc0e7fbfe13cb61f45dccd3b68f10ce` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/mockup-maker.md` | 14531 | `adf34eeadb855c78872ce40ce8d416941309e2c087a22d571c3795f8ee6952e6` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/power-user.md` | 1836 | `29387d68fa75623adae433151a0c68db821ca0f9c086d91853cd6e7b04ae359a` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/verifier.md` | 3204 | `1da05b6bd91a13dedcded686827c5708fc090f9a4e8c2c751f29fefe2aba84c8` |
| `skills/design-workflow-karios-skill/skills/ux-audit/agents/visual-craft.md` | 2736 | `1fd3a2e5a028990fc91c99273ce23eb46586cbea4b8220030883b8f5c368517a` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/accessibility-performance.md` | 4578 | `5bf6d16bef6d10b95c9941d4819d9833dfa0486ded16ccae18d2e32fdccde561` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/app-mechanics.md` | 34399 | `893cc61e08994b32de074ff66bdd152b1a1b0ef4bca1bb7e59dc9f257e4d8ce8` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/app-types.md` | 10209 | `3f0ea65a73bb38ceb72f55b6067994c883c02d98307597f753342c473d18e931` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/benchmark-apps.md` | 24445 | `80cf93a58fb4d5caf08dacbcca3fb5a3840515eda9da9b9e566c7e17ef0a15cc` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/black-ux.md` | 9074 | `1681d8e99613a70ae4042d4a6165e7fb5bed2e7371670dd6a8df1723a6bbf3e0` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/classifieds.md` | 15489 | `0491ef29c8b25373360edbe1e723d29acd46a8812c3ac267e3b62b145af50a59` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/content-and-forms.md` | 6369 | `75a615bc49b43cedaed6f1491aea14c10ad805a1f9b11e1a040f3b682df01dd9` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/design-mode.md` | 5509 | `c75c7ff623ba53ac7e58a8c6bb62b743b13e6b03ed87d012130ad22bbd298f60` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/emotional.md` | 13924 | `2f0c8146ed70524545e1a6e47439b72f49f6152239245c54e107f67fab1e2044` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/engagement-retention.md` | 12562 | `dfd628803ecedb8db75fca0c462dcda0792fc95da692818b3201c28dd1d517de` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/landing-pages.md` | 6101 | `0503e8cf5f12939f683b7d4ec31d465b4a574b53366036f5295487cac4f92227` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/marketplace.md` | 14543 | `36e4130a5bce08ea1bb65180dda64351e19d3bf104ca0e206d994b3037dfdbad` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/micro-interactions.md` | 15216 | `1a805b9ba9c3992b7fdaecbb853b46dd7be7536a4930e5f10b3c91c090f7e97c` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/mockup-craft.md` | 11981 | `449c97eb605f06ebae8da4cc18b5689a566c2116f8e33b1391e5c1e2ca101010` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/motion.md` | 14360 | `a81e4c109027254a6ce6f2a4f365db1ae1daa3708735f3493cd4701db9dc9f46` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/reward.md` | 20933 | `b7734c35e1749c4683cf9ed1276490c81bbbcfc839e724916069674afcd751a6` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/usability.md` | 11583 | `44bacc64e5f98e45b41bfaf945d87489e52695b68bbe5b37fd4f9106e08f97d4` |
| `skills/design-workflow-karios-skill/skills/ux-audit/references/visual-design.md` | 12539 | `8eda261e68bc688d9950d91a25b6aac07da5af3b27f15c48403efef951a15241` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/dopamine/apps-in-practice.md` | 38291 | `ee69164a8cf5d726184df7974975b5bee62ec19427223019032a35566f460aab` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/dopamine/casino-psychology.md` | 38853 | `a91ed73f776457b6a6f8db6e0cdc1ef6c2c3a750661ecca54348705d2a954ece` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/dopamine/ethics-regulation.md` | 44590 | `118d35e70e41c4f5527e916a68216a8fe1337a615dd89255dec0ff2bca7860d7` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/dopamine/neuroscience.md` | 41843 | `3920fcc84c37d5f742146c5c38fa1afbe4e18be60ac935c855d4e48053c72bb8` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/dopamine/sensory-feedback.md` | 37537 | `9d93eb7208dc65461cc03a3eb25200fa8dd5872fd74c7cf72e28525229da44a0` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/classifieds-buyers.md` | 62325 | `7c769cd50711873003fd9f848831919588fe39e6f7ec95a5311705c81fadc10f` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/classifieds-sellers.md` | 54640 | `7e7d0caa6c70ea4084e1ebf6bd9cad99ba9271a014ec4ad327d68843330ad02a` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/classifieds-trust.md` | 57497 | `2151823cbdd4324d6287bdcd6e176105d96bf7a53d40e8a4f2677c4275c7d0ac` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/fintech.md` | 38615 | `a8d8ea8e84a802b99919a2295567e8ba7ff13b3e678b3eabf00a22aba01ec8ad` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/food-ordering.md` | 54351 | `beed1f1dcae2d5a659c92b45f6fad5f74e25cd093df194e33627f74bacfd0e91` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/games-reward.md` | 41748 | `686d0de713a6182015f2550cf38d1388f631d054c60c07f44b1e37160230b2e6` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/habit-wellness.md` | 48171 | `51e8e920ebad78bd4e591e316b6dbbad8be004920ea1c38a89a7a5dd5225b9eb` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/platform-craft.md` | 39466 | `e79642c0d9b427840507bd59cc57bf87e2addad4660a5f3d8bc7bf8089ae8358` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/service-marketplace-clients.md` | 59134 | `94c7968fbc7c157559c5ae87cf7e7b01774de3b11e5eff3e272b07f9f7ade46c` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/service-marketplace-providers.md` | 56252 | `d9b7b5d215b1ee1f75377f0301f085bd1603bdf63737580acf60cfe9c44af840` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/service-marketplace-trust.md` | 52472 | `72a4362cf6b2b84f17d0e7dc468d607f7cc1450aaa3e0ce24196fb434a97c35d` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/teardowns/social-feed.md` | 34856 | `6f2a3deff7ca04cf9bc53ee0df5cf6c5c00b196e69534661d13aedf6e4e426ed` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/tim-gabe-ux-research.md` | 8140 | `e61f395b1a293432ed12450b451cf81b77e55210f7521abdf31c5950e014538d` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/top-ux-books.md` | 24875 | `e3191502b0498c27c110248538cd399f43d192c8970aa87ea93615c10b7197e0` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/top-ux-papers.md` | 18424 | `6893f5a3ec8e89014c264d1c447b30e080c2dfc2434ad8602ab844d9fc8479f6` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/uxpeak-research.md` | 25360 | `4b7e092252c7394477e2fca120c1cc37c6bb7bf8bd5489de97230767664f826e` |
| `skills/design-workflow-karios-skill/skills/ux-audit/research/uxpeak-videos.txt` | 1822 | `55d36efec8ee00afbbc0d5b88345e66c3be4bb0a44ba379f008be08cc7279577` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/capture-motion.mjs` | 14322 | `e342a30e114efd8701e6efb6a134aaaf74d5560550e9f034b212ad2e26e87669` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/capture-video-motion.mjs` | 9668 | `8ed94205687408e0da6f979e9089520658955432e88c1cf8483d2e27bcc4c961` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/extract-design.js` | 17422 | `b7d5b16586867b581ce3f04471956209a2c7df97772d1f44cb4eba87b1097641` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/lib/motion-analysis.mjs` | 12490 | `e5913bf58e8421d3dd82ee1c9fc3438d57d1aa70db9ec6a8a6ac4f1518a67bd6` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/lib/motion-fit.mjs` | 7093 | `ebc80d15caeab86fec2cb65136a25599e3aab97d3f8fc7bbd58c95b814daad69` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/native-android.mjs` | 31944 | `04ed0e3712c3518fd583afe7681cb57dcb57af2ed60d0ecf526ef3b34e1b534c` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/native-ios.mjs` | 13577 | `6ba4daa41045dff6275ecaf0f63ac814764be0c58013c4323d028579244f2301` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/owner-session.mjs` | 4140 | `fd056ab5550d09a51c6150b16fced9ecaa4f36d4f69759c90426cf85a714b339` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/render-mockup.mjs` | 11610 | `263ab32a7e555e59cb3c41486f4f6d906f09c600a75c637666899922c73f3a18` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/sample-motion.mjs` | 12864 | `e23a5010ac53f5d1010602b4a48c55a633bbdc4e16c17a8294775863843883de` |
| `skills/design-workflow-karios-skill/skills/ux-audit/scripts/selftest.html` | 4854 | `78270a87383002f25e3f531fb1841cfe831c77baee28cd5e956f61b82d4c56ed` |
| `skills/design-workflow-karios-skill/slide-up/README.md` | 5687 | `c541fc23b991169df95e6fb952dbb95ac0a12fe864b8e91602537d0b844146c7` |
| `skills/design-workflow-karios-skill/slide-up/phone-cards.css` | 2122 | `4bcefda2464ccdc4127a8c3d02007eaa75191d9261081bc0363fd31c8d093a8c` |
| `skills/design-workflow-karios-skill/slide-up/phone-cards.html` | 631 | `a21f1c1f887bf4ce626d38e9c05ffcda2f058a0f574b582c72a5c0d7bf324201` |
| `skills/design-workflow-karios-skill/slide-up/phone-cards.mjs` | 1074 | `f7fda9bca29b3ac501c3eae41d674c3bde54aa81e331766746241ca73fd3a27c` |
| `skills/design-workflow-karios-skill/slide-up/phone-cards.test.mjs` | 2720 | `e74c4f45e664fbfcdfc7d0d214e6de1983e14b05bccf3f49f890250c678f993e` |
