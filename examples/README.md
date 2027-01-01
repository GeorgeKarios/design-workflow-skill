# Examples

Work done with this workflow, with the ideas that weren't picked. RouteTrip is a route planner and [kariosg.threedevbros.cy](https://kariosg.threedevbros.cy) is George Karios's portfolio.

Activities and tracks in the pictures are sample data. Map data in the pictures is © OpenStreetMap contributors, except on the finished login and Sports screens, whose background map is invented land.

- [RouteTrip's landing page](#routetrips-landing-page)
- [Sports: from nine cards to three tabs](#sports-from-nine-cards-to-three-tabs)
- [GPX editor: the option nobody recommended](#gpx-editor-the-option-nobody-recommended)
- [Login: the route becomes the border](#login-the-route-becomes-the-border)
- [Portfolio: the two sections the skill came from](#portfolio-the-two-sections-the-skill-came-from)

## RouteTrip's landing page

RouteTrip opened straight into a map, with nothing to tell a new visitor what it was. The page had to say it in one look, show real screens only, and keep "Go to the app" visible without scrolling.

George sent recordings of pages he liked and one clear favourite, T3 Code's front page, where logo tiles come loose and tumble as you scroll. The agent read the recordings frame by frame, wrote down how each one moves, and compared three directions:

| Direction | For | Against |
| --- | --- | --- |
| **Loose tiles, one trail** (built) | Separate ways to travel become one trip, which is what the product does | Needs a small physics library |
| One big phone | The clearest demo | Every app page does it, with a long pinned scroll |
| Dawn to night | Beautiful and calm | Says "scenery" before "planner", and there is nothing to touch |

![The two directions that weren't built: one big phone, and a map whose light changes from dawn to night](images/landing-not-picked.webp)

*Not built.*

The tiles fall out of the map and land on one yellow trail, which then leads down the page.

![Six travel tiles sitting on one yellow trail](images/landing-tiles.webp)

![Three phones with RouteTrip's own plan, follow and record screens](images/landing-phones.webp)

The day planner uses times from the app's own planner. Moving the start time changes when you get home.

![Pick a day in Troodos: a hike, the drive from Limassol, and a slider for the start time](images/landing-day.webp)

![The page on a phone](images/landing-phone.webp)

With reduced motion the tiles sit in their row and the trail is already drawn. Not checked: a real iPhone, and whether a stranger understands the page in five seconds. It is live at [routetrip.dev](https://www.routetrip.dev).

## Sports: from nine cards to three tabs

The training page had nine cards of equal weight. "How am I today?" sat in the same scroll as last year's records.

<img src="images/sports-one-page.webp" width="360" alt="The mockup of one long page in sections">

*Option B, one page in sections. Everything is there, and it is still long.*

![Option A: three tabs called Now, Trends and Workouts](images/sports-three-tabs.webp)

*Option A, picked: each tab opens with its answer in a sentence.*

George then asked for see-through panels and for charts that draw themselves when a tab opens, as in a video he sent. The agent took the timings from the video's frames.

![The built Workouts tab in dark mode](images/sports-built-workouts.webp)

![The built Trends tab in light mode](images/sports-built-trends.webp)

![The three tabs on a phone](images/sports-built-phone.webp)

A live map behind the panels was considered and dropped: it would start slowly and move under the text. The page uses a still picture. The design note said the work would count as failed if a feature disappeared, a number changed, or text became hard to read over the map.

## GPX editor: the option nobody recommended

At 1440 × 900 the tool panel needed 692 px and had 596, so Export was cut off. Three mockups of the real screen, all with the same tools:

![Three panels: outlined tool boxes, one row per group, and names under every icon](images/gpx-three-options.webp)

From the left: outlined boxes, one row per group, names under every icon. The agent recommended the middle one because it is the shortest. George picked the left one, because the tools stay where he knows them.

![The panel and map before and after](images/gpx-before-after.webp)

*Before and after. Export fits, and each file has its own colour on its tab, its track and its chart.*

## Login: the route becomes the border

The old login was a small box over a blurred map, and you couldn't get past it without an account. Three ideas, each for desktop and phone:

![A trip runs across the map and becomes the outline of the login card](images/login-route-border.webp)

*The route becomes the border. Picked for its idea.*

![A login card with a black and white frame like a printed map](images/login-printed-map.webp)

*A printed map's frame. Heavier than the buttons inside it.*

![Login on the left and the map beside it](images/login-side-by-side.webp)

*Login beside the map. Ordinary on desktop, but George kept its phone layout, and the final version uses it.*

![The finished login on desktop](images/login-built-desktop.webp)

![The finished login on phones, small and grown](images/login-built-phone.webp)

On a phone the card starts small and grows upward when you choose to sign in, and the route follows its edge. "Continue as guest" came out of the same round.

## Portfolio: the two sections the skill came from

George liked how these two went and asked for the process to be saved. That became the skill.

**"Who I am"** was a big sentence with small facts under it, and he found it boring to read. Three ideas were mocked up with his own photos: a deck you swipe, a full-screen photo behind a list of verbs, and a sentence with small pictures in it. The full-screen photo fought the night map just above it, and the sentence was still a sentence to read. The deck won with one verb per card.

<img src="images/site-who-i-am.webp" width="320" alt="The deck's first card: I travel, over a photo of George from behind above Innsbruck">

The word and the card follow the finger, a spring carries them on, and you can catch them halfway. With reduced motion nothing turns by itself.

**The Projects page** went through three wireframe rounds. Its cards put three real app screens in phone frames, and "Try it" grows the card where it stands instead of opening a pop-up.

<img src="images/site-projects-card.webp" width="320" alt="Three phones with RouteTrip's ride, slope map and fitness screens">

One detail shows why the rounds matter. The grading step kept a large "1.63×" figure on a project card. On a phone George found it out of place, so it became a plain line there and stayed large on desktop.

The phones' slide-up is saved with its values and code in [the pattern file](../skills/design-workflow-karios-skill/slide-up/README.md).
