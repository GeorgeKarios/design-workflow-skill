# How the work really goes

The [skill](../skills/design-workflow-karios-skill/SKILL.md) is the short version. This page describes what the steps looked like on George's portfolio site and on RouteTrip, a route planner, both designed with coding agents in November and December 2026. The pictures are in [the examples](../examples/README.md).

## Who does what

George brings the taste, the real material and the decisions. He sends screenshots and screen recordings from his phone, often with the problem circled. The agent looks, mocks up, builds, tests and grades.

On RouteTrip one coordinating agent kept a thread of work for each part of the app (login, Sports, GPX editor and so on), so each design had its own conversation, branch and pictures. Decisions went into a short memory file that later threads read, which is how Sports came to reuse the map drawn for the login. A single agent in a single chat works too.

## One round

1. **Look.** The agent opens the real page at phone and desktop size. If there is a recording, it reads it frame by frame. For RouteTrip's landing page it went through frames from George's recordings of six products and wrote down what each one does and what was worth taking.
2. **Say what's wrong.** One sentence. For Sports: one long page of nine cards made "how am I today?" compete with a year of history.
3. **Mock up.** Two or three ideas in the real screen with real or clearly labelled sample content. Each comes with what it gains and what it costs.
4. **Pick.** George answers with a letter, or taps a card. The options that lose are kept, with the reason.
5. **Write it down.** A short design note, committed with the code: why, the ideas compared, the choice, how it behaves, what is out of scope, and how we would know it failed. For Sports that last part read: a feature is gone, a number differs from before, or text is hard to read over the map.
6. **Plan and build.** Bigger work gets a step-by-step plan. Tests come first where there is behaviour to test.
7. **Check and grade.** Real browser, several sizes, both languages, light and dark, keyboard, reduced motion. Then the grading skills go over the finished page and the agent fixes what they find.
8. **Show.** Pictures and a preview link. The next round starts with George's comments.

## What gets left behind

| Thing | Why keep it |
| --- | --- |
| Design note | The next agent sees why it looks like this |
| Rejected mockups | A losing idea often lends a part. The phone login came from one |
| Before and after pictures | They settle "was it always like that?" |
| Pattern file | A style George loved is reused with its real values, like [the slide-up](../skills/design-workflow-karios-skill/slide-up/README.md) |

## What we learned

**The recommendation is often not the pick.** For the GPX panel the agent recommended the shortest layout. George chose the one where every tool stayed where he knew it. Show the options even when one looks obvious.

**Ask with pictures.** George asked for choices as cards he can tap, not as a list in text. The letters in the picture must match the letters in the question. In one logo round they didn't, and it caused a mix-up.

**Small improvements get read as no improvement.** If someone says a section is boring, moving the spacing won't help. Bring something visibly bolder and put it beside the current version.

**Real material changes the design.** The ideas for "Who I am" were mocked up with George's own photos, and the deck won partly because he is there in the first second. Grey boxes wouldn't have shown that.

**A grade is only useful with its reasons.** Before the workflow became a skill, each page of the portfolio was audited before its redesign. The Sport page got 5 out of 10, with nothing broken. The reasons were what helped: four identical cards, and empty photo boxes taking 15.5% of the page.

**Test where people are.** One effect looked right in Chrome and did nothing on George's iPhone. Cloud agents can't test on a real phone, so the report has to say it wasn't tested, every time.

**Movement needs a stopping rule.** Everything plays once, follows the finger where there is one, and stays still with reduced motion.

**"Do what you think is best" is a real answer.** For the landing page George left the choice open. The agent picked, wrote down why, kept pictures of the two that lost, and still waited for a yes before publishing.
