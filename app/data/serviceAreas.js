const areaNames = [
  "Brisbane CBD",
  "South Brisbane",
  "Fortitude Valley",
  "New Farm",
  "Toowong",
  "Indooroopilly",
  "Carindale",
  "Mount Gravatt",
  "Sunnybank",
  "Wynnum",
  "Redcliffe",
  "Logan Region",
  "Redlands Region",
  "Ipswich",
  "Gold Coast",
];

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

export const serviceAreas = areaNames.map((name) => ({
  name,
  slug: slugify(name),
}));

export const serviceAreaSet = new Set(serviceAreas.map((area) => area.slug));
