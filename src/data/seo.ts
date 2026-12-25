// Service descriptions are deliberately limited to what VeYo actually offers.
export const services = {
  "/smart-home/": "Smart home & automatisatie",
  "/homey-installateur/": "Homey-installatie, configuratie & Flows",
  "/wifi-netwerken/": "Professionele WiFi & netwerken",
  "/slimme-verlichting/": "Slimme verlichting",
  "/beveiliging/": "Productadvies en verkoop van camera's, alarmsystemen en slimme videodeurbellen",
  "/energie-klimaat/": "Slimme verwarming, klimaat & energiebeheer",
  "/audio-home-cinema/": "Audio & home cinema",
} as const;

export const serviceAreas = [
  { "@type": "City", name: "Jabbeke" },
  { "@type": "City", name: "Brugge" },
  { "@type": "City", name: "Oostende" },
  { "@type": "AdministrativeArea", name: "West-Vlaanderen" },
  { "@type": "AdministrativeArea", name: "Oost-Vlaanderen" },
];
