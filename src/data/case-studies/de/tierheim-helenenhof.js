// GERMAN: still a copy of en/tierheim-helenenhof.js, not translated yet.
// Tierheim Helenenhof case study, from docs/tierheim-case-study-content.md
// (replaces the Tierheim part of docs/case-study-content.md; no placeholders
// left). **Bold** marks lead words.
// Rendered by src/components/case-study/DecisionLed.jsx.
const A = '/assets/TierheimHelenenhof/'

export default {
  next: 'side-by-side',
  hero: {
    meta: ['Volunteer client', 'Website redesign', 'Live'],
    title: 'Tierheim Helenenhof website redesign',
    intro: 'I redesigned and built the website of a volunteer-run animal shelter in Hürth, so people can find a pet, understand adoption and see how to help, on any device.',
    cta: { label: 'Visit the live website', href: 'https://www.tierheim-huerth.de/' },
    facts: [
      { label: 'My role', value: 'UX/UI design, research, Webflow build' },
      { label: 'Timeline', value: '6 months, live since August 2026' },
      { label: 'Team', value: 'Just me, with the shelter’s staff as reviewers' },
    ],
    image: { src: A + 'th-hero.png', alt: 'The new Tierheim Helenenhof website on a laptop and a phone' },
  },
  sections: [
    {
      type: 'summary',
      id: 'at-a-glance',
      title: 'At a glance.',
      second: 'What was wrong, what I decided, and what it changed.',
      cards: [
        { label: 'The problem', text: 'No mobile version, two navbars with 14 items, and adoption and volunteering info that people couldn’t find.' },
        { label: 'Key decision', text: 'One navigation built around the three reasons people visit: the animals, adoption and helping.' },
        { label: 'Shipped', text: 'A responsive Webflow site the shelter’s staff update themselves.' },
        { label: 'Result', text: 'Live since August 2026 and updated by the shelter’s own staff. In testing, all 10 people found how to adopt, and they’d recommend the site with 9 out of 10 on average.', dark: true },
      ],
    },
    {
      type: 'context',
      id: 'context',
      label: 'Context',
      title: 'A shelter that felt warm in person, and cold online',
      paras: [
        'I volunteer in the shelter’s cat area, and kept struggling with its website: an outdated layout, a confusing structure and no mobile version. So I offered to redesign it, and took it from research to a live site.',
        'The goal: help visitors quickly meet the animals, understand adoption and see how they can help.',
        'The timing was right: the shelter also needed an update for administrative reasons.',
      ],
      side: {
        title: 'Constraints that shaped the design',
        list: [
          '**No budget, no developer.** I designed and built it myself.',
          '**Staff must update it.** Volunteers add new animals weekly, so I chose Webflow’s CMS over custom code.',
          '**Keep the shelter’s identity.** Their logo and green stayed, which changed my first design (decision 2).',
          '**I was also a user.** As a volunteer, I had to separate my own habits from visitors’ needs.',
        ],
      },
    },
    {
      type: 'content',
      id: 'research',
      label: 'Research',
      title: 'What visitors told me',
      intro: ['I surveyed 10 people about the old site. It’s a small sample, so I used it as direction, not proof. Four themes came up:'],
      blocks: [
        {
          type: 'cards',
          cols: 4,
          items: [
            { title: 'They come for the animals', text: 'Pet profiles build the first bond. 5 of 10 came to adopt.' },
            { title: 'Helping is hidden', text: 'Volunteering and membership info was hard to find.' },
            { title: 'Gaps cost trust', text: 'Missing photos and an inconsistent layout felt unreliable.' },
            { title: 'The warmth is missing', text: 'The homepage felt flat, unlike the shelter itself.' },
          ],
        },
        {
          type: 'cards',
          cols: 2,
          items: [
            { title: 'The adopter', text: 'Wants to find a pet that fits their home and understand adoption, often on a phone. In testing, one asked for a way to “filter by their age, breed size, gender”.' },
            { title: 'The helper', text: 'Wants to volunteer, donate or join, and feel connected to the shelter. One tester wrote: “I’d love to read the founder’s story of creating this safe space for animals.”' },
          ],
        },
      ],
    },
    {
      type: 'decisions',
      id: 'decisions',
      label: 'Key decisions',
      title: 'Three decisions that shaped the site',
      items: [
        {
          title: 'One navigation, built around why people come',
          paras: [
            '**Problem:** two navbars with 14 items, and the things people came for were buried.',
            '**Options:** tidy up both bars, or rebuild the structure from the research.',
            '**Why I was sure:** the two bars repeated themselves. Home appeared twice, some items led to the same information, and others were only shortcuts or didn’t belong in a main menu, like Schutzgebühren and Öffnungszeiten. I sorted every item by the three reasons people visit and kept only what served one of them. In testing, all 10 people found their way around.',
            '**Choice:** one short navbar and a search bar, grouped around animals, adoption and helping.',
          ],
          images: [],
          sitemap: { src: A + 'tierheim-sitemap.webp', alt: 'Sitemap of the new website: one navigation with Home and four sections, plus search and a floating contact button' },
        },
        {
          title: 'From my orange to the shelter’s green',
          paras: [
            'My first design used a warm orange, and the shelter approved it. After testing, they asked for their own green so people would recognise the shelter. I lost some of the harmony of my first palette, but kept the warmth: the soft background, the rounded shapes and the overall atmosphere stayed. Two more changes came with the green: a shorter navbar, with Karriere moved out of the main menu, and a floating contact button, so people can call or write from any page.',
          ],
          images: [
            { src: A + 'tierheimV1.png', alt: 'First direction in orange', label: 'First version, orange', fit: 'contain' },
            { src: A + 'tierheimV2.png', alt: 'Final direction in the shelter’s green', label: 'Shipped, green', fit: 'contain' },
          ],
          imagesBelow: true,
        },
        {
          title: 'A search bar instead of a language switch',
          paras: [
            'My first design had a language switch, and testers found it easily. Before launch I replaced it with search, so people can jump straight to an animal or a topic. The shelter is local: the people who adopt or volunteer live close enough to visit. A translation plugin would also have cost money the shelter doesn’t have.',
          ],
          tradeoff: {
            title: 'Trade-off I accepted',
            text: 'Visitors who don’t read German now rely on their browser’s translation, and the switch testers liked is gone. For a local shelter with no budget, search was the better use of the space.',
          },
          images: [],
        },
      ],
    },
    {
      type: 'testing',
      id: 'testing',
      label: 'Testing',
      title: 'What worked, and what didn’t',
      intro: ['Before launch, 10 people tested a clickable prototype in an online survey with three tasks: adopt Josie the cat, switch the language, and find a cat that had already been adopted. They described the site as warm, friendly and trustworthy.'],
      results: [
        { title: 'What worked', paras: ['10/10 rated their first impression positive or very positive.', 'All 10 found Josie and started the adoption easily (5 “very easy”, 5 “easy”), all 10 found their way around, and they’d recommend the site with 9 out of 10 on average.'] },
        { title: 'What didn’t', paras: ['3 of 10 said not every button or link worked: going back to all animals sometimes emptied the list, one animal page wouldn’t open, and the back-to-top paw didn’t respond. Testers also asked for clearer borders on the hero buttons and found the word for adopted animals unclear. One found the paw-print background distracting behind long text. Before launch, I fixed the broken links and gave the hero buttons a solid background colour, so they read clearly as buttons.'] },
      ],
      changedTitle: 'What I changed after testing',
      chips: [
        { title: 'Colours', text: 'Shelter’s green' },
        { title: 'Navigation', text: 'Fewer clicks to key pages' },
        { title: 'Search', text: 'Replaced the language switch' },
        { title: 'Logo', text: 'Kept for recognition' },
        { title: 'Content', text: 'Regrouped for a clearer flow' },
      ],
    },
    {
      type: 'beforeAfter',
      id: 'before-after',
      label: 'Before & after',
      title: 'The same shelter, a clearer website',
      intro: ['I’m proud that the shelter’s main purposes are now clear the moment the site opens. Three pages show how: the home page, the animals looking for a home, and a pet profile. Click any screenshot to see it larger.'],
      comparisons: [
        {
          title: 'Home page',
          summary: 'The adoption call to action and the animals now appear on the first screen.',
          tiles: [
            { src: A + 'Home-old.png', alt: 'Old home page: two navigation bars, three columns of news and notes', label: 'Before' },
            { src: A + 'Home-new.png', alt: 'New home page: one navigation, a welcome, two actions and the animals', label: 'After' },
            { src: A + 'Home-new-mobile.png', alt: 'New home page on a phone', label: 'Phone' },
          ],
          changes: [
            'Two navigation bars with 14 items became one short navbar and a search.',
            'A welcome, two clear actions and the animals on the first screen.',
            'On phones, one menu button and a single column.',
          ],
        },
        {
          title: 'Animals looking for a home',
          summary: 'From reading through stories to scanning faces.',
          tiles: [
            { src: A + 'Petstoadopt-old.png', alt: 'Old animals page: a long text list, one animal after another', label: 'Before' },
            { src: A + 'Petstoadopt-new.png', alt: 'New animals page: a photo grid with filters', label: 'After' },
            { src: A + 'Petstoadopt-new-mobile.png', alt: 'New animals page on a phone', label: 'Phone' },
          ],
          changes: [
            'A long text list became a grid of photos.',
            'Name, type and age at a glance, with filters for dogs and cats.',
            'Emergency cases in their own section.',
          ],
        },
        {
          title: 'Pet profile',
          summary: 'Everything you need to decide, then one step to apply.',
          tiles: [
            { src: A + 'petprofile-old.png', alt: 'Old pet profile: a long story with large photos stacked in between', label: 'Before' },
            { src: A + 'Petprofile-new.png', alt: 'New pet profile: photo, gallery, key facts as icons and the adoption form', label: 'After' },
            { src: A + 'Petprofile-new-mobile.png', alt: 'New pet profile on a phone', label: 'Phone' },
          ],
          changes: [
            'One main photo with a small gallery.',
            'Key facts as icons, then a shorter story.',
            '“Formular ausfüllen” opens the adoption form on the site.',
          ],
        },
      ],
    },
    {
      type: 'process',
      id: 'process',
      title: 'Process, at a glance',
      images: [
        { src: A + 'sketch1.webp', alt: 'Paper sketch of the home page', label: 'Paper sketch' },
        { src: A + 'tierheim-lofi1.png', alt: 'Lo-fi wireframes', label: 'Lo-fi wireframes' },
        { src: A + 'moodboardt.webp', alt: 'Moodboard', label: 'Moodboard' },
        { src: A + 'designsystemt.webp', alt: 'UI kit', label: 'UI kit' },
      ],
    },
    {
      type: 'reflection',
      id: 'reflection',
      label: 'Reflection',
      title: 'What I’d take into the next project',
      cards: [
        { title: 'I was my own biggest bias', text: 'As designer, developer, visitor and volunteer at once, I had to keep checking my ideas against what visitors said.' },
        { title: 'Watch people, don’t just ask them', text: 'My survey had tasks, but I only saw the answers. Next time I’ll run a few moderated sessions and watch where people hesitate.' },
        { title: 'Ask about the brand first', text: 'The shelter’s green came after testing and cost me some harmony. Next time I’ll ask about colours, logo and must-haves in the first meeting.' },
      ],
    },
  ],
}
