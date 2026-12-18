// The first bulk import predates the updated website. Match only that batch,
// and let any later CMS edits (including uploaded media) take precedence.
function fromFirstBatch(record) {
  return record.createdAt?.startsWith("2026-10-05T07:59:45.");
}

export function isOriginalImport(record) {
  return fromFirstBatch(record) && record.createdAt === record.updatedAt;
}

// Only these new pages were absent from the original catalogue. An older page
// deliberately deleted by an editor must not be restored from the bundled data.
const additions = new Set([
  "east-africa", "rajasthan-at-your-pace", "nepal-valley-to-chitwan",
  "bhutan-three-valleys", "tea-country-to-galle", "kenya-safari", "yoga-in-rishikesh",
  "luxury-in-india", "planning-india", "private-driver-india", "india-planning-notes",
  "nepal-planning-notes", "bhutan-planning-notes", "sri-lanka-planning-notes",
  "east-africa-planning-notes", "yoga-retreats-planning-notes", "days-in-rajasthan",
  "udaipur-lake-view", "choosing-a-tiger-safari", "india-nepal-bhutan",
  "everest-flight-or-helicopter", "bhutan-trip-costs", "sri-lanka-first-visit",
  "mara-reserve-or-conservancy",
]);

export function refreshCatalog(published, bundled, storedSlugs) {
  const bySlug = new Map(bundled.map(item => [item.slug, item]));
  const stored = new Set(storedSlugs);
  const legacy = published.some(fromFirstBatch);
  const data = published.map(item => isOriginalImport(item)
    ? { ...item, ...bySlug.get(item.slug) }
    : item);
  for (const item of bundled) {
    if (!legacy && item.slug !== "east-africa") continue;
    if (additions.has(item.slug) && !stored.has(item.slug)) data.push(item);
  }
  return data;
}
