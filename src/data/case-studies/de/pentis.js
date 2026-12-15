// GERMAN: still a copy of en/pentis.js, not translated yet.
// Pentis case study, from docs/case-study-content.md.
// No placeholders left. **Bold** marks lead words.
// The "0 crashes" figure comes from the earlier project data (projects.en.json
// metrics: 0 first-launch crashes in 0.9 testing); the doc had lost it.
// Rendered by src/components/case-study/DecisionLed.jsx.
const A = '/assets/Pentis/'

export default {
  next: 'tierheim-helenenhof',
  hero: {
    meta: ['Side project', 'Released game', 'Real users'],
    title: 'Pentis game UX and release',
    intro: 'A falling-block puzzle game with a loyal community. I designed and built everything around the game, so newcomers can learn it in a minute and the regulars keep the game they love.',
    cta: { label: 'Play Pentis on itch.io', href: 'https://grapefruit256.itch.io/pentis' },
    facts: [
      { label: 'My role', value: 'UX/UI, game flow, localisation, Python build' },
      { label: 'Who did what', value: 'Martin made the game. I made it easy to start.' },
      { label: 'Timeline', value: '6 months, April 2026 to the 0.9 release' },
      { label: 'Tools', value: 'Figma, Python, Claude Code' },
    ],
    image: { src: A + 'pentis-hero.png', alt: 'Pentis 0.9 main menu on a laptop with pentomino pieces around it' },
  },
  sections: [
    {
      type: 'summary',
      id: 'results',
      title: 'Results first.',
      second: 'A game anyone can now download and start.',
      stats: [
        { value: '0 crashes', text: 'on first launch in 0.9 testing. Version 0.8.1 crashed on every fresh install.' },
        { value: 'First release', text: 'Pentis 0.9 beta: the first public build for macOS and Windows, in 3 languages.', dark: true },
        { value: 'Back online', text: 'Downloads had been paused for about a year. With 0.9, players can get Pentis again.' },
      ],
    },
    {
      type: 'context',
      id: 'context',
      label: 'Context',
      title: 'A good game that assumed you already knew it',
      paras: [
        'Martin created Pentis in 2023, and a small competitive community grew around it on itch.io and Discord. When I joined, version 0.8.1 was fun if you knew it, but a fresh install crashed before any window appeared, and high scores weren’t saved.',
        'I fixed what blocked everyone first, then took over the player experience, from first launch to final score.',
      ],
      side: {
        title: 'Two players to keep happy',
        paras: [
          '**The regular** plays Pro, chases his record and knows every key. Don’t slow the game down for him.',
          '**The newcomer** finds Pentis on itch.io. It looks like Tetris, so why does she keep losing?',
        ],
        note: 'Proto-personas from my audit, Martin’s notes and community bug reports. One player wrote on itch.io: “I can’t find how the controls can be changed.”',
      },
    },
    {
      type: 'content',
      id: 'research',
      label: 'Audit',
      title: 'I played 0.8.1 like a first-timer',
      intro: ['From download to first score, combined with Martin’s notes and community bug reports. Four problems stood out:'],
      blocks: [
        {
          type: 'cards',
          cols: 4,
          items: [
            { title: 'Every screen differed', text: 'Mixed fonts, no shared footer, a score with no label.' },
            { title: 'Keys surprised you', text: '“Back – ESC” also reacted to Enter. Dialogs only said Yes/No.' },
            { title: 'The way in was unclear', text: 'Difficulty was hidden in Options under “Pentominoes”.' },
            { title: 'Screens were missing', text: 'No help, no first-game tips, no sound or language settings.' },
          ],
        },
      ],
    },
    {
      type: 'decisions',
      id: 'decisions',
      label: 'Key decisions',
      title: 'Three decisions that shaped 0.9',
      items: [
        {
          title: 'Four actions on the main menu',
          paras: [
            'Start, Scoreboard, Options, Quit. Username and difficulty moved to the moment they matter, and everything else into Options.',
          ],
          tradeoff: {
            title: 'Trade-off',
            text: 'Regulars now need one more step to change difficulty, because it lives in Options. In return, a newcomer sees four clear choices on the first screen.',
          },
          images: [
            { src: A + 'start-before.png', alt: 'Main menu in 0.8.1', label: '0.8.1', fit: 'contain' },
            { src: A + 'start-after.png', alt: 'Main menu in 0.9', label: '0.9', fit: 'contain' },
          ],
          sitemap: { src: A + 'pentis-sitemap.webp', alt: 'Sitemap of Pentis 0.9: four actions on the main menu, with help and back keys on every screen' },
        },
        {
          title: 'One rule for keys, everywhere',
          paras: [
            'H opens help and Esc goes back, on every screen. Each screen reacts only to the keys it shows, and dialogs use verbs (Quit, Reset, Resume) instead of Yes/No.',
            'Regulars can rebind every key, including three rotation keys.',
          ],
          images: [
            { src: A + 'ns3.png', alt: 'Help screen with real point values and the player’s key bindings', label: 'Help screen', fit: 'contain' },
          ],
        },
        {
          title: 'Keep the identity, make it consistent',
          paras: [
            'Players knew Pentis by its block-letter title, purple highlight and arcade font. I didn’t redesign that. I made it consistent: one type scale, one highlight style, one footer, one way back.',
          ],
          images: [
            { src: A + 'design-kit.png', alt: 'Pentis design kit: type, highlight style and colours', label: 'Design kit', fit: 'contain' },
          ],
        },
      ],
    },
    {
      type: 'testing',
      id: 'testing',
      label: 'Testing',
      title: '5 players, from first-timers to regulars',
      intro: ['I watched them play 0.9 and added automated tests for things that fail silently: saving scores, reading settings and logging crashes.'],
      resultsGap: 'tight',
      results: [
        { title: 'What worked', paras: ['Players called the menus “polished, calm and easy to get into”. And no crashes on first launch.'] },
        { title: 'What didn’t work', paras: ['The first tests found bugs in rotating and dropping pieces, which I fixed. Some languages broke the font too: Romanian letters with diacritics didn’t show, so each language now uses a font that supports all its letters.'] },
      ],
      changedTitle: 'What I changed',
      chips: [
        { title: 'Dialogs', text: 'Verbs, not Yes/No' },
        { title: 'Help', text: 'Real point values' },
        { title: 'Keys', text: 'Only the ones shown' },
        { title: 'Sound', text: 'Music off by default' },
        { title: 'Randomiser', text: 'No piece twice in a row' },
        { title: 'Practice', text: 'Explains unsaved scores' },
        { title: 'Languages', text: 'Each in its own font' },
      ],
    },
    {
      type: 'beforeAfter',
      id: 'before-after',
      label: 'Before & after',
      title: '0.8.1 and 0.9, side by side',
      groups: [
        {
          tiles: [
            { src: A + 'options-before.png', alt: 'Options in 0.8.1', label: '0.8.1', fit: 'contain' },
            { src: A + 'options-after.png', alt: 'Options in 0.9', label: '0.9', fit: 'contain' },
          ],
          text: '**Options:** everything a player configures, in one place.',
        },
        {
          tiles: [
            { src: A + 'game-before.png', alt: 'Game screen in 0.8.1', label: '0.8.1', fit: 'contain' },
            { src: A + 'game-after.png', alt: 'Game screen in 0.9', label: '0.9', fit: 'contain' },
          ],
          text: '**Game screen:** one typeface, clear labels.',
        },
        {
          heading: 'New screens that answer newcomers’ questions',
          tiles: [
            { src: A + 'ns1.png', alt: 'Controls screen: every key can be rebound', label: 'Controls', fit: 'contain' },
            { src: A + 'ns5.png', alt: 'Name already taken dialog', label: 'Name taken', fit: 'contain' },
          ],
          text: '**Controls:** every key can be rebound. **Name taken:** scores land under the right player. **Menu structure:** Help, Languages and About are new.',
        },
      ],
    },
    {
      type: 'reflection',
      id: 'reflection',
      label: 'Reflection',
      title: 'What I’d take into the next project',
      cards: [
        { title: 'I stopped seeing it fresh', text: 'After months inside Pentis, I knew every key by heart. I kept asking: would this be clear to someone opening the game for the first time?' },
        { title: 'AI wrote code, I made the calls', text: 'Claude Code made the Python faster, but only did what I described. The design decisions, the testing and the final call were mine.' },
        { title: 'Next: the gameplay itself', text: 'Players asked for a piece preview, a hard drop and a calmer speed-up. Now that the menus are clear, the game itself is the next step.' },
      ],
    },
  ],
}
