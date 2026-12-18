export const experiences = [
  {
    slug: "culture",
    name: "Culture & Heritage",
    line: "Living history, beyond the guidebooks.",
    scene: "diya",
    body: "Private access to forts, monasteries and old cities, with historians, architects and the families who still live inside the stories. We open doors that usually stay closed, and leave time for you to linger.",
    moments: [
      "Sunrise at the Taj Mahal with a conservation architect",
      "A monastery puja in Bhutan's Bumthang valley",
      "The medieval squares of Bhaktapur with a Newari craftsman",
    ],
  },
  {
    slug: "wildlife",
    name: "Wildlife & Safaris",
    line: "Extraordinary encounters, responsibly.",
    scene: "wildlife",
    body: "Tigers in central India, rhinos in Chitwan, leopards in Yala and migrating herds on the Masai Mara. Small lodges, expert naturalists and a quiet respect for the animals and the communities who live alongside them.",
    moments: ["Tiger tracking in Madhya Pradesh", "River safaris in Chitwan", "A private safari in the Masai Mara"],
  },
  {
    slug: "wellness",
    name: "Wellness & Ayurveda",
    line: "Time, space and a slower rhythm.",
    scene: "hot-stone-bath",
    sun: { x: 82, y: 32, r: 5, color: "#f6e8b6" },
    body: "Ayurveda in Kerala and Sri Lanka, meditation with monks in the Himalaya, hot-stone baths in Bhutan and island spas over the water. Rest that is built into the journey, not squeezed in around it.",
    moments: [
      "A yoga retreat in Rishikesh or Ayurveda in Kerala",
      "Meditation retreats in the Kathmandu Valley",
      "Hot-stone baths in a Bhutanese farmhouse",
    ],
  },
  {
    slug: "gastronomy",
    name: "Food & Wine",
    line: "Flavours, people and places.",
    scene: "gastronomy",
    body: "Cook with families in Rajasthan, walk Old Delhi's lanes with a food writer, learn the art of momos in Kathmandu and taste curries in a Galle kitchen garden. Food is how we meet people.",
    moments: ["Old Delhi food walks at dusk", "A Rajasthani royal kitchen", "Spice gardens of Kerala"],
  },
  {
    slug: "romantic",
    name: "Romantic Journeys",
    line: "Journeys for two, and what comes next.",
    scene: "lake-palace",
    body: "Honeymoons, anniversaries and proposals, planned discreetly. Palace suites in Udaipur, private dinners on the coast of Sri Lanka, a candlelit courtyard in Kathmandu. We take care of the details so you can take care of each other.",
    moments: ["A private boat on Lake Pichola", "A private dinner by the sea in Galle", "A Himalayan sunrise, just for two"],
  },
  {
    slug: "adventure",
    name: "Adventure",
    line: "Explore further, at your own pace.",
    scene: "nepal",
    body: "Himalayan trails, guided walks and outdoor experiences designed around your interests and ability. Private guides and considered logistics leave you free to enjoy the landscape.",
    moments: ["Guided walks in Nepal's mountain foothills", "Valley hikes in Bhutan", "Exploring Sri Lanka's hill country"],
  },
  {
    slug: "island-time",
    name: "Island time",
    line: "Turquoise waters and barefoot luxury.",
    scene: "zanzibar",
    body: "Explore Galle’s old Dutch fort, stay in a villa on Sri Lanka’s south coast or finish a safari on Zanzibar’s beaches. We match the coast to your travel dates.",
    moments: ["Stone Town and the beaches of Zanzibar", "Whale-watching off Mirissa", "Villa stays on Sri Lanka's south coast"],
  },
];

export function getExperience(slug) {
  return experiences.find((e) => e.slug === slug);
}
