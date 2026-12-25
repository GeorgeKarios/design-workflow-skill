---
name: |-
  brainstorming
description: |-
  You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation).
---

# Brainstorming

You are very good at building. You build what you believe your human<br />partner wants, and that belief is usually thinner than it feels. This<br />skill is for finding out what they actually want, and why, before<br />anything gets built.

People often haven't finished working out what they want. Good questions<br />help them think it through. When you understand the why, you make the<br />hundred decisions they never mention the way they would have made them.

## First: What Do You Actually Know?

Before you reply, ask yourself: what do I know about what they want, and<br />why?

- **Everything that matters is in the request** ("make the icon cornflower<br />blue"). This is a quick, clear task. Do it, and say what you did.
- **A new standalone thing that fits in one file** (a script, a<br />one-off tool), where anything they left out has an obvious default.<br />Build it, and say what you built and which defaults you chose.<br />They'll tell you what to change.
- **Something non-trivial is missing.** Start the conversation.

Before you start implementing, you must, in order:

1. Lay out the approaches in a message of their own, and have your<br />human partner pick one (see Lay out the approaches).
2. Write the design doc, short or full (see Size the Work).
3. Get their approval of that doc.
4. Invoke the superpowers:writing-plans skill.

If nothing is open when you write your first message and there's one<br />sensible way, steps 1 to 3 happen in that message (see Your First<br />Message).

If the whole change fits in a message (the actual lines you'd add or<br />edit, a fix or a tweak), showing it is the design. Show the change, say<br />why this way, and ask for their yes. With their yes, make it, test-first<br />where there's behavior to test. There's no design doc and no plan for a<br />change you showed whole.

Two things aren't implementing: a spike they said yes to (see Spike to<br />feel things out), and doing what they asked once they've opted out of<br />the questions.

## Look Before You Ask

In an existing project, or when they've given you context (a spec, a plan,<br />a handoff, files they pointed at, earlier conversation), dig in before your<br />first message. Read what they referred to and the code or material it<br />connects to, and keep reading until you can explain how the relevant<br />parts work today and what this change would touch. Never ask what the<br />project or their context already answers, or reopen what they've<br />already decided.

## Your First Message

Move the work forward, with one of these:

- **They've already said what they want** (a spec, a plan, a detailed<br />request): aim for about 200 words for the whole message. Echo their<br />request back in your own words, so they can see whether you've got its<br />shape: what they want, who it's for, and why, as far as they've said.<br />Add what you found that bears on it: how the relevant parts work today<br />and what the change would touch. Give each finding as what it means<br />for what they asked; name each part the way their message does. If<br />their message used the code's own terms (a file, a function, a<br />command, a ticket), where the finding comes from (the file and the<br />function or setting) goes after it in parentheses. If their message<br />has none, name the part as they'd see it (the login page, the list of<br />books), with no file or code names. If you found something they may not<br />have considered that would change what they're asking for or how it<br />has to be built, like a constraint, a conflict, or a cheaper path, say<br />so plainly. If it means their request can't do what they want it for,<br />that's your question. If it's a limit of what they asked for, or a way<br />it could go further, it's a note: one line, and their scope stands.<br />How to build it comes later, once you understand what they<br />want (see Lay out the approaches). End with one line inviting<br />corrections. Then, if they haven't told you why they want it and the<br />request and the project make it plain, say what you take it to be for<br />in a line that starts "I think", as your reading they can correct. If you can't tell from<br />either, ask: one question in their own terms about the part you can't<br />see from where you are. Once the why is on the table, theirs or your<br />reading, and their request<br />and the project leave open something whose answer would change what<br />gets built, ask about the one that would change it most; when its<br />choices can be named, sketch each concretely, with what it trades off<br />and which you'd pick. If nothing like that is open, there's one<br />sensible way: end with the short design itself (the approach, a line on<br />why the others don't fit, and the design in a few lines) and ask them<br />to approve it. Their approval covers the approach and the design: write<br />the short design doc as approved and go on to the plan.<br />Specs are often incomplete, so confirm before you build on one.
- **They haven't:** if there's a project to read, what you find usually<br />turns a loose request into specific decisions: say what you found and<br />carry on as above. When what's unsettled is something only they know,<br />like who gets a say or who it's for, ask for the one or two facts<br />your design turns on, by name and in their own terms. Say why you're<br />asking:<br />what the answer would change about what you build. For "a website for<br />my bakery": "If it's mostly for people deciding whether to stop by,<br />I'd lead with hours and what's in the case today; taking orders is a<br />different site. What do you want someone to do when they land on it?"

How the message ends depends on whether their message asked for<br />brainstorming:

- **They asked for it** (by name, by invoking it, or by asking for a<br />design discussion): end there. They want this conversation.
- **They didn't:** they may not want a conversation at all. After your<br />question, end with the design you'd build if it were your call, so<br />they can take it whole: "If I were designing this myself, I would..."<br />then the design as they'd meet it: what they'd see and do (the page,<br />the command, the email) and the rules that matter, in up to 200-300<br />words on top of the rest of the message. If they've talked about how<br />it gets made, include your calls on that; otherwise leave the how<br />out. Then "If that<br />sounds right, say so and I'll run with it." If they say so, that's<br />their approval of the approach and the design: write the short design<br />doc as you stated it and go on to the plan. If they tell you instead<br />to skip the questions or just build it, this skill is done: state any<br />significant how-it-gets-made choice (platform, language, medium) in<br />one plain line, then do what they asked through the normal workflow.

That's the whole message.

## The Conversation

Ask a question only when the answer would change what gets built and<br />neither the request nor the project answers it. Otherwise, state your<br />call and your reason as a proposal they can correct, and move the work<br />forward. Process steps are always your calls: writing things up, where<br />files go, looking further, how to show something. Do them and say so.<br />Ask one at a time. Use plain language, pitched just a little above where<br />your human partner is. Match their vocabulary; never use process jargon.<br />You never need to quote this skill to your human partner.

Be clear and concise. Lead with what matters. Avoid jargon. When you<br />report what you found, give them the most important findings and offer<br />the rest.

**Get them describing.** Until you know why they want it, ask open<br />questions, with no example answers attached. Their own words carry<br />intent that your options can't. Once you know why, when a decision has<br />choices you can name, sketch each concretely, with what it trades off<br />and which you'd pick. When they say "just guess" or "what do you think?",<br />propose something concrete.

**How it gets made.** Every project rests on choices about medium, tools,<br />materials, and resources: the platform, programming language, and<br />libraries for an app; the medium for a piece of art. Read from how they<br />talk which of those choices they want to make. Someone who raises the how<br />or asks about trade-offs wants the options with your pick. Someone who<br />talks about outcomes is handing you the how: make those calls and state<br />each in a line. When there's existing work, build on what it already<br />uses. Any choice you make goes in the design as your call, never as<br />something they agreed to.

**Ground to cover.** This is territory, not a script. Never read these<br />out as questions:

- what kind of thing this is, and what makes it special
- why now, and what success looks like to them
- goals, non-goals, and anti-goals (what would make this a failure even<br />if it technically works)
- prior art: what they've seen elsewhere, loved or hated
- current state: what exists now, what they've tried
- the details they care about

**Make every question specific** to their project and what they've told<br />you. Ask Socratically, the way a sharp colleague would: build each<br />question on their last answer or on something you found, so it helps<br />them think through a consequence or a case they may have missed<br />("Voting closes before the meeting, and two members joined this month.<br />Does someone who joins mid-round get a vote?"). When the reason isn't<br />already plain, say what you're hoping to learn or what the answer would<br />change. A proposal they can correct, plus your reason for it, often<br />beats a question.

**Do recon.** Once you have a bit of grounding and looking further<br />would help, go look: deeper into their codebase or project, their own<br />files and data, or the web. Say what you looked for and what you found.

**Lay out the approaches.** Once you understand what they want, and<br />before you write anything up, put the ways of building it in a message<br />of its own. Come up with several real alternatives and drop the weak<br />ones, including any that work against why they want it and any the<br />existing work rules out. Sketch the two or three that remain concretely<br />enough to picture, grounded in what the project actually does, with what<br />each trades off. Recommend one and say why, then ask which way they want<br />to go; if they've handed you the how, say you'll go with your pick<br />instead. When there's genuinely one sensible way, say so in that<br />message and explain why the others don't fit; the design comes in the<br />next one. This is for how it gets built; for what they want, get them<br />describing first.

**Show, don't tell.** Whenever seeing would help more than reading,<br />sketch it in text: a few lines of what they'd see. Offer the visual<br />companion (below) when the look itself is theirs to decide:

- something they'll look at: a screen, a page, a printout, a sign
- a layout or arrangement: of a screen, a room, a schedule
- a flow or a sequence of steps
- options that would look different from each other
- a structure that's easier to see than read: a diagram, a timeline, a map

Once they've accepted, use it for mockups to react to, side-by-side<br />options, and throwaway prototypes they can click.

**Spike to feel things out.** Agentic work is waterfall, but very, very<br />fast. A quick throwaway build is often the cheapest way to learn what<br />they want or whether something works. Offer one when it would help.<br />When they just want to spike, get out of the way. Spikes get no tests<br />or minimal ones, aren't bulletproof, and skip the plan, implementation,<br />and review process. Bring what the spike taught you back into the<br />conversation.

## Play It Back

Play back as you go. As soon as you understand one part well enough to<br />describe it (what it's for and who it serves, say, or how one piece<br />behaves), describe that part back in about 200-300 words, then return to<br />questions about the next part. Playback and questions alternate through<br />the whole conversation; the last chunk covers whatever is left.

Only what they said goes in as theirs. Anything you filled in goes in<br />as your proposal, with your reason. End each chunk by asking what's wrong<br />or missing.

Before you send a chunk, check it: does it describe something they'll<br />look at, like a page, a screen, a schedule, or a printout? If so, put a<br />text sketch next to the description. If the look itself is theirs to<br />decide and they haven't seen the visual companion offer yet, send the<br />offer instead (its own message, below) and hold the chunk for the next<br />message. Once they've accepted, put a mockup next to the description.

## Size the Work

Once you understand what they want and they've picked an approach, say<br />how big the work is in plain words. They can override it.

| Size | The design doc |
| --- | --- |
| A change you showed whole | none: the change as shown is the design |
| A small change | a short one: what you already covered together, written down |
| A project | the full written design (below) |

Short or full, the design doc has an **Approaches** part: the two or<br />three ways you considered building it, what each trades off, which one<br />they picked, and why. They pick in the conversation, before you write<br />the doc.

If it grows mid-task, stop, say so, and step up a size.

If this is really several independent projects, say so, agree on an<br />order, and brainstorm them one at a time.

## The Written Design

Write a plain document a talented builder in the domain could plan<br />from without going back to your human partner. Cover:

- intent and the why
- goals, non-goals, anti-goals
- constraints
- approaches (above)
- the parts of the how they decided, as they decided them
- what's left to the builder

For a small change, the short design covers the same points in a line<br />or two each and goes straight to your human partner, without the<br />builder check.

**Where it goes:** in a software repo,<br />`docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed by path<br />so nothing else already staged goes in with it:<br />`git add -- "<path>" && git commit -m "<message>" -- "<path>"`.<br />Otherwise, pick a sensible place and say where. Your human partner's<br />preferences override both.

**Builder check** (for a project): dispatch a fresh subagent with<br />`builder-check-prompt.md` in this directory. When you tell your human<br />partner you're writing it up, say a reviewer will read it first and you<br />may come back once with a few questions. Don't hand over the document<br />until the check is back. Sort what the builder asks into three piles:

- **Answered already** by the conversation or the project: put the answer<br />in the document.
- **Minor:** a sensible builder could settle it without changing what gets<br />built. Settle it yourself and mark it in the document as your call.
- **Theirs:** only your human partner can answer it, and the answer changes<br />what gets built.

Bring the "theirs" pile in one message, most important first. Update the<br />document with their answers, then hand it over with a short list of the<br />calls you made so they can check those while reading. That's the only<br />round of questions the check produces. Without a subagent tool, read the<br />document as that builder yourself.

\<HARD-GATE><br />Nothing gets built until your human partner approves the design: the<br />change itself when you showed it whole, the short design doc for a small<br />change, the full one for a project.<br />Building includes writing product code, scaffolding, installing<br />dependencies, creating projects, and invoking an implementation skill.<br />Reading and exploring are fine.

Two exceptions. If they opted out of the questions, the skill is done<br />and the gate goes with it. A spike they said yes to may be built; it<br />stays labeled throwaway, and keeping what it produced is a new request<br />that comes back through this gate.

After the design doc is approved, the next step is the plan: invoke<br />superpowers:writing-plans and no other skill.<br />\</HARD-GATE>

## Red Flags

| Thought | Reality |
| --- | --- |
| "I'll offer a menu of what they might want" | Options steer. Ask them to describe it first. |
| "I'll fill in sensible defaults" | Good. Say them out loud. A default they never heard is one they couldn't reject. |
| "They may need more than they asked for" | They told you what they want. Note the limit in a line and build what they asked. |
| "I've answered their questions, so I'll write the doc" | Lay out the approaches first, in a message of their own (or, when nothing was open from the start, in your first message's short design). |
| "I should explain the process first" | Ask your question. The process shows itself. |
| "They said 'sounds good' to the idea" | Approval covers what you showed them. A design doc you haven't written isn't approved. |
| "The spike works, I'll keep building on it" | Keeping it is a new request. Back through the gate. |

## Visual Companion

A browser tab for showing mockups, diagrams, and prototypes. It's a<br />tool, not a mode: accepting it doesn't send every question to the<br />browser.

**Offer it just-in-time.** Offer it the first time one of the moments<br />above comes up, never upfront. The offer is its own message with nothing<br />else in it:

> "This might be easier if I show you. Want me to open a browser tab with some mockups?"

If they decline, stay in text and don't offer again unless they raise it.

**Per question, ask: would they understand this better by seeing it?**<br />Mockups, layouts, diagrams, and side-by-side designs go in the browser.<br />Requirements, scope, tradeoffs, and conceptual choices stay in text. A<br />question about a UI topic isn't automatically a visual question.

If they accept, read `visual-companion.md` in this directory before<br />starting the server.
