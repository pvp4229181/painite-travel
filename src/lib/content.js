// Content for the public site. Reads published documents from MongoDB when it
// is configured and has been populated; otherwise serves the starter content in
// src/data, so the site always renders.
import { cache } from "react";
import { isOriginalImport, refreshCatalog } from "./legacy-catalog";
import Article from "@models/Article";
import Destination from "@models/Destination";
import Region from "@models/Region";
import Service from "@models/Service";
import Tour from "@models/Tour";
import { destinations as starterDestinations } from "@/data/destinations";
import { experiences as starterExperiences } from "@/data/experiences";
import { journal as starterArticles } from "@/data/journal";
import { journeys as starterJourneys } from "@/data/journeys";
import connectDB, { isDbConfigured } from "@/utils/db";
import { contentScene, withJourneyImages } from "@/lib/content-images";

// After a failed connection, skip the database briefly instead of waiting on
// a timeout for every page (matters during builds with an unreachable DB).
const RETRY_AFTER_MS = 30_000;
let lastFailure = 0;

// Keep retired listings out of the public site and API without deleting CMS history.
function publicRecord(doc) {
  const item = toPlain(doc);
  if (!item) return null;
  const retired = /\b(?:maldives|maldivian|baa atoll)\b/i;
  if ([item.slug, item.name, item.title, item.category, item.destination, item.region, ...(item.destinations ?? [])]
      .some(value => retired.test(value))) return null;

  // Older installations may still have the original coast and honeymoon descriptions.
  if (retired.test([item.body, item.moments].join(" "))) {
    const replacement = starterExperiences.find(e => e.slug === item.slug);
    if (!replacement) return null;
    return { ...item, body: replacement.body, moments: replacement.moments };
  }
  return item;
}

/** Converts a lean Mongoose document into plain JSON with a string `id`. */
export function toPlain(doc) {
  if (!doc) return doc;
  const { _id, __v, ...rest } = doc;
  return JSON.parse(JSON.stringify({ id: String(_id), ...rest }));
}

async function fromDb(Model, load, fallback) {
  if (!isDbConfigured() || Date.now() - lastFailure < RETRY_AFTER_MS) return { source: "static", data: fallback };
  try {
    await connectDB();
    // An empty collection means starter content hasn't been imported yet.
    // Include draft slugs in the lookup so bundled pages never override unpublished records.
    const storedSlugs = await Model.distinct("slug");
    if (!storedSlugs.length) return { source: "static", data: fallback };
    const published = (await load()).map(publicRecord).filter(Boolean);
    return { source: "mongodb", data: refreshCatalog(published, fallback, storedSlugs) };
  } catch (err) {
    lastFailure = Date.now();
    console.error(`[content] ${Model.modelName}: MongoDB unavailable, using starter content.`, err.message);
    return { source: "static", data: fallback };
  }
}

export const destinationCatalog = cache(async () => {
  const { source, data } = await fromDb(
    Destination,
    () => Destination.find({ published: true }).sort({ order: 1, name: 1 }).lean(),
    starterDestinations,
  );
  if (source === "static") return { source, data };

  const regions = await Region.find({ destination: { $in: data.map((d) => d.slug) } })
    .sort({ order: 1 })
    .lean();
  const destinations = data.map((d) => {
    const savedRegions = regions.filter(r => r.destination === d.slug).map(toPlain);
    const useBundled = d.regions && savedRegions.every(isOriginalImport);
    // Existing database records use the original shared artwork keys.
    const previousScenes = {
      india: ["desert", "heritage"],
      nepal: ["himalaya"],
      bhutan: ["himalaya"],
      "sri-lanka": ["tea", "wellness"],
    }[d.slug] ?? [];
    return {
      ...d,
      scene: previousScenes.includes(d.scene) ? d.slug : d.scene,
      cardScene: previousScenes.includes(d.cardScene) ? d.slug : d.cardScene,
      homeScene: previousScenes.includes(d.homeScene) ? d.slug : d.homeScene,
      experiences: d.experiences ?? [],
      regions: useBundled ? d.regions.map(r => ({
        ...savedRegions.find(saved => saved.name === r.name), ...r,
      })) : savedRegions,
    };
  });
  return { source, data: destinations };
});

export async function getDestinations() {
  return (await destinationCatalog()).data;
}

export async function getDestination(slug) {
  return (await getDestinations()).find((d) => d.slug === slug);
}

export const journeyCatalog = cache(async () => {
  const { source, data } = await fromDb(
    Tour,
    () => Tour.find({ published: true }).sort({ order: 1, title: 1 }).lean(),
    starterJourneys,
  );
  return { source, data: data.map(withJourneyImages) };
});

export async function getJourneys() {
  return (await journeyCatalog()).data;
}

export async function getJourney(slug) {
  return (await getJourneys()).find((j) => j.slug === slug);
}

export async function getJourneysFor(destinationSlug) {
  return (await getJourneys()).filter((j) => j.destinations?.includes(destinationSlug));
}

export const experienceCatalog = cache(async () => {
  return fromDb(
    Service,
    () => Service.find({ published: true }).sort({ order: 1, name: 1 }).lean(),
    starterExperiences,
  );
});

export async function getExperiences() {
  return (await experienceCatalog()).data;
}

export async function getExperience(slug) {
  return (await getExperiences()).find((e) => e.slug === slug);
}

export const getArticles = cache(async () => {
  const { data } = await fromDb(
    Article,
    () => Article.find({ published: true }).lean(),
    starterArticles,
  );
  return data.slice().sort((a, b) => b.date.localeCompare(a.date))
    .map(article => ({ ...article, scene: contentScene(article) }));
});

export async function getArticle(slug) {
  return (await getArticles()).find((a) => a.slug === slug);
}
