// Mirrors the Zone rows seeded in consylion-logistics-api/prisma/seed.ts.
// If the seed data changes, this list must be updated to match.

export interface RegionOption {
  region: string;
  cities: string[];
}

export interface CountryOption {
  code: "CA" | "NG";
  label: string;
  regions: RegionOption[];
}

export const ZONE_OPTIONS: CountryOption[] = [
  {
    code: "CA",
    label: "Canada",
    regions: [
      { region: "Ontario", cities: ["Toronto", "Ottawa"] },
      { region: "British Columbia", cities: ["Vancouver"] },
      { region: "Quebec", cities: ["Montreal"] },
      { region: "Alberta", cities: ["Calgary"] },
      { region: "Manitoba", cities: ["Winnipeg"] },
      { region: "New Brunswick", cities: [] },
      { region: "Newfoundland and Labrador", cities: [] },
      { region: "Nova Scotia", cities: [] },
      { region: "Prince Edward Island", cities: [] },
      { region: "Saskatchewan", cities: [] },
      { region: "Northwest Territories", cities: [] },
      { region: "Nunavut", cities: [] },
      { region: "Yukon", cities: [] },
    ],
  },
  {
    code: "NG",
    label: "Nigeria",
    regions: [
      { region: "Lagos", cities: ["Lagos"] },
      { region: "FCT", cities: ["Abuja"] },
      { region: "Rivers", cities: ["Port Harcourt"] },
      { region: "Kano", cities: ["Kano"] },
      { region: "Oyo", cities: ["Ibadan"] },
      { region: "Other", cities: [] },
    ],
  },
];
