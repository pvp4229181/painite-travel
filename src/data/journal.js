import { guides } from "./guides.js";

export const journal = [
  {
    slug: "luxury-in-india",
    title: "Luxury in India is not always about the most expensive hotel",
    category: "India",
    date: "2026-12-17",
    readTime: "1 min read",
    scene: "lake-palace",
    excerpt: "Sometimes it is about knowing which room to book. Which side of the hotel has the better view. Which guide can make a 400-year-old fort feel lived in. When to reach a place before the coaches arrive, and where to stop for lunch on the long drive from Jodhpur to Udaipur.",
    body: [
      ...guides.india.feature,
      "It is a driver who learns your pace by the second day. An itinerary with room left in it. And someone who picks up the phone when your plans fall apart at eleven at night.",
      "None of this appears in a brochure. It is also most of what separates a good journey from an exhausting one. That is how we think about luxury, and it is what we spend our time getting right."
    ]
  },
  {
    slug: "planning-india",
    title: "The biggest mistakes travellers make when planning a trip to India",
    category: "India",
    date: "2026-12-17",
    readTime: "1 min read",
    scene: "planning",
    excerpt: "India rewards people who travel it slowly, with good local help. It punishes the over-packed itinerary. Our own teams live and work along the classic north Indian route, so your journey is planned by the people who will look after you on the ground.",
    body: [
      ...guides.india.tips
    ]
  },
  {
    slug: "private-driver-india",
    title: "Why your private driver can make or break your India holiday",
    category: "India",
    date: "2026-12-17",
    readTime: "1 min read",
    scene: "private-driver",
    excerpt: "It is a driver who learns your pace by the second day. An itinerary with room left in it. And someone who picks up the phone when your plans fall apart at eleven at night.",
    body: [
      "Distances look shorter than they are. Delhi to Agra is about three and a half hours by expressway; Jaipur to Udaipur is most of a day. We use flights or trains for the long legs and stop somewhere worth stopping on the rest.",
      "Our drivers know the back roads. We reroute, move your guide's start time, and tell you what is happening before you have to ask.",
      "If your flight is cancelled after you’ve left the car, call us. If your driver is still nearby he turns back; if not, we send another car. We book you a room for the night, usually at the hotel you have just left, help you through the airline rebooking, and rearrange the next few days so nothing else falls over.",
      "Our ground teams meet you, brief every driver and guide, inspect the hotels we use, and fix problems in person, the same day. You are never handed over to a company we have never met."
    ]
  },
  {
    slug: "india-planning-notes",
    title: "Planning a private journey through India",
    category: "India",
    date: "2026-12-17",
    readTime: "2 min read",
    scene: "jaipur",
    excerpt: guides.india.overview,
    body: [
      guides.india.intro,
      ...guides.india.ways,
      ...guides.india.feature,
      ...guides.india.notes,
      guides.india.support,
      ...guides.india.changes,
    ]
  },
  {
    slug: "nepal-planning-notes",
    title: "Nepal without the hard trek, from Everest to Chitwan",
    category: "Nepal",
    date: "2026-12-17",
    readTime: "2 min read",
    scene: "nepal",
    excerpt: guides.nepal.overview,
    body: [
      guides.nepal.intro,
      ...guides.nepal.ways,
      ...guides.nepal.tips,
      ...guides.nepal.notes,
      guides.nepal.support,
      ...guides.nepal.changes,
    ]
  },
  {
    slug: "bhutan-planning-notes",
    title: "Planning Bhutan, from Paro to Tiger’s Nest",
    category: "Bhutan",
    date: "2026-12-17",
    readTime: "2 min read",
    scene: "tigers-nest",
    excerpt: guides.bhutan.overview,
    body: [
      guides.bhutan.intro,
      ...guides.bhutan.ways,
      ...guides.bhutan.feature,
      ...guides.bhutan.tips,
      ...guides.bhutan.notes,
      guides.bhutan.support,
      ...guides.bhutan.changes,
    ]
  },
  {
    slug: "sri-lanka-planning-notes",
    title: "Sri Lanka: why the right routing matters more than the number of places",
    category: "Sri Lanka",
    date: "2026-12-17",
    readTime: "2 min read",
    scene: "sri-lanka",
    excerpt: guides["sri-lanka"].overview,
    body: [
      guides["sri-lanka"].intro,
      ...guides["sri-lanka"].ways,
      ...guides["sri-lanka"].feature,
      ...guides["sri-lanka"].tips,
      ...guides["sri-lanka"].notes,
      guides["sri-lanka"].support,
      ...guides["sri-lanka"].changes,
    ]
  },
  {
    slug: "east-africa-planning-notes",
    title: "When to go on safari: a month-by-month guide to the migration",
    category: "East Africa",
    date: "2026-12-17",
    readTime: "2 min read",
    scene: "migration",
    excerpt: guides["east-africa"].overview,
    body: [
      guides["east-africa"].intro,
      ...guides["east-africa"].ways,
      ...guides["east-africa"].feature,
      ...guides["east-africa"].tips,
      ...guides["east-africa"].notes,
      guides["east-africa"].support,
      ...guides["east-africa"].changes,
    ]
  },
  {
    slug: "yoga-retreats-planning-notes",
    title: "Ashram or retreat? How we choose a yoga retreat",
    category: "India",
    date: "2026-12-17",
    readTime: "1 min read",
    scene: "rishikesh",
    excerpt: "We recommend only retreats and teachers we know, and our India ground teams look after your travel before and after your practice.",
    body: [
      ...guides["yoga-retreats"].tips,
      guides["yoga-retreats"].ashram,
      ...guides["yoga-retreats"].notes,
    ]
  },
  {
    slug: "days-in-rajasthan",
    title: "How many days do you actually need for Rajasthan?",
    category: "India",
    date: "2026-12-18",
    readTime: "1 min read",
    scene: "jodhpur",
    excerpt: "Put the drives on the calendar first. A night in a city and a full day to explore it are two quite different things.",
    body: [
      "With seven to nine days including Delhi and Agra, make Jaipur your base in Rajasthan. Leave one morning for Amber Fort and another for the old city. Fatehpur Sikri and the stepwell at Abhaneri turn the drive from Agra into a day worth keeping.",
      "With twelve to sixteen days, you can continue west to Jodhpur, Jaisalmer and Udaipur. In Jodhpur, spend a morning at Mehrangarh and leave the afternoon free for the lanes below. Give Jaisalmer a second night so that an evening in the dunes doesn’t cost you a morning in the fort.",
      "If you have ten days and love architecture, we’d keep Jaipur and Udaipur and save the desert for another journey. If the desert is the reason you came, keep Jaisalmer and leave the lake for next time.",
    ],
  },
  {
    slug: "udaipur-lake-view",
    title: "Udaipur: is a lake-view room really worth the extra cost?",
    category: "India",
    date: "2026-12-18",
    readTime: "1 min read",
    scene: "udaipur",
    excerpt: "Before paying for the view, think about where you will be at six in the evening.",
    body: [
      "Picture your first evening in Udaipur. Will you be taking a boat across Lake Pichola, walking the old city or reading on your balcony? A room facing the lake earns its keep when you have time to sit and watch the light change.",
      "We ask what you can see from the chair, the bed and the balcony. A corner glimpse from a standing position can fall under the same broad description as a window that frames the water. A recent photograph from the room category helps settle the question.",
      "For a short stay packed with visits, a quiet garden room and dinner overlooking the lake can be a lovely combination. For a longer stay with a free afternoon or two, we’d put more of the budget towards a balcony you can actually use.",
    ],
  },
  {
    slug: "choosing-a-tiger-safari",
    title: "Ranthambore, Bandhavgarh or Kanha: choosing the right tiger safari",
    category: "India",
    date: "2026-12-18",
    readTime: "1 min read",
    scene: "wildlife",
    excerpt: "Start with your route, the time you can spend in the forest and the wildlife you would love to see even on a day without a tiger.",
    body: [
      "Ranthambore fits easily into a journey through Rajasthan. It works particularly well if you are travelling between Agra and Jaipur and want a few days in the forest alongside the forts and cities.",
      "Bandhavgarh is a good reason to give central India a stretch of its own. Leave room for several drives with a naturalist. A second morning gives you the chance to return to a promising patch of forest and pick up the trail again.",
      "Kanha is a favourite for travellers who enjoy long, unhurried watches. Take binoculars for the meadows, where you may see barasingha grazing at the edge of the trees.",
      "Ask which gates and zones are available before choosing a lodge. A room near one entrance can mean a long drive before dawn if your permit is for another. No permit guarantees a sighting.",
    ],
  },
  {
    slug: "india-nepal-bhutan",
    title: "India, Nepal and Bhutan: how to combine three countries in one journey",
    category: "Nepal",
    date: "2026-12-18",
    readTime: "1 min read",
    scene: "kathmandu",
    excerpt: "In three weeks, a workable starting point is eight nights in India, five in Nepal and seven in Bhutan.",
    body: [
      "Start in Delhi and travel to Agra and Jaipur. Leave a free evening in Jaipur and a night near your departure airport so that a long drive never has to meet an international flight.",
      "In Kathmandu, group Patan and Bhaktapur around your interests. Schedule an Everest flight for the first available morning. If cloud closes in, you still have time to try again.",
      "Check the Kathmandu to Paro flight dates before settling the rest of the route. Spend time in Thimphu and Punakha, then return to Paro for the Tiger’s Nest walk towards the end of your stay.",
      "With two weeks, choose the two countries you most want to see. A spare morning in the mountains is often the most valuable part of the itinerary.",
    ],
  },
  {
    slug: "everest-flight-or-helicopter",
    title: "Everest by plane or by helicopter: which should you choose?",
    category: "Nepal",
    date: "2026-12-18",
    readTime: "1 min read",
    scene: "everest-flight",
    excerpt: "A mountain flight gives you the sweep of the range. A helicopter can bring you into the valleys below the peaks.",
    body: [
      "Choose the early flight from Kathmandu for a broad view of the Himalaya. The circuit usually takes about an hour. It leaves most of the day free for the courtyards and workshops of Patan.",
      "Ask about a helicopter if you want to spend more of the morning in the Khumbu. Before committing, check which stops the operator proposes, whether a landing is permitted and what happens to the fare if conditions change.",
      "For either option, leave a second morning free. If you have just one day in the valley, plan something you would happily do on the ground if the mountains disappear into cloud.",
    ],
  },
  {
    slug: "bhutan-trip-costs",
    title: "Bhutan luxury travel: what are you really paying for?",
    category: "Bhutan",
    date: "2026-12-18",
    readTime: "1 min read",
    scene: "bhutan",
    excerpt: "When two Bhutan proposals look very different, start with the number of nights and the fees included in each price.",
    body: [
      "Look for the Sustainable Development Fee on its own line. It depends on who is travelling and how long you stay. Ask for a breakdown for each member of your party, especially if children are coming.",
      "Compare the lodges valley by valley. In Punakha, a room facing the valley is worth considering if you have a quiet afternoon. In Paro, you might prefer to spend the difference on an extra night before the Tiger’s Nest walk.",
      "Finally, check the guide, private car, meals, transfers and flights into and out of Paro. Ask for the price of one extra night with all the associated costs. That figure often makes the choice between seven nights and eight much clearer.",
    ],
  },
  {
    slug: "sri-lanka-first-visit",
    title: "Ten things we wish every first-time visitor to Sri Lanka knew",
    category: "Sri Lanka",
    date: "2026-12-18",
    readTime: "2 min read",
    scene: "sigiriya",
    excerpt: "A few small decisions about timing can give you more time on the island and fewer hours in the car.",
    body: [
      "1. Choose your coast by month. Look to the south and west from December to April, and consider the east from May to September.",
      "2. Count driving hours. On winding hill roads, even a short distance on the map can fill a morning.",
      "3. Reach Sigiriya at opening time. The climb is cooler and the stairs quieter.",
      "4. Keep a light shawl or long layer handy for temple visits. You’ll want shoulders and knees covered.",
      "5. Leave time for the Peradeniya gardens when you stay in Kandy. They make a gentle change of pace after the city.",
      "6. Request reserved seats early for the hill-country train. Agree where the car will meet you afterwards.",
      "7. Spend two nights in tea country so you have a full day for an estate walk and a tasting.",
      "8. Ask about the safari block as well as the park. A quieter part of Yala or a stay near Wilpattu may suit you better.",
      "9. Choose a chauffeur-guide whose interests overlap with yours. You’ll spend plenty of time together between stops.",
      "10. Keep the final day simple. Check the drive to the airport before deciding how late to leave the beach.",
    ],
  },
  {
    slug: "mara-reserve-or-conservancy",
    title: "Masai Mara reserve or a private conservancy: what's the difference?",
    category: "East Africa",
    date: "2026-12-18",
    readTime: "1 min read",
    scene: "mara",
    excerpt: "The important question is where your camp can take you on a game drive, and how long it takes to get there.",
    body: [
      "If a river crossing is the reason for your journey, ask which stretch of the river your guide can reach from camp. A short drive to the right place leaves more of the day for waiting, watching and following the herds.",
      "A neighbouring conservancy can offer quieter drives and a different rhythm. Some limit vehicle numbers and allow guided walks or drives after dark. Ask which activities your camp offers and whether they are included.",
      "You can combine the two. Before you book, check whether a day in the reserve means an additional entry fee, how much driving it involves and whether you will share the vehicle. Those details matter when you want to linger at a sighting.",
    ],
  },
  {
    slug: "best-time-to-visit-india", title: "Best Time to Visit India", category: "India", date: "2026-01-10", readTime: "3 min read", scene: "heritage",
    excerpt: "A season-by-season guide to when India's regions are at their finest, from Rajasthan's winters to the Himalayan summer.",
    body: ["India spans deserts, plains, mountains and two coastlines, so there is no single best time, only the best time for where you are going.", "For most first journeys through the north (Delhi, Agra, Rajasthan and Varanasi) the cool, dry months of October to March are ideal. Kerala and the southern coast are pleasant for much of the year, with the clearest weather from November to February. The Himalaya, including Ladakh and much of Nepal and Bhutan, open up from spring through autumn.", "Tell your curator which places matter most to you. We plan around both weather and crowds, timing landmark visits for the quietest, most beautiful light."]
  },
  {
    slug: "best-time-to-visit-rajasthan", title: "Best Time to Visit Rajasthan", category: "India", date: "2026-01-12", readTime: "3 min read", scene: "thar-desert",
    excerpt: "Why winter is Rajasthan's golden season, and how to travel the desert state in comfort.",
    body: ["Rajasthan is at its most magical between October and March, when days are warm and clear and evenings are cool. This is the season for palace stays, lake views in Udaipur and the forts of Jodhpur and Jaipur without the summer heat.", "Build your days around early starts and quiet breaks. Jaipur, Jodhpur and Udaipur each deserve time beyond their headline sights, while a heritage stay can be a reason to slow the itinerary further.", "Popular palace hotels and special celebrations can shape availability. Share your preferred dates early so the route can be built around the stays that suit you."]
  },
  {
    slug: "best-luxury-hotels-in-rajasthan", title: "Palace hotels or boutique hotels in Rajasthan?", category: "India", date: "2026-01-14", readTime: "3 min read", scene: "courtyard",
    excerpt: "How we think about choosing between palaces, heritage hotels and design-led boutiques.",
    body: ["Rajasthan has an extraordinary concentration of remarkable hotels, from former royal residences to intimate boutiques. Rather than ranking them, we match each stay to the journey and the traveller: a lakeside palace for romance, a fort for drama, a country retreat for calm.", "Consider location alongside atmosphere. Staying near an old city makes guided walks easier; a rural property offers quieter evenings but requires more time for transfers.", "We know these properties first-hand and choose the right room, not simply the right hotel. Ask your curator for a shortlist tailored to your route."]
  },
  {
    slug: "india-first-time-traveller-guide", title: "India First-Time Traveller Guide", category: "India", date: "2026-01-16", readTime: "3 min read", scene: "delhi",
    excerpt: "Practical, reassuring advice for a first private journey through India.",
    body: ["A first journey to India is best kept focused: a handful of places, travelled well, rather than a rushed circuit.", "With a private car, expert guides and the right hotels, the country becomes remarkably easy and deeply rewarding.", "We handle the logistics entirely so that you experience only the journey."]
  },
  {
    slug: "best-time-to-visit-nepal", title: "Best Time to Visit Nepal", category: "Nepal", date: "2026-01-08", readTime: "3 min read", scene: "pokhara",
    excerpt: "When the mountains are clearest and the valleys most beautiful.",
    body: ["October and November bring the clearest Himalayan views of the year, ideal for mountain panoramas.", "March to May offers warm days and spring blooms, while winter is crisp and quiet at lower altitudes.", "We plan mountain viewpoints and heritage days around the best light and conditions."]
  },
  {
    slug: "best-time-to-visit-bhutan", title: "Best Time to Visit Bhutan", category: "Bhutan", date: "2026-01-05", readTime: "3 min read", scene: "gangtey",
    excerpt: "Seasons, festivals and travel conditions in the Himalayan kingdom.",
    body: ["Spring (March to May) and autumn (September to November) are Bhutan's finest seasons, with clear skies and major festivals.", "Winter is serene and uncrowded at lower altitudes, while summer brings lush green valleys and occasional rain.", "We time journeys around both the weather and Bhutan's remarkable tshechu festivals where you wish to see them."]
  },
  {
    slug: "bhutan-vs-nepal", title: "Bhutan vs Nepal: Which to Choose", category: "Bhutan", date: "2026-01-06", readTime: "3 min read", scene: "punakha",
    excerpt: "Two Himalayan cultures, two very different journeys, or one that combines them.",
    body: ["Nepal offers dramatic landscapes, living heritage cities and a wide range of experiences at every budget.", "Bhutan is quieter, more measured and more exclusive, with a strong sense of cultural preservation.", "For many travellers the ideal answer is both, combined in a single carefully paced journey."]
  },
  {
    slug: "luxury-travel-in-sri-lanka", title: "Luxury Travel in Sri Lanka", category: "Sri Lanka", date: "2026-01-18", readTime: "3 min read", scene: "galle-dinner",
    excerpt: "How to experience the island's variety in comfort and style.",
    body: ["Sri Lanka packs remarkable variety into a compact island: ancient cities, tea country, wildlife and coast.", "A private driver-guide and a string of boutique hotels make the transitions effortless.", "We design journeys that flow naturally from the highlands to the sea."]
  },
  {
    slug: "best-safari-experiences-in-sri-lanka", title: "Best Safari Experiences in Sri Lanka", category: "Sri Lanka", date: "2026-01-19", readTime: "3 min read", scene: "wildlife",
    excerpt: "Leopards, elephants and the art of the private safari.",
    body: ["Yala and Wilpattu offer some of the best leopard-tracking in the world, best enjoyed with expert naturalists.", "Private vehicles and stylish tented camps transform a safari into something intimate.", "We pace wildlife days for the best chances at dawn and dusk."]
  },
  {
    slug: "the-taj-at-first-light",
    title: "Taj Mahal at sunrise or sunset: which is better?",
    category: "India",
    date: "2026-08-14",
    readTime: "5 min read",
    scene: "desert",
    excerpt: "Agra is our home. Here is why we always suggest seeing the Taj Mahal twice, and from which side of the river.",
    body: [
      "We are based in Agra, so we have seen the Taj Mahal in every season and at every hour. Our advice is always the same: see it twice.",
      "First, at sunrise. The gates open before the sun comes up, and if you are early the marble is pale grey and the gardens are almost empty. As the light comes, the dome turns faintly pink, then gold, then white.",
      "Second, at sunset, from the other side of the Yamuna. Mehtab Bagh is a Mughal garden aligned with the Taj. There are no crowds, only the river and the monument changing colour across the water.",
      "Between the two, we suggest lunch in a family home in the old city, where Mughlai cooking has been passed down for generations.",
    ],
  },
  {
    slug: "why-bhutan-asks-you-to-slow-down",
    title: "Why Bhutan asks you to slow down",
    category: "Bhutan",
    date: "2026-07-02",
    readTime: "6 min read",
    scene: "bhutan",
    excerpt: "A country that limits visitor numbers on purpose, and what that means for the way you travel there.",
    body: [
      "Bhutan has chosen a different model of tourism. A sustainable development fee keeps numbers low, and visitors travel with a licensed guide.",
      "The result is a country where the dzongs still feel like working monasteries, where walking trails are quiet and where your guide becomes, by the end, a friend.",
      "We build Bhutan itineraries with fewer stops and more time: a full day in each valley, walks that end in farmhouse kitchens, and space for the unplanned conversations that are the real reason to come.",
    ],
  },
  {
    slug: "leopards-of-yala",
    title: "Waiting for leopards in Yala",
    category: "Wildlife",
    date: "2026-03-11",
    readTime: "5 min read",
    scene: "yala-leopard",
    excerpt: "Patience, a good naturalist and the right block of the park. Notes from the dry zone of southern Sri Lanka.",
    body: [
      "Yala is known for its leopards, but the busiest blocks can feel crowded at a sighting. We prefer the quieter zones, longer drives and a naturalist who knows when to wait.",
      "The best hours are early morning and late afternoon. In between, there is the coast, a long lunch and the sound of the sea.",
    ],
  },
];

export function getArticle(slug) {
  return journal.find((a) => a.slug === slug);
}

export function formatDate(iso) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
