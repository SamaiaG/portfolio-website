// GERMAN: Side By Side case study, translated from en/side-by-side.js.
// Same structure, keys and image paths as the English file; only the text differs.
// The app's own UI names (Home, Connect, Events, Profile, Relief, Explore, Sido)
// stay English, because the app is in English. Direct tester quotes stay in English.
// **Bold** marks lead words. Rendered by src/components/case-study/DecisionLed.jsx.
const A = '/assets/SideBySideRedesign/'

export default {
  next: 'pentis',
  hero: {
    meta: ['Eigenes Konzept', 'Mobile App', 'Redesign meines ersten Projekts'],
    title: 'Redesign der App Side By Side',
    intro: 'Eine App, die Menschen nach einem Umzug in ein neues Land hilft, sich weniger allein zu fühlen und die richtige Unterstützung zu finden. Ich habe meine eigene erste Version neu aufgebaut, diesmal mit Recherche hinter jeder Entscheidung.',
    cta: { label: 'Prototyp ausprobieren', href: 'https://www.figma.com/proto/X0CtYOMRXwbqSdfP5wz6uF/SideBySide-redesign?node-id=178-228&starting-point-node-id=178%3A228' },
    facts: [
      { label: 'Meine Rolle', value: 'Recherche, UX/UI-Design, Designsystem' },
      { label: 'Zeitraum', value: '6 bis 8 Wochen' },
      { label: 'Art', value: 'Eigenes Konzept, nicht veröffentlicht' },
      { label: 'Ergebnis', value: 'Klickbarer Prototyp, 54 Screens' },
    ],
    image: { src: A + 'sbs-hero.png', alt: 'Screens von Side By Side auf drei Smartphones' },
  },
  sections: [
    {
      type: 'context',
      id: 'context',
      label: 'Warum eine zweite Runde',
      title: 'Meine erste Version fragte nach dem Befinden und ignorierte dann die Antwort',
      paras: [
        'Ich habe Side By Side früh in meiner UX-Ausbildung gestaltet. Die App wirkte freundlich, hielt aber nicht zusammen: ein Stimmungs-Check-in ohne Wirkung, Hilfe versteckt in einem Unterreiter und Screens, die jeweils für sich standen.',
        'Also habe ich die Idee und die Illustrationen behalten, den Rest analysiert und die App von der Recherche an neu gestaltet, mit Deutschland als erstem Kontext.',
      ],
      side: {
        title: 'Die Frage hinter dem Design',
        paras: [
          'Wie können wir Menschen, die gerade umgezogen sind, helfen, sich weniger allein zu fühlen und die richtige Unterstützung zu finden, ohne dass sie danach suchen müssen?',
        ],
      },
    },
    {
      type: 'content',
      id: 'research',
      label: 'Recherche',
      title: 'Was mir 18 Menschen nach einem Umzug erzählt haben',
      intro: ['Eine heuristische Analyse meiner ersten Version (23 Befunde, davon 9 kritisch) und eine Umfrage mit 18 Menschen, die umgezogen sind. Die Stichprobe ist klein und jung, deshalb habe ich die Ergebnisse als starke Signale behandelt.'],
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '83 %', text: 'fühlten sich einsam. Verbindung ist das Kernproblem, keine Nebenfunktion.' },
            { value: '78 %', text: 'wünschten sich vor allem professionelle Beratung. Meine erste Version hatte sie in einem Unterreiter versteckt.' },
            { value: '4,6/5', text: 'für die Bedeutung von Privatsphäre. Ohne Vertrauen öffnet sich niemand und niemand tritt einem Chat bei.' },
          ],
        },
        {
          type: 'cards',
          cols: 1,
          items: [
            { title: 'Niemand verbindet alle drei', text: 'Headspace deckt Emotionen ab, InterNations die Community, Ankommen praktische Infos. Keine dieser Apps ist für das ganze Erlebnis eines Umzugs gemacht, und genau dort setzt Side By Side an.' },
          ],
        },
        {
          type: 'cards',
          cols: 3,
          heading: 'Gestaltet für drei Phasen eines Umzugs',
          items: [
            { title: 'Gerade angekommen (0–6 Monate)', text: 'Papierkram, Einsamkeit am Abend.' },
            { title: 'Beim Einleben (1–3 Jahre)', text: 'Sucht Kontakt zu Einheimischen, nicht nur zu Expats.' },
            { title: 'Angekommen (4+ Jahre)', text: 'Möchte Neuankömmlingen helfen.' },
          ],
        },
      ],
    },
    {
      type: 'decisions',
      id: 'decisions',
      label: 'Entscheidungen',
      title: 'Drei Entscheidungen, die das Redesign geprägt haben',
      items: [
        {
          title: 'Sido: Begleitung auf jedem Screen',
          paras: [
            '**Problem:** Der Stimmungs-Check-in führte ins Leere.',
            '**Entscheidung:** Sido macht aus „Wie geht es dir?“ einen nächsten Schritt: eine Atemübung, einen Chatroom, ein Event oder eine Fachperson.',
            '**Grenzen, die ich gesetzt habe:** Sido sagt immer, dass hier eine KI spricht, gibt nie medizinischen oder rechtlichen Rat und übergibt an einen Menschen, wenn es jemandem schlechter geht.',
          ],
          images: [
            { src: A + 'meet-sido.png', alt: 'Meet Sido: Einführungsscreen und Stimmungs-Check-in, der zu einem nächsten Schritt führt', label: 'Meet Sido', fit: 'contain' },
          ],
        },
        {
          title: 'Vier Tabs, Hilfe zwei Taps von Home entfernt',
          paras: [
            'Aus fünf Tabs wurden vier: Home, Connect, Events, Profile. Jeden Weg habe ich an einem Moment geprüft: Yara, um 23 Uhr, nach einem schlechten Tag. Fachleute sind nie mehr als zwei Taps entfernt, und jede Beschriftung ist für Menschen geschrieben, deren Muttersprache eine andere ist.',
            'Relief und Explore habe ich aus der Navigation genommen und Home ergänzt. Als Tab wirkte Relief wie die Hauptfunktion der App. Eigentlich ist es eine Unterstützung, während Menschen an einem neuen Ort ankommen. Deshalb liegt Relief jetzt auf Home, und Sido öffnet es, wenn jemand es braucht. Explore hatte keinen klaren Zweck, also ist es weggefallen. Der Preis: Wer Relief direkt sucht, braucht einen Tap mehr.',
          ],
          images: [],
          sitemap: { src: A + 'sidebyside-sitemap.webp', alt: 'Sitemap des Redesigns: vier Tabs mit Relief in Home, Einstiegsabläufe, Sido auf jedem Tab und Systemzustände; gestrichelte Screens sind für die nächste Iteration geplant' },
        },
        {
          title: 'Farbe mit Bedeutung',
          paras: [
            'Die erste Version war dunkelblau und schwer. Ich habe die Illustrationen und das warme Orange behalten, bin zu einem warmen weißen Hintergrund gewechselt und habe den Farben Aufgaben gegeben: Terrakotta für die Hauptaktion, Lila nur für Sido, Salbeigrün nur für beruhigende Inhalte.',
          ],
          images: [
            { src: A + 'sbs-designsystem.png', alt: 'Designsystem von Side By Side: Schrift, Farben und Komponenten', label: 'Designsystem', fit: 'contain' },
          ],
        },
      ],
    },
    {
      type: 'testing',
      id: 'testing',
      label: 'Tests',
      title: 'Alle sind ans Ziel gekommen. Nicht alle haben Sido verstanden.',
      intro: ['5 Menschen, die im Ausland gelebt haben, haben in einer unmoderierten Umfrage drei Aufgaben gelöst: zur Ruhe kommen, jemanden kennenlernen oder einem Gespräch beitreten, und ein Event finden und speichern.'],
      results: [
        { value: '3,4/5', text: 'dafür, wie klar Sidos Zweck war. Zwei Testpersonen waren unsicher, wofür Sido da ist. Deshalb stellt sich Sido jetzt beim ersten Auftauchen mit einem Satz vor.' },
        { title: 'Was gut lief', paras: ['Alle 15 Aufgaben wurden gelöst, und die Testpersonen bewerteten ihre Sicherheit hoch. Das sind Selbsteinschätzungen von 5 Personen, deshalb lese ich sie als „nichts hat jemanden aufgehalten“ und nicht als Beweis.', '„A calming friend is always happy you are there, even with a problem.“'] },
      ],
      changedTitle: 'Was ich nach den Tests geändert habe',
      chips: [
        { title: 'Ein Herz', text: 'Aus zwei Speichern-Icons wurde eines' },
        { title: 'Übung verlassen', text: '„Dein Fortschritt wird nicht gespeichert“' },
        { title: 'Reaktionen auf die Stimmung', text: 'Jede Stimmung führt zu einem nächsten Schritt' },
        { title: 'Sido vorstellen', text: 'Ein Satz beim ersten Mal' },
      ],
    },
    {
      type: 'beforeAfter',
      id: 'before-after',
      label: 'Vorher & nachher',
      title: 'Erste Runde, zweite Runde',
      groups: [
        {
          tiles: [
            { src: A + 'sbs1b.png', alt: 'Alter Willkommensscreen', label: 'v1', kind: 'phone' },
            { src: A + 'sbs1a.png', alt: 'Neuer Willkommensscreen', label: 'v2', kind: 'phone' },
          ],
          lead: 'Erster Start',
          text: 'Aus vier Tabs über der Begrüßung wurden eine Zeile und ein klarer Einstieg.',
        },
        {
          tiles: [
            { src: A + 'sbs2b.png', alt: 'Alter Explore-Screen', label: 'v1', kind: 'phone' },
            { src: A + 'sbs2a.png', alt: 'Neuer Home-Screen', label: 'v2', kind: 'phone' },
          ],
          lead: 'Home',
          text: 'Aus einem langen Feed wurden eine Begrüßung, eine Frage, ein Tipp.',
        },
        {
          tiles: [
            { src: A + 'sbs3b.png', alt: 'Alter Atemübungs-Screen', label: 'v1', kind: 'phone' },
            { src: A + 'sbs3a.png', alt: 'Neuer Atemübungs-Screen', label: 'v2', kind: 'phone' },
          ],
          lead: 'Relief',
          text: 'Die Übung füllt jetzt den ganzen Screen. Die Auswahl passiert vorher.',
        },
        {
          tiles: [
            { src: A + 'sbs4b.png', alt: 'Alter Connect-Screen', label: 'v1', kind: 'phone' },
            { src: A + 'sbs4a.png', alt: 'Neuer Connect-Screen', label: 'v2', kind: 'phone' },
          ],
          lead: 'Connect',
          text: 'Aus einem langen Screen wurden zwei klare Wege: Community und Support.',
        },
      ],
      note: 'In jedem Paar ist v1 meine erste Version und v2 das Redesign.',
      // the four flow videos, unchanged (as before, from projects.<lang>.json)
      flows: true,
    },
    {
      type: 'process',
      id: 'process',
      title: 'Der Prozess auf einen Blick',
      images: [
        { src: A + 'lofi1.png', alt: 'Lo-Fi-Wireframes', label: 'Lo-Fi-Wireframes' },
        { src: A + 'sbs-lofi1.png', alt: 'Abläufe für Connect und Events', label: 'Abläufe für Connect und Events' },
        { src: A + 'sbs-designsystem.png', alt: 'Designsystem', label: 'Designsystem' },
      ],
    },
    {
      type: 'reflection',
      id: 'reflection',
      label: 'Rückblick',
      title: 'Was ich ins nächste Projekt mitnehme',
      cards: [
        { title: 'Erst Recherche, dann Pixel', text: 'Weil Recherche und Designsystem zuerst kamen, ging jede spätere Entscheidung schneller und wurde einheitlicher.' },
        { title: 'Der ruhigste Screen hilft am meisten', text: 'Für jemanden in einem schweren Moment bedeutete weniger auf dem Screen mehr Raum zum Durchatmen.' },
        { title: 'Als Nächstes: mit Menschen sprechen', text: 'Interviews mit Menschen in jeder Phase des Umzugs, um zu verstehen, warum sie sich allein fühlen und was Sido klarer machen würde. Danach ein Screen für Notfallhilfe und eine Prüfung der Barrierefreiheit.' },
      ],
    },
  ],
}
