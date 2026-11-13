# Publishing Log

A running record of what gets written, posted or changed on manaboodle.com.
Newest entry first. Add an entry whenever a post goes live or a section changes.

Format for each entry: date, what happened, where it lives, and the commit.
Engineering debugging notes stay in the `SESSION_NOTES_*.md` files instead.

---

## November 12, 2026 — ToddlerLM concept article; Apps hidden; About reworded

- **Why:** Manabu is taking ToddlerLM to Harvard, to Professor Amin and to
  Hisako Nomoto in Ying Xu's lab. The article is the page to send them. Apps
  is not ready, so it comes off the site until Forks and Prosody are.
- **ToddlerLM:** new concept article "ToddlerLM: No Child Should Be the Test
  Subject" at /concepts/toddlerlm. It has its own look, matching the one-page
  pitch made for the meeting (Bricolage Grotesque and Atkinson Hyperlegible,
  cream and Mana pink), with the site's usual tags and Back to Home button at
  the bottom. The body turns cream on this page only, so no white band shows
  above the footer. Images: public/images/toddlerlm-twins.webp and
  toddlerlm-noodles.jpg. It is the featured article on the home page, listed
  first in Concepts, and in site search. This replaces the October 31 plan to
  put the write-up in Projects. Concepts kept its name rather than becoming
  Research, since the other concept pieces are essays.
- **Older essay:** "AI Nurturing and Surrogate Caregivers" (July 2025) opens
  with an update note: Manabu's thinking has evolved after working with
  experts in the field, he now believes no child should be used to develop or
  test AI made for children, and ToddlerLM is where that went next (linked).
- **Apps hidden:** the Apps link is gone from the header and footer, Forks
  and Prosody are off the home page and out of search, and /apps, /apps/*,
  /tools and /tools/* redirect to the home page. The code under src/app/apps
  is kept; removing the two /apps redirects in next.config.js and restoring
  the links brings the section back.
- **About:** the passage after "Manaboodle was born" now reads "Manaboodle is
  my lab and studio. It is where I show what I am tinkering with where media,
  education and technology meet, and where I invite others to join in."
- **Limitations (added later the same day):** a section "What the twins will
  miss" after Building On. It names gaze, touch, real sleep and tone of voice,
  says these weigh most on the human-raised twin, and that the comparison
  stays fair but cannot say how a real child would do. It closes the voice
  point with "Other work on how people connect through voice is underway here
  at Manaboodle. Stay tuned." When Apps returns, link that line to Prosody.
- **Commit:** the commit that adds this entry, and the one after it.

## October 31, 2026 — Apps section replaces Tools; Forks and Prosody articles

- **Why:** Manaboodle is becoming the home for the apps I release, and later
  for consulting work. Apps holds things a visitor can open and use. Projects
  keeps the stories of what I built and learned.
- **How an app is released:** write an article about it, feature it on the
  home page, and list it in Apps. The article ends with a button that opens
  the app at its own address.
- **What's new:** /apps uses the same card layout as Projects, in Mana pink.
  Two articles: "Forks" at /apps/forks (opens forks.manaboodle.com), now the
  featured article on the home page, and "Prosody" at /apps/prosody (opens
  prosody-8xnp.onrender.com, marked as still being tested). Slurping
  Manaboodle moves from the featured slot into the grid. Apps is in the
  header after About, in the footer, and in site search.
- **Redirects:** /tools and /tools/* now go to /apps instead of the home
  page. The old Tools code under src/app/tools is kept for reference.
- **Next in line:** ToddlerLM stays out of Apps until it runs on data cleared
  for commercial use; its write-up belongs in Projects. hana and flower comes
  after prosody.
- **Commit:** the commit that adds this entry.

## October 24, 2026 — karaokeGoGo audience changed to young adults and students

- **Why:** The page said the platform served children ages 8 to 16. Describing
  a service where minors upload and share content carries legal risk, so the
  page no longer presents children as users.
- **What changed:** Target Audience now reads "karaokeGoGo is built for young
  adults and students, along with the educators who work with them." Every
  sentence describing children or kids as users now says young people,
  students or users, including the image caption, the Projects card excerpt
  and the #Children tag (now #Students). The search text, an older
  child-focused draft, was replaced with a summary of the current page.
- **Kept:** The UNESCO opening and "The Global Education Challenge" section
  still say "children," since they describe the problem rather than the users.
  The line about producing children's media and songs stays as career history.
- **Commit:** the commit that adds this entry.

## October 24, 2026 — About page wording and synthetic-truth search text

- **About page:** "vibe-code" removed from both places it appeared. The
  highlighted line now reads "That's when I decided to build this
  information-sharing platform," and the Cape Town paragraph says "a tool I
  had frantically built."
- **"Helping Kids Nurture Synthetic Intelligence to Form 'Truth'":** The
  hidden search text still held the original draft, with Elmo, Smarty, "my
  job at Sesame Street" and "Smarty-AI." Search results show excerpts of that
  text, so it could surface on the site. It now matches the published article.
  The #SesameStreet tag is removed from the page.
- **Reviewed and kept:** Mangrove keeps Yuta's Sesame Workshop background and
  the budget-cut line (written with his permission, and about him only). "My
  First English Word" and the karaokeGoGo line about working for Sesame Street
  are public career facts and stay as they are.
- **Commit:** the commit that adds this entry.

## October 24, 2026 — "Slurping Manaboodle" published

- **Section:** Random. Live at `/random/slurping-manaboodle`.
- **What it is:** Origin story for the name Manaboodle and for Mana, the new
  mascot. Late nights in Owada Yokocho, Tokyo, designing an adaptive learning
  model in Moodle before the AI era. Moodle, noodles and doodling become the
  name, and Mana becomes its face.
- **Framing decisions:** No mention of Sesame or of the platform the Moodle
  work fed into. Mana is a mascot for doodling and exploring, with no gender
  and no tutor or agent role. The last line, "Come back to see how Mana grows
  while learning adaptive learning," is a deliberate nod to Mitch Resnick's
  MIT course Learning Creative Learning and is left unexplained.
- **Site changes:** Set as homepage featured post, demoting "My First English
  Word". Hero and thumbnail image `public/images/slurping-manaboodle.jpg`.
- **Still open:** Spelling of "Owada Yokocho" not yet confirmed. More photos
  and videos may be added later.
- **Commit:** the commit that adds this entry.

## October 24, 2026 — Site-wide name and Sesame cleanup

- **Why:** The line between work at Sesame Workshop and personal projects was
  getting blurry. The site should read as Manaboodle, a personal project, with
  no suggestion that Sesame is behind it.
- **Header:** Dotted logo symbol and "by Manabu Nagaoka" byline removed. The
  header now shows only "Manaboodle".
- **Footer:** "by Manabu Nagaoka" removed under the logo. Copyright reads
  "© Manaboodle. All rights reserved."
- **About page:** Photo with Grover replaced by a photo with Mana, the new
  Manaboodle mascot (`public/images/manabu-mana.jpg`). Old Grover file deleted.
- **Sign-up:** @sesame.org addresses are no longer approved without a guest
  pass. Approved domains now live in one list, `src/lib/approved-domains.ts`
  (harvard.edu and manaboodle.com).
- **Kept on purpose:** Name in the Terms ownership clause, the signatures on
  the contact and welcome emails, and author fields in the search data.
- **Still open:** Article-by-article review of Sesame mentions. Existing
  database rows with access type "sesame" are unchanged.
- **Favicon:** Mana's face is the site favicon (`src/app/icon.png`) and
  home-screen icon (`src/app/apple-icon.png`). The site had none before.
- **Commits:** 81fdbd9, plus the favicon commit that follows it.

## September 19, 2026 — "My First English Word" published

- **Section:** Case Studies. Live at `/casestudies/my-first-english-word`.
- **What it is:** Personal case study. Learning English from a drawing of the
  word "This", working on Sesame Street English, and returning to HGSE for a
  session in Professor Amin Marei's course Learning Design for All. Ends with
  three questions about who learning technology reaches.
- **Framing decision:** The underlying teaching case is not published, because
  it covers the business of a current employer. The article keeps the personal
  story and the general funding tension, names no business results, and closes
  with "The views in this article are my own and do not represent Sesame
  Workshop."
- **Site changes:** Set as homepage featured post, demoting "The Stories We
  Produce Are Becoming Training Grounds for AI". Hero image `public/images/this.jpg`.
- **Commits:** 6665692, ae9c998 (hero image).

## September 19, 2026 — Tools section and Academic Portal hidden

- **Why:** Hosting tools inside Manaboodle added complexity, and the Academic
  Portal experiment drew no users. Tools comes back only when it can feature
  live tools, linked out to where they actually run, with room for a store or
  subscription layer later.
- **What changed:** `/tools/*` and the browsable Academic Portal pages redirect
  home via `next.config.js`. Tools links removed from header and footer.
  `/api/runway/chat` returns 410 instead of calling OpenAI. Portal login,
  signup, password reset and admin stay up, because SSO for external apps and
  the account emails use them.
- **Article edit:** "Building Tools That Actually Matter" lost its links to the
  hidden tools and gained a closing note pointing readers to `/contact`.
- **Still open:** Whether any external app still needs Manaboodle login. If
  not, portal signup can be closed too. The subscribe form remains disabled
  because of spam; rebuilding it needs Cloudflare Turnstile plus a confirmation
  email before the closing note can offer signup.
- **Commits:** 685bdd9, 35e330e.

## July 5, 2026 — "The Stories We Produce Are Becoming Training Grounds for AI"

- **Section:** Random. Live at `/random/stories-training-grounds-ai`.
- Storytelling as reinforcement-learning environments for AI. Hero image
  `agent_chiks.png`. Set as featured post, demoting "From South Africa to New York".
- Same day: footer copyright year made dynamic.
- **Commits:** 850727a, 48c24ee.

## June 21, 2026 — "From South Africa to New York"

- **Section:** Random. Live at `/random/south-africa-to-new-york`.
- One-year reflection on starting Manaboodle. Set as featured post at the time.
- **Commit:** 2a86d39.

---

Earlier posts predate this log. Their history is in git:
`git log --oneline -- src/lib/content.ts`.
