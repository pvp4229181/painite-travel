// Maps scene keys to the locally hosted travel images.
// Older keys (desert, lagoon, ...) are kept as aliases so existing content keeps working.
// A scene can also be the URL of an image uploaded through the admin, used as is.
import { isUploadedMedia } from "./media.js";
import { placeImages } from "./content-images.js";

export const sceneImages = {
  hero: "hero",
  himalaya: "himalaya",
  heritage: "heritage",
  wellness: "wellness",
  wildlife: "wildlife",
  gastronomy: "gastronomy",
  island: "galle",
  india: "india",
  nepal: "nepal",
  bhutan: "bhutan",
  "sri-lanka": "sri-lanka",
  "east-africa": "east-africa",
  desert: "heritage",
  golden: "heritage",
  lake: "heritage",
  tea: "wellness",
  mist: "wellness",
  ocean: "kovalam",
  lagoon: "galle",
  dusk: "hero",
  night: "hero",
};

// The images an editor can choose from in the admin.
export const imageOptions = [
  { key: "hero", label: "Lake Pichola sunset" },
  { key: "himalaya", label: "Himalaya" },
  { key: "heritage", label: "Heritage sunset" },
  { key: "wellness", label: "Kerala backwaters" },
  { key: "wildlife", label: "Bengal tiger" },
  { key: "gastronomy", label: "Indian cuisine" },
  { key: "island", label: "Sri Lanka coast" },
  { key: "india", label: "Taj Mahal" },
  { key: "nepal", label: "Nepal Himalayas" },
  { key: "bhutan", label: "Bhutan monastery" },
  { key: "sri-lanka", label: "Sri Lanka tea country" },
  { key: "east-africa", label: "East Africa safari" },
  ...Object.entries(placeImages).map(([key, image]) => ({ key, label: image.label })),
];

export function imageFor(scene) {
  if (isUploadedMedia(scene)) return scene;
  if (placeImages[scene]) return scene;
  return sceneImages[scene] || "hero";
}

export function imageSrc(scene) {
  if (isUploadedMedia(scene)) return scene;
  const key = imageFor(scene);
  if (key === "east-africa") return "/images/guide/east-africa.webp";
  if (placeImages[key]) return placeImages[key].src;
  if (["india", "nepal", "bhutan", "sri-lanka"].includes(key)) {
    return `/images/cleaned/destinations/${key}.webp`;
  }
  return `/images/cleaned/scenes/${key}.webp`;
}

export function normalizeScene(scene) {
  if (isUploadedMedia(scene)) return scene;
  return sceneImages[scene] || placeImages[scene] ? imageFor(scene) : "hero";
}
