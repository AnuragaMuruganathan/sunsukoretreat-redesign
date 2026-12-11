export const WHATSAPP = "6281339009029";
export const PHONE = "+62 813-3900-9029";
export const EMAIL = "contact@sunsukoretreat.com";
export const ADDRESS = ["Jalan Seririt – Gilimanuk, Gang Sahadewa", "Pemuteran, North West Bali 81155"];
export const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Sun+Suko+Boutique+Retreat+Pemuteran";

export const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { id: "rooms", label: "Rooms" },
  { id: "restaurant", label: "Restaurant" },
  { id: "spa", label: "Spa" },
  { id: "yoga", label: "Yoga" },
  { id: "retreats", label: "Retreats" },
  { id: "experiences", label: "Experiences" },
  { id: "vibe", label: "Our vibe" },
  { id: "contact", label: "Contact" },
];

export type Room = {
  id: string;
  name: string;
  category: "Suite" | "Premium" | "Supreme" | "Deluxe";
  text: string;
  size: string;
  bed: string;
  view: string;
  guests: string;
  price: string;
  images: [string, string, string];
};

export const ROOMS: Room[] = [
  {
    id: "queen", name: "Queen Suite", category: "Suite",
    text: "Second-floor suite of recycled teakwood, a marble and mosaic bathroom and a private balcony facing the mountains.",
    size: "80 m²", bed: "King + 2 singles", view: "Pool & hills", guests: "4 guests", price: "3,300,000",
    images: ["queen-1", "queen-2", "queen-3"],
  },
  {
    id: "bird", name: "Bird Suite", category: "Suite",
    text: "Our most spacious room, ideal for families, with a sun-bed balcony looking out to the mountains.",
    size: "99 m²", bed: "King + 2 singles", view: "Pool & mountains", guests: "4 guests", price: "4,000,000",
    images: ["bird-1", "bird-2", "bird-3"],
  },
  {
    id: "batik", name: "Batik Premium", category: "Premium",
    text: "A spacious upper-floor room with a huge private balcony and an oriental-touch bathroom.",
    size: "65 m²", bed: "King", view: "Pool & hills", guests: "2 adults", price: "2,750,000",
    images: ["batik-1", "batik-2", "batik-3"],
  },
  {
    id: "owl", name: "Owl Premium", category: "Premium",
    text: "A rebuilt Javanese teakwood house with warm wooden floors and a bathroom of wood and natural stone.",
    size: "65 m²", bed: "Queen", view: "Pool & hills", guests: "2 adults", price: "2,750,000",
    images: ["owl-1", "owl-3", "owl-2"],
  },
  {
    id: "purity", name: "Purity Supreme", category: "Supreme",
    text: "Soft tones for pure relaxation, with an open-air shower and double washbasin.",
    size: "65 m²", bed: "King or twin", view: "Pool", guests: "2 guests", price: "2,200,000",
    images: ["purity-1", "purity-2", "purity-3"],
  },
  {
    id: "kijang", name: "Kijang Supreme", category: "Supreme",
    text: "Warm and colourful in the heart of the resort, with an open-air shower and the best view.",
    size: "65 m²", bed: "King", view: "Pool", guests: "2 guests", price: "2,200,000",
    images: ["kijang-1", "kijang-2", "kijang-3"],
  },
  {
    id: "lovers", name: "Lovers Supreme", category: "Supreme",
    text: "Dedicated to lovebirds: warm red accents and a very spacious open-air bathroom.",
    size: "60 m²", bed: "Queen", view: "Pool & garden", guests: "2 guests", price: "2,200,000",
    images: ["lovers-1", "lovers-2", "lovers-3"],
  },
  {
    id: "dragon", name: "Dragon Deluxe", category: "Deluxe",
    text: "A colourful, balancing room with a mountain-view bathroom and a rainbow-stone shower.",
    size: "50 m²", bed: "King or twin", view: "Pool", guests: "2 guests", price: "1,820,000",
    images: ["dragon-1", "dragon-2", "dragon-3"],
  },
  {
    id: "palm", name: "Palm Deluxe", category: "Deluxe",
    text: "The restful energy of green, with an open-air shower in natural stone.",
    size: "50 m²", bed: "King or twin", view: "Pool", guests: "2 adults", price: "1,820,000",
    images: ["palm-1", "palm-2", "palm-3"],
  },
  {
    id: "atlantis", name: "Atlantis Deluxe", category: "Deluxe",
    text: "Underwater blues for deep relaxation and a cosy indoor shower.",
    size: "50 m²", bed: "King or twin", view: "Garden", guests: "2 guests", price: "1,820,000",
    images: ["atlantis-1", "atlantis-2", "atlantis-3"],
  },
];

export type Pack = { name: string; items: string[] };
export type Duration = { id: string; label: string; from: string; image: string; packs: Pack[] };

const welcome = "Welcome drink, refreshing towel and fruit basket";

export const RETREATS: Duration[] = [
  {
    id: "4n", label: "4 nights", from: "$450", image: "yoga-4",
    packs: [
      {
        name: "Culture, active & relax",
        items: [welcome, "4 nights in a deluxe room with breakfast", "Free-flow infused water and tea", "60-minute Balinese massage", "Cooking class with dinner", "Batu Kursi temple trek at sunset", "Temple tour"],
      },
      {
        name: "Yoga & spiritual wellbeing",
        items: [welcome, "4 nights in a deluxe room with breakfast", "Daily morning healthy shot", "Free-flow infused water and tea", "60-minute Balinese massage", "Batu Kursi temple trek at sunset", "Temple visit and holy water purification", "Daily yoga & meditation, 1.5 hours"],
      },
      {
        name: "Yoga & active",
        items: [welcome, "4 nights in a deluxe room with breakfast", "Morning healthy shots", "Fresh coconut water detox", "Free-flow infused water and tea", "60-minute Balinese massage", "Snorkelling at Menjangan Island", "Batu Kursi temple trek at sunset", "Daily yoga & meditation, 1.5 hours"],
      },
      {
        name: "Body & soul",
        items: [welcome, "4 nights in a deluxe room with breakfast", "Daily morning healthy shot", "Free-flow infused water and tea", "60-minute Balinese massage", "90-minute lymph drainage massage", "Temple visit and holy water purification", "Daily yoga & meditation, 1.5 hours"],
      },
    ],
  },
  {
    id: "7n", label: "6–7 nights", from: "$950", image: "yoga-3",
    packs: [
      {
        name: "6 nights yoga",
        items: [welcome, "6 nights in a deluxe room with breakfast", "5 half-board two-course dinners", "60-minute Balinese massage", "60-minute aromatherapy massage & body scrub", "6 yoga & meditation classes, 1.5 hours"],
      },
      {
        name: "7 nights yoga",
        items: [welcome, "7 nights in a deluxe room with breakfast", "6 half-board two-course dinners", "Daily fresh coconut water", "Free-flow infused water and tea", "60-minute hot stone massage", "Beauty facial or foot reflexology", "90-minute aromatherapy massage & scrub", "Batu Kursi soft trek", "7 yoga & meditation classes, 1.5 hours"],
      },
      {
        name: "Detox",
        items: [welcome, "7 nights in a deluxe room with breakfast", "Alkaline & detox half board, twice", "Vegetarian full board, twice", "3 days of porridge or detox diet", "Healthy shots morning and evening", "Daily fresh coconut water", "60-minute hot stone massage", "90-minute Ayurvedic detox massage & alkaline bath", "Natural detox facial", "90-minute detox body scrub massage", "Alkaline foot ritual reflexology", "Jungle temple visit & holy water purification", "Batu Kursi soft trek", "7 yoga & meditation classes, 1.5 hours"],
      },
    ],
  },
];

export const EXPERIENCES = [
  { name: "Menjangan snorkelling & diving", text: "Coral gardens, the biorock reef and crystal-clear water.", image: "exp-snorkel" },
  { name: "Batu Kursi trekking", text: "A 30-minute hike over the sacred hills at sunrise or sunset.", image: "exp-batukursi" },
  { name: "Mount Ijen", text: "The famous blue flame and sunrise across the strait in Java.", image: "exp-ijen" },
  { name: "Sunset boat trip", text: "Sail Pemuteran bay and stop on a sandbank at low tide.", image: "exp-boat" },
  { name: "Temple tour", text: "Pulaki, Pura Pabean and the gate of Melanting Temple.", image: "exp-temple" },
  { name: "Pasir Putih Beach Club", text: "White sand and turquoise water beside the national park.", image: "exp-pasirputih" },
  { name: "Pemuteran beach", text: "Volcanic sand, calm water and fresh coconuts.", image: "exp-beach" },
  { name: "The journey north", text: "Rice fields, Ulun Danu temple and the twin lakes on the way.", image: "exp-journey" },
  { name: "Water shiatsu", text: "Floating bodywork in warm water for deep release.", image: "exp-shiatsu" },
  { name: "Sound healing", text: "Singing bowls and harmonic instruments to calm the mind.", image: "exp-sound" },
  { name: "Holy water purification", text: "A Balinese cleansing ritual at the forest Belatung Temple.", image: "exp-holywater" },
  { name: "Card reading", text: "A private oracle-card session for clarity and reflection.", image: "exp-card" },
];

export const GALLERY_A = ["gal-5", "gal-1", "gal-14", "gal-10", "gal-3", "gal-16", "gal-8", "gal-13", "gal-6"];
export const GALLERY_B = ["gal-15", "gal-7", "gal-4", "gal-11", "yoga-1", "gal-9", "gal-2", "gal-18", "gal-12"];

export const GALLERY_ALT: Record<string, string> = {
  "gal-1": "Guests relaxing on daybeds by the pool",
  "gal-2": "Guest by the turquoise pool",
  "gal-3": "Aerial view of the pool and sun loungers",
  "gal-4": "Guest floating in the pool from above",
  "gal-5": "Pool with colourful umbrellas and loungers",
  "gal-6": "Friends on a carved daybed",
  "gal-7": "Sun Suko team members by the pool",
  "gal-8": "Garden, bougainvillea and the pool",
  "gal-9": "Family at a carved Balinese doorway",
  "gal-10": "Guests in the lounge under Buddha paintings",
  "gal-11": "The resort cat napping in the restaurant",
  "gal-12": "Table set for dinner with candles",
  "gal-13": "Sun Suko sign at the entrance",
  "gal-14": "Sunrise over the open yoga hall",
  "gal-15": "Stone path through the resort at dusk",
  "gal-16": "Teakwood restaurant interior",
  "yoga-1": "Guest in a yoga backbend in the open hall",
  "gal-18": "The Sun Suko team in Balinese dress",
};
