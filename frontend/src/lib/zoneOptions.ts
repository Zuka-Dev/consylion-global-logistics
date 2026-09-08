// Mirrors the Zone rows seeded in consylion-logistics-api/prisma/seed.ts.
// The active corridor is currently Calgary (Canada) <-> Lagos (Nigeria) only.
// If more lanes go live later, this list and the seed data both need updating.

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
    regions: [{ region: "Alberta", cities: ["Calgary"] }],
  },
  {
    code: "NG",
    label: "Nigeria",
    regions: [{ region: "Lagos", cities: ["Lagos"] }],
  },
];

export const CALGARY_LOCATION = { country: "CA", region: "Alberta", city: "Calgary" } as const;
export const LAGOS_LOCATION = { country: "NG", region: "Lagos", city: "Lagos" } as const;
