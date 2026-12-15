// GERMAN: still a copy of en/side-by-side.js, not translated yet.
// Side By Side case study, from docs/case-study-content.md.
// No placeholders left. **Bold** marks lead words.
// The research figures (83%, 78%, 4.6/5) and the Sido clarity score (3.4/5)
// come from the earlier project data (projects.en.json); the doc had lost them.
// Rendered by src/components/case-study/DecisionLed.jsx.
const A = '/assets/SideBySideRedesign/'

export default {
  next: 'pentis',
  hero: {
    meta: ['Self-initiated concept', 'Mobile app', 'Redesign of my own first project'],
    title: 'Side By Side app redesign',
    intro: 'An app that helps people who moved to a new country feel less alone and find the right help. I rebuilt my own first version, this time with research behind every decision.',
    cta: { label: 'Try the prototype', href: 'https://www.figma.com/proto/X0CtYOMRXwbqSdfP5wz6uF/SideBySide-redesign?node-id=178-228&starting-point-node-id=178%3A228' },
    facts: [
      { label: 'My role', value: 'Research, UX/UI design, design system' },
      { label: 'Timeline', value: '6 to 8 weeks' },
      { label: 'Type', value: 'Self-initiated concept, not shipped' },
      { label: 'Output', value: 'Clickable prototype, 54 screens' },
    ],
    image: { src: A + 'sbs-hero.png', alt: 'Side By Side screens on three phones' },
  },
  sections: [
    {
      type: 'context',
      id: 'context',
      label: 'Why round two',
      title: 'My first version asked how you felt, then ignored the answer',
      paras: [
        'I designed Side By Side early in my UX learning. It looked friendly but didn’t hold together: a mood check-in with no effect, help buried in a sub-tab, and screens that each stood alone.',
        'So I kept the idea and the illustrations, audited the rest, and redesigned it from research up, with Germany as the first context.',
      ],
      side: {
        title: 'The question I designed for',
        paras: [
          'How might we help people who just moved feel less alone, and find the right help, without making them dig for it?',
        ],
      },
    },
    {
      type: 'content',
      id: 'research',
      label: 'Research',
      title: 'What 18 people who moved told me',
      intro: ['A heuristic audit of my first version (23 findings, 9 critical) and a survey with 18 people who had moved. The sample is small and young, so I treated it as strong signals.'],
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '83%', text: 'felt lonely. Connection is the core problem, not a side feature.' },
            { value: '78%', text: 'wanted professional counselling most. My first version buried it in a sub-tab.' },
            { value: '4.6/5', text: 'importance of privacy. Without trust, nobody opens up or joins a chat.' },
          ],
        },
        {
          type: 'cards',
          cols: 1,
          items: [
            { title: 'Nobody combines all three', text: 'Headspace covers emotions, InterNations covers community, Ankommen covers practical info. None is made for the whole experience of moving, so that’s where Side By Side invests.' },
          ],
        },
        {
          type: 'cards',
          cols: 3,
          heading: 'Designed for three stages of a move',
          items: [
            { title: 'Just arrived (0–6 months)', text: 'Paperwork, loneliness at night.' },
            { title: 'Settling in (1–3 years)', text: 'Wants locals, not only expats.' },
            { title: 'At home (4+ years)', text: 'Wants to help newer arrivals.' },
          ],
        },
      ],
    },
    {
      type: 'decisions',
      id: 'decisions',
      label: 'Key decisions',
      title: 'Three decisions that shaped the redesign',
      items: [
        {
          title: 'Sido: a companion on every screen',
          paras: [
            '**Problem:** the mood check-in led nowhere.',
            '**Choice:** Sido turns “how do you feel?” into one next step: breathing, a chatroom, an event or a specialist.',
            '**Limits I set:** Sido always says it’s an AI, never gives medical or legal advice, and hands over to a person if you feel worse.',
          ],
          images: [
            { src: A + 'meet-sido.png', alt: 'Meet Sido: intro screen and mood check-in leading to a next step', label: 'Meet Sido', fit: 'contain' },
          ],
        },
        {
          title: 'Four tabs, help two taps from Home',
          paras: [
            'Five tabs became four: Home, Connect, Events, Profile. I tested every path against one moment: Yara, at 11 pm, after a bad day. Specialists are never more than two taps away, and every label is written for non-native speakers.',
            'I removed Relief and Explore from the navbar and added Home. As a tab, Relief looked like the app’s core activity. It’s really a support while people settle into a new place. So Relief now lives on Home, and Sido opens it when someone needs it. Explore had no clear purpose, so it went. The cost: anyone looking for Relief directly is one tap further away.',
          ],
          images: [],
          sitemap: { src: A + 'sidebyside-sitemap.webp', alt: 'Sitemap of the redesign: four tabs with Relief inside Home, entry flows, Sido on every tab and system states; dashed screens are planned for the next iteration' },
        },
        {
          title: 'Colour that carries meaning',
          paras: [
            'The first version was dark navy and heavy. I kept the illustrations and the warm orange, moved to a warm white background, and gave colours jobs: terracotta for the main action, purple only for Sido, sage only for calm content.',
          ],
          images: [
            { src: A + 'sbs-designsystem.png', alt: 'Side By Side design system: type, colours and components', label: 'Design system', fit: 'contain' },
          ],
        },
      ],
    },
    {
      type: 'testing',
      id: 'testing',
      label: 'Testing',
      title: 'Everyone finished. Not everyone understood Sido.',
      intro: ['5 people who have lived abroad tried three missions in an unmoderated survey: calm down, make a friend or join a conversation, and find and save an event.'],
      results: [
        { value: '3.4/5', text: 'for how clear Sido’s purpose was. Two testers weren’t sure what it’s for, so I added one line that introduces Sido the first time it appears.' },
        { title: 'What went well', paras: ['All 15 missions were completed, and testers rated their confidence highly. These are self-reported ratings from 5 people, so I read them as “nothing blocked anyone” rather than as proof.', '“A calming friend is always happy you are there, even with a problem.”'] },
      ],
      changedTitle: 'What I changed after testing',
      chips: [
        { title: 'One heart', text: 'Two save icons became one' },
        { title: 'Leaving an exercise', text: '“Your progress won’t be saved”' },
        { title: 'Mood responses', text: 'Every mood leads to a next step' },
        { title: 'Introducing Sido', text: 'One line the first time' },
      ],
    },
    {
      type: 'beforeAfter',
      id: 'before-after',
      label: 'Before & after',
      title: 'Round one, round two',
      groups: [
        {
          tiles: [
            { src: A + 'sbs1b.png', alt: 'Old welcome screen', label: 'v1', kind: 'phone' },
            { src: A + 'sbs1a.png', alt: 'New welcome screen', label: 'v2', kind: 'phone' },
          ],
          lead: 'First launch',
          text: 'Four tabs above the welcome became one line and one way in.',
        },
        {
          tiles: [
            { src: A + 'sbs2b.png', alt: 'Old Explore screen', label: 'v1', kind: 'phone' },
            { src: A + 'sbs2a.png', alt: 'New Home screen', label: 'v2', kind: 'phone' },
          ],
          lead: 'Home',
          text: 'A long feed became one greeting, one question, one tip.',
        },
        {
          tiles: [
            { src: A + 'sbs3b.png', alt: 'Old breathing screen', label: 'v1', kind: 'phone' },
            { src: A + 'sbs3a.png', alt: 'New breathing screen', label: 'v2', kind: 'phone' },
          ],
          lead: 'Relief',
          text: 'The exercise now fills the screen. The choice happens before.',
        },
        {
          tiles: [
            { src: A + 'sbs4b.png', alt: 'Old Connect screen', label: 'v1', kind: 'phone' },
            { src: A + 'sbs4a.png', alt: 'New Connect screen', label: 'v2', kind: 'phone' },
          ],
          lead: 'Connect',
          text: 'One long screen became two clear paths: Community and Support.',
        },
      ],
      note: 'In each pair, v1 is my first version and v2 the redesign.',
      // the four flow videos, unchanged (as before, from projects.<lang>.json)
      flows: true,
    },
    {
      type: 'process',
      id: 'process',
      title: 'Process, at a glance',
      images: [
        { src: A + 'lofi1.png', alt: 'Lo-fi wireframes', label: 'Lo-fi wireframes' },
        { src: A + 'sbs-lofi1.png', alt: 'Connect and Events flows', label: 'Connect and Events flows' },
        { src: A + 'sbs-designsystem.png', alt: 'Design system', label: 'Design system' },
      ],
    },
    {
      type: 'reflection',
      id: 'reflection',
      label: 'Reflection',
      title: 'What I’d take into the next project',
      cards: [
        { title: 'Research before pixels', text: 'Doing the research and a design system first made every later decision faster and more consistent.' },
        { title: 'The quietest screen helps most', text: 'For someone in a hard moment, less on the screen meant more room to breathe.' },
        { title: 'Next: talk to people', text: 'Interviews with people at each stage of the move, to learn why they feel alone and what would make Sido clear. Then an emergency-help screen and an accessibility pass.' },
      ],
    },
  ],
}
