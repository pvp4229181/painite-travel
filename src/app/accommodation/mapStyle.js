// OpenMapTiles layers, with relief from Natural Earth below the water and borders.
const name = ["coalesce", ["get", "name_en"], ["get", "name:latin"], ["get", "name"]];
const byZoom = (...stops) => ["interpolate", ["linear"], ["zoom"], ...stops];
const category = value => ["==", ["get", "class"], value];

function label(kind, minzoom, size, font = "Noto Sans Regular", layout = {}) {
  return {
    id: kind, type: "symbol", source: "world", "source-layer": "place",
    minzoom, filter: category(kind),
    layout: {
      "text-field": name, "text-font": [font], "text-size": size,
      "text-max-width": 8, "text-padding": 3, ...layout,
    },
    paint: { "text-color": "#272726", "text-halo-color": "#fcfbf7", "text-halo-width": 1.2 },
  };
}

export const mapStyle = {
  version: 8,
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  sources: {
    world: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
    relief: {
      type: "raster", tiles: ["https://tiles.openfreemap.org/natural_earth/ne2sr/{z}/{x}/{y}.png"],
      maxzoom: 6, tileSize: 256, attribution: "Natural Earth",
    },
  },
  layers: [
    { id: "paper", type: "background", paint: { "background-color": "#eae9e3" } },
    {
      id: "relief", type: "raster", source: "relief", maxzoom: 10,
      paint: { "raster-saturation": -1, "raster-contrast": 0.18,
        "raster-opacity": byZoom(3, 0.39, 6, 0.44, 10, 0) },
    },
    {
      id: "woods", type: "fill", source: "world", "source-layer": "landcover",
      filter: category("wood"), minzoom: 7, paint: { "fill-color": "#d7dfd2" },
    },
    {
      id: "water", type: "fill", source: "world", "source-layer": "water",
      paint: { "fill-color": "#99bdce" },
    },
    {
      id: "rivers", type: "line", source: "world", "source-layer": "waterway",
      paint: { "line-color": "#97bace", "line-width": byZoom(4, 0.55, 11, 1.6) },
    },
    {
      id: "roads", type: "line", source: "world", "source-layer": "transportation",
      minzoom: 7, paint: { "line-color": "#fffdf9", "line-width": byZoom(7, 0.5, 13, 2.5) },
    },
    {
      id: "boundaries", type: "line", source: "world", "source-layer": "boundary",
      filter: ["all", ["<=", ["get", "admin_level"], 4], ["!=", ["get", "maritime"], 1]],
      paint: { "line-color": ["case", ["==", ["get", "admin_level"], 2], "#585651", "#b4b4ae"],
        "line-width": byZoom(3, 0.6, 7, 1.15) },
    },
    {
      id: "seas", type: "symbol", source: "world", "source-layer": "water_name",
      filter: ["match", ["get", "class"], ["sea", "ocean", "bay"], true, false],
      layout: { "text-field": name, "text-font": ["Noto Sans Italic"], "text-size": 16,
        "text-letter-spacing": 0.16, "text-max-width": 6 },
      paint: { "text-color": "#f3f8fa" },
    },
    label("village", 10, 11),
    label("town", 7, 12),
    label("city", 3, byZoom(3, 10, 6, 13, 11, 17), "Noto Sans Bold"),
    { ...label("state", 4, 10, "Noto Sans Bold", { "text-transform": "uppercase", "text-letter-spacing": 0.16 }), maxzoom: 8 },
    { ...label("country", 0, byZoom(2, 13, 5, 18, 8, 21), "Noto Sans Italic"), maxzoom: 9 },
  ],
};
