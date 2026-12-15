# Case-study content (from the design canvas)

Text in [square brackets] is a placeholder only Samaia can fill in. Keep it visibly marked until she does; never invent numbers.

---

## tierheim-helenenhof

Volunteer client · Website redesign · Live

# Tierheim Helenenhof website redesign
I redesigned and built the website of a volunteer-run animal shelter in Hürth, so people can find a pet, understand adoption and see how to help, on any device.
- [button/link] Visit the live website ↗ → https://www.tierheim-huerth.de/
- My role: UX/UI design, research, Webflow build
- Timeline: 6 months · live since [month, year]
- Team: Just me, with the shelter’s staff as reviewers
- [image] The new Tierheim Helenenhof website on a laptop and a phone

### At a glance. What was wrong, what I decided, and what it changed.

**The problem**
No mobile version, two navbars with 14 items, and adoption and volunteering info that people couldn’t find.

**Key decision**
One navigation built around the three reasons people visit: the animals, adoption and helping.

**Shipped**
A responsive Webflow site the shelter’s staff update themselves.

**Result**
[After launch: e.g. adoption enquiries per month, before → after] In testing, 10/10 rated the first impression positive.
Context

### A shelter that felt warm in person, and cold online
I volunteer in the shelter’s cat area, and kept struggling with its website: an outdated layout, a confusing structure and no mobile version. So I offered to redesign it, and took it from research to a live site.
The goal: help visitors quickly meet the animals, understand adoption and see how they can help.

**Constraints that shaped the design**
- No budget, no developer. I designed and built it myself.
- Staff must update it. Volunteers add new animals weekly, so I chose Webflow’s CMS over custom code.
- Keep the shelter’s identity. Their logo and green stayed, which changed my first design (decision 2).
- I was also a user. As a volunteer, I had to separate my own habits from visitors’ needs.
Research

### What visitors told me
I surveyed 10 people about the old site. It’s a small sample, so I used it as direction, not proof. Four themes came up:

**They come for the animals**
Pet profiles build the first bond. [x of 10] came to adopt.

**Helping is hidden**
Volunteering and membership info was hard to find.

**Gaps cost trust**
Missing photos and an inconsistent layout felt unreliable.

**The warmth is missing**
The homepage felt flat, unlike the shelter itself.

**Visitor type 1 · the adopter**
Wants to find a pet that fits their home and understand adoption, often on a phone. [One real quote from your survey]

**Visitor type 2 · the helper**
Wants to volunteer, donate or join, and feel connected to the shelter. [One real quote from your survey]
Key decisions

### Three decisions that shaped the site
Decision 1

**One navigation, built around why people come**
Problem: two navbars with 14 items, and the things people came for were buried.
Options: tidy up both bars, or rebuild the structure from the research.
Choice: one navbar with 6 items and a search bar, grouped around animals, adoption and helping. [Why: what made you sure? e.g. a card sort or the survey]
- [image] New sitemap: one navigation with six items
Decision 2

**From my orange to the shelter’s green**
My first design used a warm orange, and the shelter approved it. After testing, they asked for their own green so people would recognise the shelter. [What you lost and how you kept the warmth, e.g. rounded shapes, big animal photos]
- [image] First direction in orange
- [image] Final direction in the shelter’s green
Decision 3

**A search bar instead of a language switch**
The old site offered a language toggle. I replaced it with search, so people can jump straight to an animal or a topic. [Why: e.g. what testers looked for, or how few used the English version]

**Trade-off I accepted**
[e.g. English speakers now rely on the browser’s translation. Say how you checked that this was OK.]
Testing

### What worked, and what didn’t
Before building, 10 people did an online usability and perception survey. They described the site as warm, friendly and trustworthy.

**What worked**
10/10 rated their first impression positive or very positive.
[Task result, e.g. 9 of 10 found how to adopt a cat in under a minute]

**What didn’t**
[1–2 things people struggled with, in their words, and what you changed]

**What I changed after testing**
- Colours Shelter’s green
- Navigation Fewer clicks to key pages
- Search Replaced the language switch
- Logo Kept for recognition
- Content Regrouped for a clearer flow
Before & after

### The same shelter, a clearer website
- [image] Old home page
- [image] New home page
- [image] New home page on a phone
The adoption call to action and the animals now appear on the first screen. [One more concrete difference you’re proud of]
- [image] Old pets to adopt page
- [image] New pets to adopt page with filters

### Process, at a glance
- [image] Paper sketch of the home page
- [image] Lo-fi wireframes
- [image] Moodboard
- [image] UI kit
Reflection

### What I’d take into the next project

**I was my own biggest bias**
As designer, developer, visitor and volunteer at once, I had to keep checking my ideas against what visitors said.

**Watch people, don’t just ask them**
My survey showed how the site felt. Next time I’ll run a few moderated sessions with real tasks, like “find out how to adopt a cat”.

**Measure from day one**
I’d set up analytics before launch, so the impact shows in numbers as well as feedback.
- [button/link] Next project Side By Side → → SideBySideFull.dc.html

---

## pentis

Side project · Released game · Real users

# Pentis game UX and release
A falling-block puzzle game with a loyal community. I designed and built everything around the game, so newcomers can learn it in a minute and the regulars keep the game they love.
- [button/link] Play Pentis on itch.io ↗ → https://grapefruit256.itch.io/pentis
- My role: UX/UI, game flow, localisation, Python build
- Who did what: Martin made the game. I made it easy to start.
- Timeline: 6 months, April 2026 to the 0.9 release
- Tools: Figma, Python, Claude Code
- [image] Pentis 0.9 main menu on a laptop with pentomino pieces around it

### Results first. A game anyone can now download and start.
on first launch in 0.9 testing. Version 0.8.1 crashed on every fresh install.
Pentis 0.9 beta: the first public build for macOS and Windows, in 3 languages.
downloads since release [from itch.io analytics, or new players on the scoreboard]
Context

### A good game that assumed you already knew it
Martin created Pentis in 2023, and a small competitive community grew around it on itch.io and Discord. When I joined, version 0.8.1 was fun if you knew it, but a fresh install crashed before any window appeared, and high scores weren’t saved.
I fixed what blocked everyone first, then took over the player experience, from first launch to final score.

**Two players to keep happy**
The regular plays Pro, chases his record and knows every key. Don’t slow the game down for him.
The newcomer finds Pentis on itch.io. It looks like Tetris, so why does she keep losing?
Proto-personas from my audit, Martin’s notes and community bug reports. [Add one real quote from Discord or itch.io comments]
Audit

### I played 0.8.1 like a first-timer
From download to first score, combined with Martin’s notes and community bug reports. Four problems stood out:

**Every screen differed**
Mixed fonts, no shared footer, a score with no label.

**Keys surprised you**
“Back – ESC” also reacted to Enter. Dialogs only said Yes/No.

**The way in was unclear**
Difficulty was hidden in Options under “Pentominoes”.

**Screens were missing**
No help, no first-game tips, no sound or language settings.
Key decisions

### Three decisions that shaped 0.9
Decision 1

**Four actions on the main menu**
Start, Scoreboard, Options, Quit. Username and difficulty moved to the moment they matter, and everything else into Options.

**Trade-off**
[e.g. regulars now need one more step to change difficulty. How did they react?]
- [image] Main menu in 0.8.1
- [image] Main menu in 0.9
Decision 2

**One rule for keys, everywhere**
H opens help and Esc goes back, on every screen. Each screen reacts only to the keys it shows, and dialogs use verbs (Quit, Reset, Resume) instead of Yes/No.
Regulars can rebind every key, including three rotation keys.
- [image] Help screen with real point values and the player’s key bindings
Decision 3

**Keep the identity, make it consistent**
Players knew Pentis by its block-letter title, purple highlight and arcade font. I didn’t redesign that. I made it consistent: one type scale, one highlight style, one footer, one way back.
- [image] Pentis design kit: type, highlight style and colours
Testing

### 5 players, from first-timers to regulars
I watched them play 0.9 and added automated tests for things that fail silently: saving scores, reading settings and logging crashes. Players called the menus “polished, calm and easy to get into”.

**What didn’t work**
Testing showed the menus are now ahead of the gameplay: the first 30 seconds after Start still feel hard. [What exactly did you see players do?]

**What I changed**
- Dialogs Verbs, not Yes/No
- Help Real point values
- Keys Only the ones shown
- Sound Music off by default
- Randomiser No piece twice in a row
- Practice Explains unsaved scores
- Languages Each in its own font
Before & after

### 0.8.1 and 0.9, side by side
- [image] Options in 0.8.1
- [image] Options in 0.9
Options: everything a player configures, in one place.
- [image] Game screen in 0.8.1
- [image] Game screen in 0.9
Game screen: one typeface, clear labels.

**New screens that answer newcomers’ questions**
- [image] Controls screen: every key can be rebound
- [image] Name already taken dialog
- [image] New menu structure with Help, Languages and About
Controls: every key can be rebound. Name taken: scores land under the right player. Menu structure: Help, Languages and About are new.
Reflection

### What I’d take into the next project

**I stopped seeing it fresh**
After months inside Pentis, I knew every key by heart. I kept asking: would this be clear to someone opening the game for the first time?

**AI wrote code, I made the calls**
Claude Code made the Python faster, but only did what I described. The design decisions, the testing and the final call were mine.

**Next: the first 30 seconds**
Better controls, a ghost piece and a faster opening, so the game is as easy to start as the menus now are.
- [button/link] Next project Tierheim Helenenhof → → TierheimFull.dc.html

---

## side-by-side

Self-initiated concept · Mobile app · Redesign of my own first project

# Side By Side app redesign
An app that helps people who moved to a new country feel less alone and find the right help. I rebuilt my own first version, this time with research behind every decision.
- [button/link] Try the prototype ↗ → https://www.figma.com/proto/X0CtYOMRXwbqSdfP5wz6uF/SideBySide-redesign?node-id=178-228&starting-point-node-id=178%3A228
- My role: Research, UX/UI design, design system
- Timeline: 6 to 8 weeks
- Type: Self-initiated concept, not shipped
- Output: Clickable prototype, 54 screens
- [image] Side By Side screens on three phones
Why round two

### My first version asked how you felt, then ignored the answer
I designed Side By Side early in my UX learning. It looked friendly but didn’t hold together: a mood check-in with no effect, help buried in a sub-tab, and screens that each stood alone.
So I kept the idea and the illustrations, audited the rest, and redesigned it from research up, with Germany as the first context.

**The question I designed for**
How might we help people who just moved feel less alone, and find the right help, without making them dig for it?
Research

### What 18 people who moved told me
A heuristic audit of my first version (23 findings, 9 critical) and a survey with 18 people who had moved. The sample is small and young, so I treated it as strong signals.
felt lonely. Connection is the core problem, not a side feature.
wanted professional counselling most. My first version buried it in a sub-tab.
importance of privacy. Without trust, nobody opens up or joins a chat.

**Nobody combines all three**
Headspace covers emotions, InterNations covers community, Ankommen covers practical info. None is made for the whole experience of moving, so that’s where Side By Side invests.

**Designed for three stages of a move**

**Just arrived · 0–6 months**
Paperwork, loneliness at night.

**Settling in · 1–3 years**
Wants locals, not only expats.

**At home · 4+ years**
Wants to help newer arrivals.
Key decisions

### Three decisions that shaped the redesign
Decision 1

**Sido: a companion on every screen**
Problem: the mood check-in led nowhere.
Choice: Sido turns “how do you feel?” into one next step: breathing, a chatroom, an event or a specialist.
Limits I set: Sido always says it’s an AI, never gives medical or legal advice, and hands over to a person if you feel worse.
- [image] Meet Sido: intro screen and mood check-in leading to a next step
Decision 2

**Four tabs, help two taps from Home**
Five tabs became four: Home, Connect, Events, Profile. I tested every path against one moment: Yara, at 11 pm, after a bad day. Specialists are never more than two taps away, and every label is written for non-native speakers.
[What did you remove or merge, and what did that cost?]
- [image] New sitemap with four tabs
Decision 3

**Colour that carries meaning**
The first version was dark navy and heavy. I kept the illustrations and the warm orange, moved to a warm white background, and gave colours jobs: terracotta for the main action, purple only for Sido, sage only for calm content.
- [image] Side By Side design system: type, colours and components
Testing

### Everyone finished. Not everyone understood Sido.
5 people who have lived abroad tried three missions in an unmoderated survey: calm down, make a friend or join a conversation, and find and save an event.
for how clear Sido’s purpose was. Two testers weren’t sure what it’s for, so I added one line that introduces Sido the first time it appears.

**What went well**
All 15 missions were completed, and testers rated their confidence highly. These are self-reported ratings from 5 people, so I read them as “nothing blocked anyone” rather than as proof.
“A calming friend is always happy you are there, even with a problem.”

**What I changed after testing**
- One heart Two save icons became one
- Leaving an exercise “Your progress won’t be saved”
- Mood responses Every mood leads to a next step
- Introducing Sido One line the first time
Before & after

### Round one, round two
- [image] Old welcome screen
- [image] New welcome screen

**First launch**
Four tabs above the welcome became one line and one way in.
- [image] Old Explore screen
- [image] New Home screen

**Home**
A long feed became one greeting, one question, one tip.
- [image] Old breathing screen
- [image] New breathing screen

**Relief**
The exercise now fills the screen. The choice happens before.
- [image] Old Connect screen
- [image] New Connect screen

**Connect**
One long screen became two clear paths: Community and Support.
In each pair, v1 is my first version and v2 the redesign. The four flow videos follow here, unchanged.

### Process, at a glance
- [image] Lo-fi wireframes
- [image] Connect and Events flows
- [image] Sitemap
- [image] Design system
Reflection

### What I’d take into the next project

**Research before pixels**
Doing the research and a design system first made every later decision faster and more consistent.

**The quietest screen helps most**
For someone in a hard moment, less on the screen meant more room to breathe.

**Next: talk to people**
Interviews with people at each stage of the move, to learn why they feel alone and what would make Sido clear. Then an emergency-help screen and an accessibility pass.
- [button/link] Next project Pentis → → PentisFull.dc.html