// GERMAN: Tierheim Helenenhof case study, translated from en/tierheim-helenenhof.js.
// Same structure, keys and image paths as the English file; only the text differs.
// Direct quotes from testers stay in their original language (the survey was in English).
// **Bold** marks lead words. Rendered by src/components/case-study/DecisionLed.jsx.
const A = '/assets/TierheimHelenenhof/'

export default {
  next: 'side-by-side',
  hero: {
    meta: ['Ehrenamtliches Projekt', 'Website-Relaunch', 'Live'],
    title: 'Website-Relaunch für das Tierheim Helenenhof',
    intro: 'Ich habe die Website eines ehrenamtlich geführten Tierheims in Hürth neu gestaltet und gebaut, damit Menschen auf jedem Gerät ein Tier finden, die Adoption verstehen und sehen, wie sie helfen können.',
    cta: { label: 'Zur Live-Website', href: 'https://www.tierheim-huerth.de/' },
    facts: [
      { label: 'Meine Rolle', value: 'UX/UI-Design, Recherche, Umsetzung in Webflow' },
      { label: 'Zeitraum', value: '6 Monate, live seit August 2026' },
      { label: 'Team', value: 'Nur ich, mit dem Team des Tierheims als Feedbackgeber' },
    ],
    image: { src: A + 'th-hero.webp', alt: 'Die neue Website des Tierheims Helenenhof auf einem Laptop und einem Smartphone' },
  },
  sections: [
    {
      type: 'summary',
      id: 'at-a-glance',
      title: 'Auf einen Blick.',
      second: 'Was nicht funktionierte, wie ich entschieden habe und was sich geändert hat.',
      cards: [
        { label: 'Das Problem', text: 'Keine mobile Version, zwei Navigationsleisten mit 14 Punkten, und Infos zu Adoption und Ehrenamt, die niemand fand.' },
        { label: 'Wichtigste Entscheidung', text: 'Eine Navigation rund um die drei Gründe, warum Menschen die Seite besuchen: die Tiere, die Adoption und das Helfen.' },
        { label: 'Umgesetzt', text: 'Eine responsive Webflow-Website, die das Team des Tierheims selbst pflegt.' },
        { label: 'Ergebnis', text: 'Live seit August 2026 und vom Team des Tierheims selbst gepflegt. Im Test fanden alle 10 Personen heraus, wie die Adoption funktioniert, und würden die Website im Schnitt mit 9 von 10 weiterempfehlen.', dark: true },
      ],
    },
    {
      type: 'context',
      id: 'context',
      label: 'Kontext',
      title: 'Ein Tierheim, vor Ort herzlich und online kühl',
      paras: [
        'Ich helfe ehrenamtlich im Katzenbereich des Tierheims und hatte selbst immer wieder Mühe mit der Website: ein veraltetes Layout, eine verwirrende Struktur und keine mobile Version. Also habe ich angeboten, sie neu zu gestalten, und sie von der Recherche bis zur Live-Website begleitet.',
        'Das Ziel: Besucherinnen und Besucher sollen die Tiere schnell kennenlernen, die Adoption verstehen und sehen, wie sie helfen können.',
        'Der Zeitpunkt passte: Das Tierheim brauchte aus organisatorischen Gründen ohnehin eine neue Website.',
      ],
      side: {
        title: 'Rahmenbedingungen, die das Design geprägt haben',
        list: [
          '**Kein Budget, keine Entwickler.** Ich habe die Website selbst gestaltet und gebaut.',
          '**Das Team muss sie pflegen können.** Ehrenamtliche tragen jede Woche neue Tiere ein, deshalb habe ich mich für das CMS von Webflow statt für eigenen Code entschieden.',
          '**Die Identität des Tierheims bleibt.** Logo und Grün blieben, und das hat meinen ersten Entwurf verändert (Entscheidung 2).',
          '**Ich war auch Nutzerin.** Als Ehrenamtliche musste ich meine eigenen Gewohnheiten von den Bedürfnissen der Besucher trennen.',
        ],
      },
    },
    {
      type: 'content',
      id: 'research',
      label: 'Recherche',
      title: 'Was Besucherinnen und Besucher mir erzählt haben',
      intro: ['Ich habe 10 Personen zur alten Website befragt. Die Stichprobe ist klein, deshalb habe ich die Ergebnisse als Richtung genutzt, nicht als Beweis. Vier Themen kamen auf:'],
      blocks: [
        {
          type: 'cards',
          cols: 4,
          items: [
            { title: 'Sie kommen wegen der Tiere', text: 'Die Tierprofile schaffen die erste Bindung. 5 von 10 kamen, um ein Tier zu adoptieren.' },
            { title: 'Helfen ist versteckt', text: 'Infos zu Ehrenamt und Mitgliedschaft waren schwer zu finden.' },
            { title: 'Lücken kosten Vertrauen', text: 'Fehlende Fotos und ein uneinheitliches Layout wirkten unzuverlässig.' },
            { title: 'Die Wärme fehlt', text: 'Die Startseite wirkte flach, ganz anders als das Tierheim selbst.' },
          ],
        },
        {
          type: 'cards',
          cols: 2,
          items: [
            { title: 'Die Adoptierenden', text: 'Möchten ein Tier finden, das zu ihrem Zuhause passt, und die Adoption verstehen, oft am Smartphone. Im Test wünschte sich jemand einen Filter nach „age, breed size, gender“.' },
            { title: 'Die Helfenden', text: 'Möchten sich ehrenamtlich engagieren, spenden oder Mitglied werden und sich mit dem Tierheim verbunden fühlen. Eine Person schrieb im Test: „I’d love to read the founder’s story of creating this safe space for animals.“' },
          ],
        },
      ],
    },
    {
      type: 'decisions',
      id: 'decisions',
      label: 'Entscheidungen',
      title: 'Drei Entscheidungen, die die Website geprägt haben',
      items: [
        {
          title: 'Eine Navigation, aufgebaut nach den Gründen für einen Besuch',
          paras: [
            '**Problem:** zwei Navigationsleisten mit 14 Punkten, und das, weswegen Menschen kamen, war darin vergraben.',
            '**Optionen:** beide Leisten aufräumen oder die Struktur auf Basis der Recherche neu aufbauen.',
            '**Warum ich mir sicher war:** Die beiden Leisten wiederholten sich. Home stand zweimal da, manche Punkte führten zu denselben Informationen, und andere waren nur Abkürzungen oder gehörten nicht ins Hauptmenü, etwa Schutzgebühren und Öffnungszeiten. Ich habe jeden Punkt den drei Besuchsgründen zugeordnet und nur behalten, was einem davon dient. Im Test fanden sich alle 10 Personen zurecht.',
            '**Entscheidung:** eine kurze Navigationsleiste und eine Suche, gegliedert nach Tieren, Adoption und Helfen.',
          ],
          images: [],
          sitemap: { src: A + 'tierheim-sitemap.webp', alt: 'Sitemap der neuen Website: eine Navigation mit Home und vier Bereichen, dazu Suche und ein schwebender Kontakt-Button' },
        },
        {
          title: 'Von meinem Orange zum Grün des Tierheims',
          paras: [
            'Mein erster Entwurf nutzte ein warmes Orange, und das Tierheim hat ihn freigegeben. Nach den Tests wünschte es sich sein eigenes Grün, damit man es wiedererkennt. Dabei ging etwas von der Harmonie meiner ersten Farbpalette verloren, die Wärme blieb aber: der weiche Hintergrund, die runden Formen und die ganze Atmosphäre. Mit dem Grün kamen zwei weitere Änderungen: eine kürzere Navigationsleiste, aus deren Hauptmenü Karriere verschwand, und ein schwebender Kontakt-Button, damit man von jeder Seite aus anrufen oder schreiben kann.',
          ],
          images: [
            { src: A + 'tierheimV1.webp', alt: 'Erste Richtung in Orange', label: 'Erste Version, Orange', fit: 'contain' },
            { src: A + 'tierheimV2.webp', alt: 'Finale Richtung im Grün des Tierheims', label: 'Umgesetzt, Grün', fit: 'contain' },
          ],
          imagesBelow: true,
        },
        {
          title: 'Eine Suche statt einer Sprachauswahl',
          paras: [
            'Mein erster Entwurf hatte eine Sprachauswahl, und die Testpersonen fanden sie leicht. Vor dem Launch habe ich sie durch eine Suche ersetzt, damit man direkt zu einem Tier oder einem Thema springen kann. Das Tierheim ist lokal: Wer adoptiert oder mithilft, wohnt nah genug, um vorbeizukommen. Ein Übersetzungs-Plugin hätte außerdem Geld gekostet, das das Tierheim nicht hat.',
          ],
          tradeoff: {
            title: 'Bewusster Kompromiss',
            text: 'Wer kein Deutsch liest, nutzt jetzt die Übersetzung des Browsers, und die Sprachauswahl, die den Testpersonen gefiel, ist weg. Für ein lokales Tierheim ohne Budget war die Suche der bessere Einsatz des Platzes.',
          },
          images: [],
        },
      ],
    },
    {
      type: 'testing',
      id: 'testing',
      label: 'Tests',
      title: 'Was funktioniert hat und was nicht',
      intro: ['Vor dem Launch haben 10 Personen einen klickbaren Prototyp in einer Online-Umfrage mit drei Aufgaben getestet: die Katze Josie adoptieren, die Sprache wechseln und eine bereits vermittelte Katze finden. Sie beschrieben die Website als warm, freundlich und vertrauenswürdig.'],
      results: [
        { title: 'Was funktioniert hat', paras: ['10 von 10 bewerteten ihren ersten Eindruck als positiv oder sehr positiv.', 'Alle 10 fanden Josie und starteten die Adoption problemlos (5 „sehr einfach“, 5 „einfach“), alle 10 fanden sich zurecht, und sie würden die Website im Schnitt mit 9 von 10 weiterempfehlen.'] },
        { title: 'Was nicht funktioniert hat', paras: ['3 von 10 gaben an, dass nicht jeder Button oder Link funktionierte: Zurück zu allen Tieren leerte manchmal die Liste, ein Tierprofil ließ sich nicht öffnen, und die Pfote für „nach oben“ reagierte nicht. Außerdem wünschten sich die Testpersonen deutlichere Rahmen für die Buttons im Hero und fanden das Wort für vermittelte Tiere unklar. Eine Person fand den Hintergrund mit Pfotenabdrücken hinter langen Texten störend. Vor dem Launch habe ich die defekten Links repariert und den Hero-Buttons eine volle Hintergrundfarbe gegeben, damit sie klar als Buttons erkennbar sind.'] },
      ],
      changedTitle: 'Was ich nach den Tests geändert habe',
      chips: [
        { title: 'Farben', text: 'Das Grün des Tierheims' },
        { title: 'Navigation', text: 'Weniger Klicks zu wichtigen Seiten' },
        { title: 'Suche', text: 'Ersetzt die Sprachauswahl' },
        { title: 'Logo', text: 'Bleibt, für die Wiedererkennung' },
        { title: 'Inhalte', text: 'Neu gruppiert, für einen klareren Ablauf' },
      ],
    },
    {
      type: 'beforeAfter',
      id: 'before-after',
      label: 'Vorher & nachher',
      title: 'Dasselbe Tierheim, eine klarere Website',
      intro: ['Ich bin stolz darauf, dass die wichtigsten Anliegen des Tierheims jetzt sofort klar sind, wenn sich die Website öffnet. Drei Seiten zeigen, wie: die Startseite, die Tiere, die ein Zuhause suchen, und ein Tierprofil. Ein Klick auf einen Screenshot vergrößert ihn.'],
      comparisons: [
        {
          title: 'Startseite',
          summary: 'Der Aufruf zur Adoption und die Tiere sind jetzt auf dem ersten Screen.',
          tiles: [
            { src: A + 'Home-old.webp', alt: 'Alte Startseite: zwei Navigationsleisten, drei Spalten mit Neuigkeiten und Hinweisen', label: 'Vorher' },
            { src: A + 'Home-new.webp', alt: 'Neue Startseite: eine Navigation, eine Begrüßung, zwei Aktionen und die Tiere', label: 'Nachher' },
            { src: A + 'Home-new-mobile.webp', alt: 'Neue Startseite auf dem Smartphone', label: 'Smartphone' },
          ],
          changes: [
            'Aus zwei Navigationsleisten mit 14 Punkten wurden eine kurze Leiste und eine Suche.',
            'Eine Begrüßung, zwei klare Aktionen und die Tiere auf dem ersten Screen.',
            'Auf dem Smartphone ein Menü-Button und eine einzige Spalte.',
          ],
        },
        {
          title: 'Tiere, die ein Zuhause suchen',
          summary: 'Statt Geschichten durchzulesen, sieht man jetzt Gesichter auf einen Blick.',
          tiles: [
            { src: A + 'Petstoadopt-old.webp', alt: 'Alte Tierseite: eine lange Textliste, ein Tier nach dem anderen', label: 'Vorher' },
            { src: A + 'Petstoadopt-new.webp', alt: 'Neue Tierseite: ein Fotoraster mit Filtern', label: 'Nachher' },
            { src: A + 'Petstoadopt-new-mobile.webp', alt: 'Neue Tierseite auf dem Smartphone', label: 'Smartphone' },
          ],
          changes: [
            'Aus einer langen Textliste wurde ein Raster aus Fotos.',
            'Name, Tierart und Alter auf einen Blick, mit Filtern für Hunde und Katzen.',
            'Notfälle in einem eigenen Bereich.',
          ],
        },
        {
          title: 'Tierprofil',
          summary: 'Alles, was man für die Entscheidung braucht, und dann ein Schritt zur Anfrage.',
          tiles: [
            { src: A + 'petprofile-old.webp', alt: 'Altes Tierprofil: eine lange Geschichte mit großen Fotos dazwischen', label: 'Vorher' },
            { src: A + 'Petprofile-new.webp', alt: 'Neues Tierprofil: Foto, Galerie, wichtige Fakten als Icons und das Adoptionsformular', label: 'Nachher' },
            { src: A + 'Petprofile-new-mobile.webp', alt: 'Neues Tierprofil auf dem Smartphone', label: 'Smartphone' },
          ],
          changes: [
            'Ein Hauptfoto mit einer kleinen Galerie.',
            'Die wichtigsten Fakten als Icons, danach eine kürzere Geschichte.',
            '„Formular ausfüllen“ öffnet das Adoptionsformular direkt auf der Website.',
          ],
        },
      ],
    },
    {
      type: 'process',
      id: 'process',
      title: 'Der Prozess auf einen Blick',
      images: [
        { src: A + 'sketch1.webp', alt: 'Papierskizze der Startseite', label: 'Papierskizze' },
        { src: A + 'tierheim-lofi1.webp', alt: 'Lo-Fi-Wireframes', label: 'Lo-Fi-Wireframes' },
        { src: A + 'moodboardt.webp', alt: 'Moodboard', label: 'Moodboard' },
        { src: A + 'designsystemt.webp', alt: 'UI-Kit', label: 'UI-Kit' },
      ],
    },
    {
      type: 'reflection',
      id: 'reflection',
      label: 'Rückblick',
      title: 'Was ich ins nächste Projekt mitnehme',
      cards: [
        { title: 'Mein größter Bias war ich selbst', text: 'Als Designerin, Entwicklerin, Besucherin und Ehrenamtliche zugleich musste ich meine Ideen immer wieder an dem messen, was die Besucher gesagt hatten.' },
        { title: 'Beobachten, nicht nur fragen', text: 'Meine Umfrage hatte Aufgaben, aber ich sah nur die Antworten. Beim nächsten Mal mache ich ein paar moderierte Sessions und beobachte, wo Menschen zögern.' },
        { title: 'Zuerst nach der Marke fragen', text: 'Das Grün des Tierheims kam erst nach den Tests und hat mich etwas Harmonie gekostet. Beim nächsten Mal frage ich schon im ersten Gespräch nach Farben, Logo und festen Vorgaben.' },
      ],
    },
  ],
}
