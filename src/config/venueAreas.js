export const VENUE_AREAS = [
  {
    id: "main_dining_room",
    label: "Main Dining Room",
    shortLabel: "Dining Room",
    suggestedCapacity: 120,
    image: "/images/gallery/agave-oak-hero.png",
    description: "A warm indoor space for dinners, birthdays, business gatherings, receptions, and private celebrations.",
    useCases: ["Private dining", "Receptions", "Business dinners", "Milestone birthdays"],
  },
  {
    id: "agave_room",
    label: "Agave Room",
    shortLabel: "Agave Room",
    suggestedCapacity: 80,
    image: "/images/gallery/agave-oak-hero.png",
    description: "A semi-private event room ideal for birthdays, retirement parties, corporate events, and group dining.",
    useCases: ["Birthdays", "Retirement parties", "Corporate events", "Group dining"],
  },
  {
    id: "oak_patio",
    label: "Oak Patio",
    shortLabel: "Patio",
    suggestedCapacity: 100,
    image: "/images/gallery/agave-oak-hero.png",
    description: "An outdoor patio-style space for social events, cocktail receptions, fundraisers, and relaxed gatherings.",
    useCases: ["Cocktail receptions", "Fundraisers", "Social events", "Outdoor gatherings"],
  },
];

export function getVenueAreaLabel(areaId, areas = VENUE_AREAS) {
  return areas.find((area) => area.id === areaId || area.areaId === areaId)?.label || areaId;
}
