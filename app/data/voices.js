// Stimmen zu den Wettkämpfen, alle in dieser Reihenfolge unter „Was hängen bleibt“.
// Beim Wettkampf (`event`) steht die erste passende Stimme offen (oder die mit
// `lead`), alle weiteren lassen sich darunter ausklappen. Stimmen ohne Link wurden
// direkt an Stefan geschickt. `image` ist optional. `quote` und `source` sind HTML.
// Je sechs Stimmen ergeben eine Seite im Slider: pro Seite möglichst viele
// verschiedene Wettkämpfe mischen.

// Namen, wie sie in `source` stehen. Der Schlüssel (`event`) ist auch die id des
// Abschnitts auf der Seite, im Slider springt der Name dorthin.
export const eventNames = {
  "fire-trail-nesselwang": "Fire Trail Nesselwang",
  "muensterturmlauf-ulm": "Münsterturmlauf Ulm",
  "munich-sunrise": "Munich Sunrise",
  "eskalation-frankfurt": "Eskalation Frankfurt",
  "eskalation-essen": "Eskalation Essen",
  "schanzenlauf-oberstdorf": "Schanzenlauf Oberstdorf",
  "schachmatt-ulm": "Schachmatt Ulm",
};

export const voices = [
  // Seite 1
  {
    event: 'eskalation-frankfurt',
    quote: '„Ja bist du deppert 🙈“',
    source: 'Marcus (FF Taufkirchen/Vils) über Eskalation Frankfurt',
  },
  {
    event: 'schanzenlauf-oberstdorf',
    quote: '„Ich würde mal vorsichtig behaupten, das war <mark>einer der härtesten Treppenläufe</mark>, den die (Feuerwehrsport-) Welt zu bieten hat 🙈“',
    source: 'Alex (BF Bremen) über den Schanzenlauf Oberstdorf',
  },
  {
    event: 'fire-trail-nesselwang',
    image: '/images/stimmen/hagen.fire.jpg',
    alt: 'Profilbild @hagen.fire',
    logo: false,
    quote: '„Eine durchaus <mark class="special">gelungene Veranstaltung</mark> von Anfang bis Ende – vielen Dank, Stefan, für die Möglichkeit!“',
    source: '<a href="https://www.instagram.com/p/DQJjUUICKqr/">@hagen.fire</a> über den Fire Trail Nesselwang 2025',
  },
  {
    event: 'schachmatt-ulm',
    image: '/images/stimmen/e_langenhahn.jpg',
    alt: 'Profilbild @e_langenhahn',
    logo: false,
    quote: '„Ein absolut genialer Wettkampf mit einem <mark>unglaublich kreativen Konzept</mark>!“',
    source: '<a href="https://www.instagram.com/reel/DGOLJejsxPf/">@e_langenhahn</a> über Schachmatt Ulm 2025',
  },
  {
    event: 'muensterturmlauf-ulm',
    image: '/images/stimmen/logo-ff-oberboihingen.png',
    alt: 'Logo FF Oberboihingen',
    logo: true,
    quote: '„<mark>Besonders beeindruckend</mark>: Die Feuerwehrwertung wurde in voller Einsatzmontur und mit angeschlossenem Atemschutzgerät absolviert.“',
    source: '<a href="https://www.feuerwehr-oberboihingen.de/berichte-reader/muensterlauf-2026-in-ulm.html">FF Oberboihingen</a> über den Münsterturmlauf Ulm 2026',
  },
  {
    event: 'munich-sunrise',
    image: '/images/stimmen/feuerwehr_abtsgmuend.jpg',
    alt: 'Profilbild @feuerwehr_abtsgmuend',
    logo: false,
    quote: '„Ein großes Dankeschön an die Organisatoren für die <mark class="special">gelungene Veranstaltung</mark> […]“',
    source: '<a href="https://www.instagram.com/p/DbQ4I4oD5ve/">@feuerwehr_abtsgmuend</a> über Munich Sunrise 2026',
  },
  // Seite 2
  {
    event: 'schachmatt-ulm',
    lead: true,
    quote: '„Es tut schon weh, aber <mark>ist irgendwie geil</mark>.“',
    source: 'Lukas (BF Ulm) über Schachmatt Ulm',
  },
  {
    event: 'munich-sunrise',
    image: '/images/stimmen/towerfirefighter_freystadt.jpg',
    alt: 'Profilbild @towerfirefighter_freystadt',
    logo: false,
    quote: '„[…] mit einem beeindruckenden Blick über das morgendliche München belohnt – ein Moment, den wir <mark>so schnell nicht vergessen</mark> werden.“',
    source: '<a href="https://www.instagram.com/p/DbvTshdghUv/">@towerfirefighter_freystadt</a> über Munich Sunrise 2026',
  },
  {
    event: 'muensterturmlauf-ulm',
    image: '/images/stimmen/logo-lessentiel.png',
    alt: 'Logo L’essentiel',
    logo: true,
    quote: '„Feuerwehrmänner aus Luxemburg meistern <mark>außergewöhnliches Rennen</mark>“',
    source: '<a href="https://www.lessentiel.lu/de/story/deutschland-feuerwehrmaenner-aus-luxemburg-meistern-aussergewoehnliches-rennen-103570640">L’essentiel</a> (Luxemburg) über den Münsterturmlauf Ulm 2026',
  },
  {
    event: 'schanzenlauf-oberstdorf',
    image: '/images/stimmen/tfateamhamburg.jpg',
    alt: 'Profilbild @tfateamhamburg',
    logo: false,
    quote: '„Absolut sportliche Höchstleistung - <mark>klare Empfehlung</mark>!“',
    source: '<a href="https://www.instagram.com/p/CyxjjtTsrZC/">@tfateamhamburg</a> über den Schanzenlauf Oberstdorf 2023',
  },
  {
    event: 'schachmatt-ulm',
    quote: '„War eine <mark>echt coole Geschichte</mark> mit einer neuen Unbekannten ;-)“',
    source: 'Armin (Feuerwehr Rednitzhembach) über Schachmatt Ulm',
  },
  {
    event: 'munich-sunrise',
    lead: true,
    quote: '„Danke es war Mega schön heute! <mark>Genau meine Uhrzeit.</mark>“',
    source: 'Jasmin (FF Seukendorf) über Munich Sunrise',
  },
  // Seite 3
  {
    event: 'munich-sunrise',
    image: '/images/stimmen/logo-tiroler-tageszeitung.png',
    alt: 'Logo Tiroler Tageszeitung',
    logo: true,
    quote: '„Der Lauf über die Stiegen eines Münchner Hochhauses <mark>verlangte den Osttirolern alles ab</mark>.“',
    source: '<a href="https://www.tt.com/artikel/30939079/33-stockwerke-in-sechseinhalb-minuten-feuerwehr-hopfgarten-holt-stockerlplatz">Tiroler Tageszeitung</a> über Munich Sunrise 2026',
  },
  {
    event: 'schachmatt-ulm',
    image: '/images/stimmen/logo-feuerwehr-konstanz.png',
    alt: 'Logo Feuerwehr Konstanz',
    logo: true,
    quote: '„Der Schachmatt-Lauf ist nicht nur eine sportliche Herausforderung, sondern auch eine hervorragende Gelegenheit, <mark>Teamgeist und Durchhaltevermögen</mark> unter Beweis zu stellen.“',
    source: '<a href="https://feuerwehr.konstanz.de/Aktuelles/Meldungen/2026/Feuerwehr-Konstanz-beim-2-Schachmatt-Lauf-in-Ulm-/">Feuerwehr Konstanz</a> über Schachmatt Ulm 2026',
  },
  {
    event: 'eskalation-essen',
    quote: '„Das ist mal ne <mark>wilde Sache</mark> 🦾“',
    source: 'Manuel (BwF Laupheim) über Eskalation Essen',
  },
  {
    event: 'schanzenlauf-oberstdorf',
    image: '/images/stimmen/logo-feuerwehr-oberstdorf.png',
    alt: 'Logo Feuerwehr Oberstdorf',
    logo: true,
    quote: '„Der gezeigte Ehrgeiz der teilnehmenden Teams, machte die Premiere des ersten Schanzenlaufes zu einem <mark>großen Erfolg</mark>.“',
    source: '<a href="https://feuerwehr-oberstdorf.de/aktuelles/news/1-oberstdorfer-feuerwehr-schanzenlauf-voller-erfolg">Feuerwehr Oberstdorf</a> über den Schanzenlauf Oberstdorf 2023',
  },
  {
    event: 'schachmatt-ulm',
    image: '/images/stimmen/logo-feuerwehr-aitrach.png',
    alt: 'Logo Feuerwehr Aitrach',
    logo: true,
    quote: '„Ein großes Dankeschön gilt den Organisatoren für die <mark>hervorragende und erstmalige Durchführung</mark> des Events […]“',
    source: '<a href="https://www.feuerwehr-aitrach.de/nachrichten-leser/schachmatt-ulm.html">Feuerwehr Aitrach</a> über Schachmatt Ulm 2025',
  },
  {
    event: 'schanzenlauf-oberstdorf',
    image: '/images/stimmen/logo-brandwacht.png',
    alt: 'Logo Brandwacht',
    logo: true,
    quote: '„Ich habe <mark>großen Respekt</mark> vor den hervorragenden Leistungen […]“',
    source: 'Kreisbrandrat Michael Seger über den Schanzenlauf Oberstdorf 2023, in der <a href="/presse/brandwacht-6-2023-schanzenlauf.pdf">Brandwacht 6/2023</a>',
  },
];
