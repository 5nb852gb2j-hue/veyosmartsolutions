export type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Realisation = {
  slug: string;
  path?: string;
  cardTitle?: string;
  cardLocation?: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  location?: string;
  service: { href: string; label: string };
  contactLabel: string;
  cases: {
    title: string;
    description: string;
    products: string[];
    photos: Photo[];
  }[];
};

const photo = (
  folder: string, file: string, alt: string, caption: string,
  width = 1200, height = 1600,
): Photo => ({
  src: `/images/projects/${folder}/${file}.webp`,
  alt, caption, width, height,
});

const eufy = "eufy-videodeurbellen";
const bold = "bold-deursloten";
const tado = "tado-verwarming";
const sonos = "sonos-oostende";

export const realisations: Realisation[] = [
  {
    slug: eufy,
    path: "/projects/smart-doorbell/",
    cardTitle: "Slimme videodeurbellen – Ring & Eufy",
    cardLocation: "West- & Oost-Vlaanderen",
    title: "Eufy videodeurbellen met smart display",
    seoTitle: "Eufy videodeurbellen in Loppem & Brugge",
    description: "Bekijk twee afgewerkte Eufy C31-deurbelprojecten in Loppem en Sint-Kruis, met een E10 Smart Display en een oplossing afgestemd op de bestaande woning.",
    category: "Slimme toegang",
    location: "Loppem & Sint-Kruis (Brugge)",
    service: { href: "/projects/smart-doorbell/", label: "Meer over slimme videodeurbellen" },
    contactLabel: "Vraag advies over een videodeurbel",
    cases: [
      {
        title: "Slimme deurbel in Loppem",
        description: "Bij deze woning werd gekozen voor een bekabelde Eufy C31, gecombineerd met een E10 Smart Display en een gong. Zo kan de bewoner zowel binnenshuis als via de smartphone meldingen van de voordeur ontvangen.",
        products: ["Eufy Video Doorbell C31", "Eufy E10 Smart Display", "Eufy Chime"],
        photos: [
          photo(eufy, "eufy-c31-loppem", "Afgewerkte zwarte Eufy C31 videodeurbel naast de voordeur in Loppem", "Eufy C31 aan de voordeur."),
        ],
      },
      {
        title: "Videodeurbel en binnenscherm in Sint-Kruis",
        description: "Bij deze woning in Brugge werd dezelfde combinatie gekozen. De bestaande elektrische installatie vroeg extra aandacht: een samenwerkende elektricien verzorgde de nodige aanpassing van de voeding. Het binnenscherm heeft een vaste plaats in de woning.",
        products: ["Eufy Video Doorbell C31", "Eufy E10 Smart Display", "Eufy Chime"],
        photos: [
          photo(eufy, "eufy-c31-sint-kruis", "Afgewerkte Eufy C31 videodeurbel op een bakstenen gevel in Sint-Kruis", "De afgewerkte videodeurbel."),
          photo(eufy, "eufy-e10-display-sint-kruis", "Eufy E10 Smart Display op een meubel in de woning", "Smart Display met meldingen van de voordeur."),
        ],
      },
    ],
  },
  {
    slug: bold,
    title: "Sleutelloze toegang met Bold Smart Lock",
    seoTitle: "Bold slimme deursloten – realisaties",
    description: "Bekijk twee afgewerkte Bold Smart Lock-realisaties met slimme cilinders en een Bold Clicker. Ontdek hoe sleutelloze toegang eruitziet in een bestaande woning.",
    category: "Smart home & slimme deursloten",
    service: { href: "/smart-home/", label: "Meer over smart home en slimme toegang" },
    contactLabel: "Bespreek uw slim deurslot",
    cases: [
      {
        title: "Bold Smart Lock op een donkere voordeur",
        description: "De bestaande cilinder werd vervangen door een Bold SX-35. De oplossing werd aangevuld met een Bold Connect en Clicker, zodat de toegang ook zonder een klassieke sleutel bediend kan worden.",
        products: ["Bold SX-35 Smart Lock", "Bold Connect", "Bold Clicker"],
        photos: [
          photo(bold, "bold-smart-lock-donkere-deur", "Geplaatste Bold Smart Lock cilinder aan de binnenkant van een donkere voordeur", "Afgewerkte slimme cilinder."),
          photo(bold, "bold-clicker", "Witte Bold Clicker in een hand bij het slimme deurslot", "Bold Clicker voor eenvoudige bediening."),
        ],
      },
      {
        title: "Bold Smart Lock op een witte deur",
        description: "Ook bij deze woning werd gekozen voor een slimme Bold-cilinder. De compacte knop sluit aan bij het bestaande deurbeslag. Een voorbeeld van slimme toegang zonder een volledige nieuwe deur.",
        products: ["Bold Smart Lock"],
        photos: [
          photo(bold, "bold-smart-lock-witte-deur", "Detail van een geplaatste Bold Smart Lock op een witte deur", "Detail van het afgewerkte slot."),
          photo(bold, "bold-witte-deur-overzicht", "Witte deur met bestaande deurklink en geplaatste Bold slimme cilinder", "Het slot in combinatie met het bestaande deurbeslag."),
        ],
      },
    ],
  },
  {
    slug: tado,
    title: "Slimme verwarming met tado° X",
    seoTitle: "tado° X thermostaat en radiatorknoppen – realisatie",
    description: "Bekijk een afgewerkte tado° X-installatie met slimme thermostaat en radiatorknoppen voor gerichte temperatuurregeling in de woning.",
    category: "Energiebeheer & klimaat",
    service: { href: "/energie-klimaat/", label: "Meer over slimme thermostaten" },
    contactLabel: "Bespreek uw slimme verwarming",
    cases: [
      {
        title: "Temperatuurregeling per ruimte",
        description: "Bij deze klant werd de verwarming slimmer gemaakt met een tado° X-thermostaat en slimme radiatorknoppen. De regeling kan worden afgestemd op de gewenste temperatuur en de dagelijkse routine per ruimte, met bediening via de app.",
        products: ["tado° X slimme thermostaat", "tado° X slimme radiatorknoppen"],
        photos: [
          photo(tado, "tado-x-thermostaat", "Geplaatste tado° X thermostaat op de muur met temperatuur op het display", "De slimme thermostaat op de muur."),
          photo(tado, "tado-x-radiatorknop-zijkant", "Afgewerkte tado° X radiatorknop aangesloten op een radiator", "Slimme knop op de bestaande radiator."),
          photo(tado, "tado-x-radiatorknop-display", "tado° X radiatorknop met temperatuurweergave", "Temperatuurweergave op de radiatorknop."),
          photo(tado, "tado-x-radiatorknop-woning", "Geplaatste tado° X radiatorknop bij een radiator onder een vensterbank", "Slimme regeling op een andere radiator."),
        ],
      },
    ],
  },
  {
    slug: sonos,
    path: "/projects/sonos-installation/",
    cardLocation: "West-Vlaanderen",
    title: "Sonos home cinema en multiroom audio",
    seoTitle: "Sonos home cinema & multiroom audio in Oostende",
    description: "Bekijk een Sonos-realisatie in Oostende met Philips Ambilight, Arc Ultra, Sub 4 en Era-speakers, inclusief de latere uitbreiding van de installatie.",
    category: "Audio & home cinema",
    location: "Oostende",
    service: { href: "/audio-home-cinema/", label: "Meer over Sonos en home cinema" },
    contactLabel: "Bespreek uw audio-installatie",
    cases: [
      {
        title: "Home cinema met Philips Ambilight en Sonos",
        description: "De eerste fase combineerde een Philips 50-inch QLED Ambilight-tv met een Sonos Arc Ultra, Sub 4 en Era 100 voor audio in de keuken. De toestellen werden geplaatst en ingesteld in de bestaande woning.",
        products: ["Philips 50” QLED Ambilight", "Sonos Arc Ultra", "Sonos Sub 4", "Sonos Era 100"],
        photos: [
          photo(sonos, "philips-ambilight-sonos-home-cinema", "Afgewerkte Philips Ambilight tv met witte Sonos soundbar en subwoofer in Oostende", "Het afgewerkte tv-meubel met Sonos.", 1600, 1200),
          photo(sonos, "philips-ambilight-detail", "Detail van de Philips Ambilight verlichting rond de televisie", "Ambilight achter de televisie.", 1600, 1200),
          photo(sonos, "sonos-arc-ultra", "Witte Sonos Arc Ultra soundbar op een plank onder de televisie", "Sonos Arc Ultra.", 1600, 1200),
          photo(sonos, "sonos-sub-4", "Witte Sonos Sub 4 naast het tv-meubel", "Sonos Sub 4.", 1600, 1200),
          photo(sonos, "sonos-era-100-keuken", "Witte Sonos Era 100 speaker op een meubel", "Sonos Era 100 voor de keuken.", 1600, 1200),
        ],
      },
      {
        title: "Uitbreiding met extra Sonos-speakers",
        description: "De installatie werd nadien uitgebreid met een witte Sonos Era 300 en twee extra Era 100-speakers. Daarmee kon de klant verder bouwen op het bestaande Sonos-systeem, zonder de eerste installatie te vervangen.",
        products: ["Sonos Era 300", "2 × Sonos Era 100"],
        photos: [
          photo(sonos, "sonos-era-300", "Witte Sonos Era 300 speaker in de woning", "Sonos Era 300."),
          photo(sonos, "sonos-era-100-uitbreiding-1", "Witte Sonos Era 100 speaker op een vensterbank", "Eerste extra Era 100."),
          photo(sonos, "sonos-era-100-uitbreiding-2", "Witte Sonos Era 100 speaker op een houten meubel", "Tweede extra Era 100."),
        ],
      },
    ],
  },
];

export const getRealisation = (slug: string): Realisation => {
  const result = realisations.find((project) => project.slug === slug);
  if (!result) throw new Error(`Onbekende realisatie: ${slug}`);
  return result;
};
