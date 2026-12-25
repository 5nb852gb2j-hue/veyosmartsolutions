export const projectTypes = [
  { key: "smart-home", label: "Smart home & automatisatie" },
  { key: "homey", label: "Homey-installatie & Flows" },
  { key: "wifi", label: "WiFi & netwerken" },
  { key: "beveiliging", label: "Camera’s & alarmsystemen (advies/verkoop)" },
  { key: "deurbel", label: "Slimme videodeurbellen" },
  { key: "verlichting", label: "Slimme verlichting" },
  { key: "audio", label: "Audio & home cinema" },
  { key: "toegang", label: "Toegangscontrole" },
  { key: "energie", label: "Energiebeheer" },
  { key: "anders", label: "Anders" },
] as const;

export type ProjectType = typeof projectTypes[number]["key"];

export const contactLink = (type: ProjectType) => `/?dienst=${type}#contact`;
