// GERMAN: Pentis case study, translated from en/pentis.js.
// Same structure, keys and image paths as the English file; only the text differs.
// Direct quotes from players stay in their original language.
// **Bold** marks lead words. Rendered by src/components/case-study/DecisionLed.jsx.
const A = '/assets/Pentis/'

export default {
  next: 'tierheim-helenenhof',
  hero: {
    meta: ['Eigenes Projekt', 'Veröffentlichtes Spiel', 'Echte Nutzer'],
    title: 'Pentis: Game UX und Release',
    intro: 'Ein Puzzlespiel mit fallenden Blöcken und einer treuen Community. Ich habe alles rund um das Spiel gestaltet und gebaut, damit Neulinge es in einer Minute verstehen und die Stammspieler ihr Spiel behalten.',
    cta: { label: 'Pentis auf itch.io spielen', href: 'https://grapefruit256.itch.io/pentis' },
    facts: [
      { label: 'Meine Rolle', value: 'UX/UI, Spielablauf, Lokalisierung, Python-Build' },
      { label: 'Wer was gemacht hat', value: 'Martin hat das Spiel entwickelt. Ich habe den Einstieg leicht gemacht.' },
      { label: 'Zeitraum', value: '6 Monate, von April 2026 bis zum Release 0.9' },
      { label: 'Tools', value: 'Figma, Python, Claude Code' },
    ],
    image: { src: A + 'pentis-hero.webp', alt: 'Hauptmenü von Pentis 0.9 auf einem Laptop, umgeben von Pentomino-Steinen' },
  },
  sections: [
    {
      type: 'summary',
      id: 'results',
      title: 'Ergebnisse zuerst.',
      second: 'Ein Spiel, das jetzt alle herunterladen und starten können.',
      stats: [
        { value: '0 Abstürze', text: 'beim ersten Start in den Tests von 0.9. Version 0.8.1 stürzte bei jeder Neuinstallation ab.' },
        { value: 'Erstes Release', text: 'Pentis 0.9 Beta: die erste öffentliche Version für macOS und Windows, in 3 Sprachen.', dark: true },
        { value: 'Wieder online', text: 'Die Downloads waren etwa ein Jahr lang pausiert. Mit 0.9 gibt es Pentis wieder zum Herunterladen.' },
      ],
    },
    {
      type: 'context',
      id: 'context',
      label: 'Kontext',
      title: 'Ein gutes Spiel, das Vorwissen voraussetzte',
      paras: [
        'Martin hat Pentis 2023 entwickelt, und auf itch.io und Discord ist eine kleine, ehrgeizige Community darum entstanden. Als ich dazukam, machte Version 0.8.1 Spaß, wenn man sie schon kannte. Eine Neuinstallation stürzte aber ab, bevor überhaupt ein Fenster erschien, und Highscores wurden nicht gespeichert.',
        'Zuerst habe ich behoben, was alle blockierte. Danach habe ich die Spielerfahrung übernommen, vom ersten Start bis zum letzten Punktestand.',
      ],
      side: {
        title: 'Zwei Spieler, die zufrieden bleiben sollen',
        paras: [
          '**Der Stammspieler** spielt auf Pro, jagt seinen Rekord und kennt jede Taste. Das Spiel darf für ihn nicht langsamer werden.',
          '**Die Neue** findet Pentis auf itch.io. Es sieht aus wie Tetris, warum verliert sie also ständig?',
        ],
        note: 'Proto-Personas aus meinem Audit, Martins Notizen und Fehlermeldungen aus der Community. Ein Spieler schrieb auf itch.io: „I can’t find how the controls can be changed.“',
      },
    },
    {
      type: 'content',
      id: 'research',
      label: 'Audit',
      title: 'Ich habe 0.8.1 gespielt, als wäre es mein erstes Mal',
      intro: ['Vom Download bis zum ersten Punktestand, ergänzt durch Martins Notizen und Fehlermeldungen aus der Community. Vier Probleme fielen auf:'],
      blocks: [
        {
          type: 'cards',
          cols: 4,
          items: [
            { title: 'Jeder Screen war anders', text: 'Gemischte Schriften, keine gemeinsame Fußzeile, ein Punktestand ohne Beschriftung.' },
            { title: 'Tasten überraschten', text: '„Back – ESC“ reagierte auch auf Enter. Dialoge sagten nur Yes/No.' },
            { title: 'Der Einstieg war unklar', text: 'Der Schwierigkeitsgrad war in den Optionen unter „Pentominoes“ versteckt.' },
            { title: 'Es fehlten Screens', text: 'Keine Hilfe, keine Tipps für das erste Spiel, keine Einstellungen für Sound oder Sprache.' },
          ],
        },
      ],
    },
    {
      type: 'decisions',
      id: 'decisions',
      label: 'Entscheidungen',
      title: 'Drei Entscheidungen, die 0.9 geprägt haben',
      items: [
        {
          title: 'Vier Aktionen im Hauptmenü',
          paras: [
            'Start, Scoreboard, Options, Quit. Benutzername und Schwierigkeitsgrad kommen erst dann, wenn sie gebraucht werden, alles andere liegt in den Optionen.',
          ],
          tradeoff: {
            title: 'Bewusster Kompromiss',
            text: 'Stammspieler brauchen jetzt einen Schritt mehr, um den Schwierigkeitsgrad zu ändern, weil er in den Optionen liegt. Dafür sehen Neulinge auf dem ersten Screen vier klare Möglichkeiten.',
          },
          images: [
            { src: A + 'start-before.webp', alt: 'Hauptmenü in 0.8.1', label: '0.8.1', fit: 'contain' },
            { src: A + 'start-after.webp', alt: 'Hauptmenü in 0.9', label: '0.9', fit: 'contain' },
          ],
          sitemap: { src: A + 'pentis-sitemap.webp', alt: 'Sitemap von Pentis 0.9: vier Aktionen im Hauptmenü, dazu Tasten für Hilfe und Zurück auf jedem Screen' },
        },
        {
          title: 'Eine Regel für Tasten, überall',
          paras: [
            'H öffnet die Hilfe und Esc führt zurück, auf jedem Screen. Jeder Screen reagiert nur auf die Tasten, die er zeigt, und Dialoge nutzen Verben (Quit, Reset, Resume) statt Yes/No.',
            'Stammspieler können jede Taste neu belegen, auch drei Tasten zum Drehen.',
          ],
          images: [
            { src: A + 'ns3.webp', alt: 'Hilfe-Screen mit echten Punktwerten und der Tastenbelegung des Spielers', label: 'Hilfe-Screen', fit: 'contain' },
          ],
        },
        {
          title: 'Die Identität behalten, aber einheitlich machen',
          paras: [
            'Die Spieler kannten Pentis an seinem Titel aus Blockbuchstaben, der lila Hervorhebung und der Arcade-Schrift. Das habe ich nicht neu gestaltet, sondern vereinheitlicht: eine Schriftskala, ein Hervorhebungsstil, eine Fußzeile, ein Weg zurück.',
          ],
          images: [
            { src: A + 'design-kit.webp', alt: 'Design-Kit von Pentis: Schrift, Hervorhebungsstil und Farben', label: 'Design-Kit', fit: 'contain' },
          ],
        },
      ],
    },
    {
      type: 'testing',
      id: 'testing',
      label: 'Tests',
      title: '5 Spieler, von Neulingen bis zu Stammspielern',
      intro: ['Ich habe ihnen beim Spielen von 0.9 zugesehen und automatische Tests für Dinge ergänzt, die unbemerkt scheitern: Punktestände speichern, Einstellungen lesen und Abstürze protokollieren.'],
      resultsGap: 'tight',
      results: [
        { title: 'Was funktioniert hat', paras: ['Die Spieler nannten die Menüs „polished, calm and easy to get into“. Und beim ersten Start gab es keine Abstürze.'] },
        { title: 'Was nicht funktioniert hat', paras: ['Die ersten Tests fanden Fehler beim Drehen und Fallenlassen der Steine, die ich behoben habe. Auch manche Sprachen passten nicht zur Schrift: Rumänische Buchstaben mit diakritischen Zeichen wurden nicht angezeigt. Deshalb nutzt jetzt jede Sprache eine Schrift, die alle ihre Buchstaben unterstützt.'] },
      ],
      changedTitle: 'Was ich geändert habe',
      chips: [
        { title: 'Dialoge', text: 'Verben statt Yes/No' },
        { title: 'Hilfe', text: 'Echte Punktwerte' },
        { title: 'Tasten', text: 'Nur die angezeigten' },
        { title: 'Sound', text: 'Musik standardmäßig aus' },
        { title: 'Zufallsgenerator', text: 'Kein Stein zweimal hintereinander' },
        { title: 'Übungsmodus', text: 'Erklärt nicht gespeicherte Punkte' },
        { title: 'Sprachen', text: 'Jede in ihrer eigenen Schrift' },
      ],
    },
    {
      type: 'beforeAfter',
      id: 'before-after',
      label: 'Vorher & nachher',
      title: '0.8.1 und 0.9 im Vergleich',
      groups: [
        {
          tiles: [
            { src: A + 'options-before.webp', alt: 'Optionen in 0.8.1', label: '0.8.1', fit: 'contain' },
            { src: A + 'options-after.webp', alt: 'Optionen in 0.9', label: '0.9', fit: 'contain' },
          ],
          text: '**Optionen:** alles, was man einstellen kann, an einem Ort.',
        },
        {
          tiles: [
            { src: A + 'game-before.webp', alt: 'Spielscreen in 0.8.1', label: '0.8.1', fit: 'contain' },
            { src: A + 'game-after.webp', alt: 'Spielscreen in 0.9', label: '0.9', fit: 'contain' },
          ],
          text: '**Spielscreen:** eine Schrift, klare Beschriftungen.',
        },
        {
          heading: 'Neue Screens, die die Fragen von Neulingen beantworten',
          tiles: [
            { src: A + 'ns1.webp', alt: 'Steuerungs-Screen: jede Taste lässt sich neu belegen', label: 'Steuerung', fit: 'contain' },
            { src: A + 'ns5.webp', alt: 'Dialog: Name bereits vergeben', label: 'Name vergeben', fit: 'contain' },
          ],
          text: '**Steuerung:** jede Taste lässt sich neu belegen. **Name vergeben:** Punktestände landen beim richtigen Spieler. **Menüstruktur:** Hilfe, Sprachen und About sind neu.',
        },
      ],
    },
    {
      type: 'reflection',
      id: 'reflection',
      label: 'Rückblick',
      title: 'Was ich ins nächste Projekt mitnehme',
      cards: [
        { title: 'Mir fehlte der frische Blick', text: 'Nach Monaten mit Pentis kannte ich jede Taste auswendig. Deshalb habe ich mich immer wieder gefragt: Wäre das für jemanden klar, der das Spiel zum ersten Mal öffnet?' },
        { title: 'Die KI schrieb Code, ich traf die Entscheidungen', text: 'Claude Code hat die Arbeit am Python-Code beschleunigt, aber nur umgesetzt, was ich beschrieben habe. Die Designentscheidungen, die Tests und das letzte Wort lagen bei mir.' },
        { title: 'Als Nächstes: das Spiel selbst', text: 'Spieler wünschten sich eine Vorschau auf den nächsten Stein, einen Hard Drop und ein ruhigeres Tempo. Jetzt, wo die Menüs klar sind, ist das Spiel selbst der nächste Schritt.' },
      ],
    },
  ],
}
