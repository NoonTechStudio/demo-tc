const FB = "https://firebasestorage.googleapis.com/v0/b/traveling-agency-9cf35.appspot.com/o/";
const img = (file: string, token: string) => `${FB}${file}?alt=media&token=${token}`;
const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`;

export const CONTACT = {
  // MeridianGrid, until the client confirms. Client: 93721 21718
  phone: "8000403090",
  phoneIntl: "918000403090",
  email: "trekkersclan@gmail.com",
  instagram: "https://www.instagram.com/trekkers_clan/",
  facebook: "https://www.facebook.com/people/Trekkers-clan/61554947372557/",
  youtube: "https://www.youtube.com/@Trekkersclan",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(message)}`;

/* ------------------------------------------------------------------ */
/* Full packages (with detail pages)                                   */
/* ------------------------------------------------------------------ */

export type ItineraryDay = { day: string; title: string; description: string };

export type Package = {
  slug: string;
  title: string;
  tagline: string;
  region: string;
  category: string;
  difficulty: "Easy" | "Moderate" | "Difficult";
  duration: string;
  nights: number;
  days: number;
  price: number | null;
  hero: string;
  gallery: string[];
  route: string[];
  overview: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  thingsToCarry: string[];
  bestTime: string;
  groupType: string;
};

export const PACKAGES: Package[] = [
  {
    slug: "bhutan",
    title: "Bhutan",
    tagline: "Embrace the serenity of the Himalayas",
    region: "International",
    category: "Tour",
    difficulty: "Moderate",
    duration: "5N | 6D",
    nights: 5,
    days: 6,
    price: null,
    hero: img("bhutan.webp", "e7937ca2-1440-453c-bd45-f4361e1be4ff"),
    // NOTE: the live site's Bhutan gallery contains Meghalaya/airport photos.
    // These free Unsplash images are placeholders until the client shares their own Bhutan shots.
    gallery: [
      unsplash("photo-1578556881786-851d4b79cb73"), // Paro Taktsang (Tiger's Nest)
      unsplash("photo-1608659377506-3b4fec4f7634"), // Buddha statue
      unsplash("photo-1580649851649-992b28f56e98"), // Dzong by the river
      unsplash("photo-1650747858910-5d48a4116296"), // Suspension bridge
      unsplash("photo-1617469165786-8007eda3caa7"), // Monastery above misty ridges
      unsplash("photo-1605904583059-7880dad25595"), // Monk in a dzong corridor
    ],
    route: ["Paro", "Thimphu", "Dochula Pass", "Punakha", "Paro", "Tiger's Nest"],
    overview: [
      "Bhutan, officially the Kingdom of Bhutan, is a small, landlocked country in the Himalayas between India and China. Steep mountains and deep valleys shape a land of scattered villages, and its name, Druk Yul, means \u201cLand of the Thunder Dragon\u201d.",
      "The kingdom is blessed with alpine valleys, historic monasteries and slopes blanketed by high-altitude dwarf bamboo. To many travellers Bhutan is the happiest place on earth, thanks to its unique philosophy of Gross National Happiness \u2014 measuring the well-being of its citizens rather than economic output alone.",
    ],
    highlights: [
      "Explore the quaint capital Thimphu, the historic Punakha Dzong and hike to the iconic Tiger's Nest Monastery.",
      "Breathtaking, far-reaching mountain views, terraced farmland and dramatic river valleys.",
      "Glittering streams, prayer-flag ridgelines and the 108 chortens of Dochula Pass.",
      "Tranquillity, culture and natural beauty in one of the world's most peaceful nations.",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrive in Paro \u00b7 Drive to Thimphu",
        description:
          "Our representative greets you on arrival and we drive to Thimphu along the Paro Chhu and Wang Chhu rivers. Check in, freshen up and take an easy evening walk through the capital's lively centre.",
      },
      {
        day: "Day 02",
        title: "Thimphu sightseeing",
        description:
          "Visit the giant Buddha Dordenma overlooking the valley, the National Memorial Chorten, the Folk Heritage Museum and the majestic Tashichho Dzong. Evening free to explore local handicraft markets.",
      },
      {
        day: "Day 03",
        title: "Thimphu \u2192 Punakha via Dochula Pass",
        description:
          "Cross Dochula Pass (3,100 m) with its 108 memorial chortens and sweeping Himalayan views on a clear day. Descend to Punakha to visit the stunning Punakha Dzong at the confluence of two rivers and walk to Chimi Lhakhang.",
      },
      {
        day: "Day 04",
        title: "Punakha \u2192 Paro",
        description:
          "Drive back west to Paro. Visit Rinpung Dzong and the National Museum (Ta Dzong), then stroll through Paro's charming main street lined with traditional painted shopfronts.",
      },
      {
        day: "Day 05",
        title: "Hike to Tiger's Nest Monastery",
        description:
          "The highlight of the trip \u2014 a rewarding hike to Paro Taktsang, the Tiger's Nest, clinging to a cliff 900 m above the valley floor. Celebrate with a relaxed evening and a farewell dinner.",
      },
      {
        day: "Day 06",
        title: "Departure",
        description:
          "After breakfast, transfer for your onward journey with a heart full of mountain memories. Tashi Delek!",
      },
    ],
    inclusions: [
      "Proper 3-star hotel stays",
      "24\u00d77 on-tour assistance",
      "Pickup & drop as per itinerary",
      "All sightseeing as mentioned in the itinerary",
    ],
    thingsToCarry: [
      "Compulsory: valid ID proof (Passport or Voter ID for Indian nationals)",
      "Comfortable trekking shoes for the Tiger's Nest hike",
      "Warm layers \u2014 evenings in the valleys get chilly",
      "Modest clothing for visiting dzongs and monasteries",
    ],
    bestTime: "Mar \u2013 May, Sep \u2013 Nov",
    groupType: "Group & private departures",
  },
  {
    slug: "nepal-triangle-tour",
    title: "Nepal Triangle Tour",
    tagline: "In the heart of Kathmandu",
    region: "International",
    category: "Yatra",
    difficulty: "Easy",
    duration: "7N | 8D",
    nights: 7,
    days: 8,
    price: null,
    hero: img("nepal_triangle_tour.webp", "7e84a99d-12e5-4145-9635-fa3d94e8544e"),
    gallery: [
      img("Nepal_Triangle_Tour-1723562597740.webp", "9d1f0dd4-eddf-4c0b-942a-2f67dd84e70e"),
      img("Nepal_Triangle_Tour-1723562599458.webp", "70b327fb-0e35-45ba-a059-8f035d78c310"),
      img("Nepal_Triangle_Tour-1723562600974.webp", "b8fc035b-13f5-4741-b020-120ef21234e2"),
      img("Nepal_Triangle_Tour-1723562602462.webp", "fe0a42ab-2fae-41b8-8633-b0eb7878fc64"),
      img("Nepal_Triangle_Tour-1723562603312.webp", "11470550-289c-4a82-a900-9f3fe565d552"),
      img("Nepal_Triangle_Tour-1723562604429.webp", "c78cf0f0-5d86-4d25-8024-7872e51c6871"),
      img("Nepal_Triangle_Tour-1723562604992.webp", "f8e32fe1-a7ac-456b-bbce-e2d716156eb9"),
      img("Nepal_Triangle_Tour-1723562606044.webp", "4ddb786c-b608-41e0-93fb-a9638b7820e3"),
    ],
    route: ["Kathmandu", "Manakamana", "Pokhara", "Sarangkot", "Chitwan", "Kathmandu"],
    overview: [
      "Nepal is the cultural nerve centre of the Himalayas. Its unhurried pace and the medieval city squares of Kathmandu, Patan and Bhaktapur are the heart of the nation. The Kathmandu Valley is home to an unrivalled collection of palaces, hidden backstreet shrines and UNESCO World Heritage Sites.",
      "Elevation ranges from 60 m above sea level to the highest point on earth \u2014 Mt. Everest at 8,848 m \u2014 all within 150 km, giving everything from sub-tropical jungle to arctic peaks. This triangle takes you through the cultural Kathmandu Valley, the lakeside beauty of Pokhara and the wild jungles of Chitwan.",
    ],
    highlights: [
      "A private and customised trip.",
      "Explore the UNESCO World Heritage Sites of Kathmandu.",
      "Proximity to three of the world's ten highest mountains near Pokhara.",
      "Jungle exploration and wildlife activities at Chitwan National Park.",
      "Glorious sunrise view from Sarangkot.",
      "Exciting adventure activities in Pokhara.",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrive in Kathmandu",
        description:
          "On arrival at Kathmandu Airport you'll be greeted by our representative. After customs formalities, transfer to the hotel for check-in. Overnight in Kathmandu.",
      },
      {
        day: "Day 02",
        title: "Kathmandu sightseeing",
        description:
          "After breakfast, explore the Kathmandu Valley: Pashupatinath Temple, Boudhanath Stupa, Budhanilkantha (Sleeping Vishnu), Swayambhunath (Monkey Temple), Kathmandu Durbar Square (Living Goddess Kumari) and Bhaktapur Durbar Square. Overnight in Kathmandu.",
      },
      {
        day: "Day 03",
        title: "Kathmandu \u2192 Pokhara via Manakamana",
        description:
          "Drive to Pokhara (about 210 km, 6\u20137 hrs), visiting Manakamana Temple by cable car en route. Check in and spend the evening strolling the Lakeside night market. Overnight in Pokhara.",
      },
      {
        day: "Day 04",
        title: "Sarangkot sunrise & Pokhara sightseeing",
        description:
          "Early-morning sunrise and Himalayan views from Sarangkot hill (weather permitting) and a visit to Bindabasini Temple. After breakfast: Davis Falls, Gupteshwor Cave, Seti River, an hour's boat ride on Phewa Lake and Tal Barahi Temple. Overnight in Pokhara.",
      },
      {
        day: "Day 05",
        title: "Pokhara \u2192 Chitwan",
        description:
          "Drive to Chitwan (about 150 km, 5 hrs). Lunch on arrival, then visit a Tharu village. Evening sunset and the traditional Tharu stick dance. Overnight in Chitwan.",
      },
      {
        day: "Day 06",
        title: "Chitwan jungle activities",
        description:
          "Canoe ride on the Rapti River (crocodile watching), Elephant Breeding Centre, jungle walk and elephant bath (summer only). Evening jungle safari in the National Park. Overnight in Chitwan.",
      },
      {
        day: "Day 07",
        title: "Chitwan \u2192 Kathmandu",
        description:
          "Drive back to Kathmandu and check in. The evening is free for shopping at Thamel's buzzing tourist night market. Overnight in Kathmandu.",
      },
      {
        day: "Day 08",
        title: "Departure",
        description:
          "A relaxed morning after breakfast, then transfer to the airport in time for your onward flight.",
      },
    ],
    inclusions: [
      "Welcome drink on arrival (non-alcoholic)",
      "Assistant guide on arrival, departure & at hotels",
      "07 nights' accommodation at the respective hotels on the mentioned board basis",
      "All sightseeing and excursions as per itinerary",
      "All transfers & sightseeing by private A/C vehicle (point-to-point)",
      "Kathmandu \u2013 Pokhara \u2013 Chitwan \u2013 Kathmandu by private A/C vehicle",
      "All vehicle parking fees at attractions",
      "Jungle activities as per programme & Chitwan National Park fee",
      "All applicable taxes of the Nepal Government",
    ],
    thingsToCarry: [
      "Compulsory: valid ID proof (Passport or Voter ID for Indian nationals)",
      "Light woollens for early mornings at Sarangkot",
      "Comfortable walking shoes and a daypack",
      "Insect repellent and sunscreen for Chitwan",
    ],
    bestTime: "Oct \u2013 Apr",
    groupType: "Private & customised",
  },
];

export const getPackage = (slug: string) => PACKAGES.find((p) => p.slug === slug);

/* ------------------------------------------------------------------ */
/* Listing cards (homepage)                                            */
/* ------------------------------------------------------------------ */

export type Card = {
  title: string;
  price: number | null;
  duration: string;
  image: string;
  slug?: string;
  tag?: string;
};

export const HERO_SLIDES = [
  {
    eyebrow: "Winter Holiday Special",
    title: "Goa Tour",
    price: 3500,
    image: img("goa_tour.webp", "b81986f0-4e58-4d9c-9e90-dc33fefcb64d"),
  },
  {
    eyebrow: "Royal Tour to Rajasthan",
    title: "Rajasthan Trip",
    price: 15999,
    image: img("Feature-image-Rajasthan-tourism.webp", "bc9102cd-b4a0-40b4-a9c0-a5ad669a9c0f"),
  },
  {
    eyebrow: "Dev Bhoomi",
    title: "Himachal Pradesh",
    price: 12999,
    image: img("himachal_pradesh.webp", "626ae17e-a9f0-45ba-8b33-dd606b21ebc5"),
  },
  {
    eyebrow: "Scuba Diving & Parasailing",
    title: "Malvan Trip",
    price: 5999,
    image: img("malvan_trip.webp", "f09ebf3b-cd31-4846-820e-f1e50274f119"),
  },
];

export const INTERNATIONAL: Card[] = [
  { title: "Bhutan", price: null, duration: "5N | 6D", slug: "bhutan", tag: "Moderate", image: PACKAGES[0].hero },
  { title: "Nepal Triangle Tour", price: null, duration: "7N | 8D", slug: "nepal-triangle-tour", tag: "Easy", image: PACKAGES[1].hero },
  { title: "Bali", price: 26999, duration: "4N | 5D", image: img("bali_.webp", "fddb5724-fd99-4f77-a8b3-47996353fe1e") },
  { title: "Europe", price: null, duration: "9N | 10D", image: img("europe.webp", "0036e1c7-ee91-464b-aef3-0efa935f1812") },
  { title: "Kathmandu Tour", price: null, duration: "3N | 4D", image: img("kathmandu_tour.webp", "fea8e972-3e93-4a54-86ad-eea70dee0533") },
  { title: "Turkey", price: null, duration: "8N | 9D", image: img("turkey.webp", "a3a5efb6-fd27-4cc4-b5aa-6f2b016d50d1") },
];

export const TOP_EVENTS: Card[] = [
  { title: "Andharban Dark Forest Trek", price: 1699, duration: "1N | 1D", image: img("andharban_dark_forest_trek.webp", "1ddc3daa-bfa9-40e9-8cb9-95e3ee66cbe4") },
  { title: "Jaisalmer", price: 5999, duration: "2N | 3D", image: img("jaisalmer_.webp", "5ef8358a-68e5-4b4f-9977-657518d85e1f") },
  { title: "Shitkada Waterfall Rappelling 400 ft", price: 2400, duration: "1N | 1D", image: img("shitkada_watrfall_rappelling_400_ft.webp", "c2b4428b-bd3b-41e8-90d9-b92929bd1a94") },
  { title: "Harihar Fort Trek", price: 1099, duration: "1N | 1D", image: img("harihar_fort_trek.webp", "e3ae3870-8368-4dbd-9ee9-e7f46c4a42f9") },
  { title: "Kerala Tour", price: 13999, duration: "4N | 5D", image: img("kerala_tour.webp", "0b9541ee-8a95-44c0-aa9a-7fcd6b267b7c") },
  { title: "Kalsubai Sunrise Trek", price: 899, duration: "1N | 1D", image: img("kalsubai_sunrise_trek.webp", "09236fff-882c-4a82-abd5-7c944402e482") },
  { title: "The Pawna Lake Camping", price: 999, duration: "1N | 1D", image: img("the_pawna_lake_camping.webp", "70a6e638-d596-4dc5-a8ac-62541c39b1c9") },
  { title: "Devkund & Secret Waterfall", price: 1999, duration: "1N | 1D", image: img("devkund_secret_waterfall.webp", "1c9a30c3-d2e0-4562-a2b6-0a6168504e0b") },
];

export const HIMALAYAN: Card[] = [
  { title: "Kedarkantha Trek", price: 6999, duration: "4N | 3D", image: img("kedarkantha_trek.webp", "709de472-42df-4364-b393-fd0213d40162") },
  { title: "Dayara Bugyal", price: 7999, duration: "3N | 4D", image: img("dayara_bugyal.webp", "a24a7171-c7e4-4c7e-a880-321ca25d73f4") },
  { title: "Chopta Chandrashila Trek", price: 7500, duration: "4N | 3D", image: img("chopta_chandrashila_trek.webp", "b91e23ef-74e4-4a2b-a4fc-296e61cd26e6") },
  { title: "Brahmatal Trek", price: 8999, duration: "6D | 5N", image: img("brahmatal_trek_.webp", "be62b5bf-93fa-408b-9db0-4c8830aedce8") },
  { title: "Kuari Pass", price: 12000, duration: "6N | 5D", image: img("kuari_pass.webp", "01c86610-c4f4-48ea-aa94-25f64411d4c9") },
];

export const CATEGORIES = [
  { name: "Treks", image: img("harihar_fort_trek.webp", "e3ae3870-8368-4dbd-9ee9-e7f46c4a42f9") },
  { name: "Waterfall", image: img("kalu_waterfall.webp", "67297263-0105-4ea5-a28a-ff1a53c06ae1") },
  { name: "Adventure", image: img("lingya_waterfall_trek.webp", "1cd29da4-3538-4417-b10d-cb98365c0a4d") },
  { name: "Camping", image: img("the_pawna_lake_camping.webp", "70a6e638-d596-4dc5-a8ac-62541c39b1c9") },
  { name: "Trips", image: img("jaisalmer_.webp", "5ef8358a-68e5-4b4f-9977-657518d85e1f") },
  { name: "Yatra", image: img("kedarnath_dham_yatra.webp", "78b14acf-5fea-420f-b343-74f4dc23ffef") },
  { name: "Honeymoon", image: img("kashmir_.webp", "ab81f551-3397-45cf-80a4-5524058ba03e") },
  { name: "Tour", image: img("andaman.webp", "c360fa5f-5f0d-47bc-83f5-d3706af804f1") },
];

export const TESTIMONIALS = [
  {
    name: "Harshada",
    trip: "Jivdhan Zipline & Rappelling",
    quote:
      "All safety precautions were aptly followed. There were sufficient helmets and harnesses for all, and our harnesses were checked twice. The team was very punctual and the food was awesome and unlimited.",
  },
  {
    name: "Nupar Dalvi",
    trip: "Harihar Fort Trek",
    quote:
      "Trekkers Clan never disappointed me till now. It always feels safe and secure as a solo trekker to be part of your group. Thanks for always providing the best experience \u2014 and obviously the best food!",
  },
  {
    name: "Suman",
    trip: "Weekend Trek",
    quote:
      "Your expert guidance, enthusiasm and dedication ensured a safe and unforgettable journey. The most amazing part was the rooftop of the Jeep! Your energy, support and camaraderie made this adventure special.",
  },
  {
    name: "Aniket Khot",
    trip: "Jivdhan Valley Crossing",
    quote:
      "The entire event was well-organised, and the team's professionalism and commitment to safety were truly commendable. The breathtaking views and the adrenaline rush made it an unforgettable adventure.",
  },
  {
    name: "Ali Zafar",
    trip: "Trek with the Clan",
    quote:
      "I never thought it would be so beautiful or so memorable. You all became like my family \u2014 you didn't let me feel I was going with someone from outside. Thank you from the bottom of my heart!",
  },
];

export const formatPrice = (price: number | null) =>
  price === null ? "On request" : `\u20b9${price.toLocaleString("en-IN")}`;
