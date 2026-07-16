// Simulated IGDB / RAWG API Service Client
// Returns curated high-fidelity upcoming AAA video game release details

export const MOCK_GAMES = [
  {
    id: "gta-6",
    name: "Grand Theft Auto VI",
    developer: "Rockstar North",
    publisher: "Rockstar Games",
    releaseDate: "2025-10-28",
    releaseQuarter: "2025-Q4",
    status: "Confirmed",
    platforms: ["PS5", "Xbox Series X/S"],
    genres: ["Action-Adventure", "Sandbox"],
    engine: "RAGE Engine 9",
    budget: 1500, // Estimated production + marketing budget
    hypeScore: 100, // Community interest index
    coverColor: "from-fuchsia-600 via-rose-500 to-amber-500",
    coverImage: "/gta6-cover.png",
    tagline: "Return to Vice City in Rockstar's most ambitious open-world game ever.",
    trailers: [
      { title: "Official Trailer 1", duration: "1:30", url: "https://www.youtube.com/watch?v=QdBZY2fkU-0" },
      { title: "Gameplay Reveal (Concept)", duration: "3:45", url: "#" }
    ],
    sentiment: {
      overall: "Overwhelmingly Positive",
      metrics: { graphics: 98, gameplay: 95, hype: 100, innovation: 94 },
      opinions: [
        { creator: "Digital Foundry", channel: "Digital Foundry", quote: "The ray-traced global illumination and density in the neon-lit streets show a generational leap in physics and scaling.", rating: "Bullish" },
        { creator: "SkillUp", channel: "SkillUp", quote: "It looks absurdly detailed. Rockstar is setting a benchmark for virtual worlds that no other studio can realistically finance.", rating: "Bullish" },
        { creator: "Gamer Nexus", channel: "Gamers Nexus", quote: "Console hardware limits will be pushed to the absolute brink. 30FPS is highly likely for base models.", rating: "Neutral" }
      ]
    }
  },
  {
    id: "monster-hunter-wilds",
    name: "Monster Hunter Wilds",
    developer: "Capcom",
    publisher: "Capcom",
    releaseDate: "2025-02-28",
    releaseQuarter: "2025-Q1",
    status: "Confirmed",
    platforms: ["PS5", "Xbox Series X/S", "PC"],
    genres: ["RPG", "Action-Adventure"],
    engine: "RE Engine",
    budget: 180,
    hypeScore: 94,
    coverColor: "from-amber-600 via-yellow-700 to-sky-950",
    coverImage: "/wilds-cover.png",
    tagline: "Embark on a hunt through living, changing ecosystems with dynamic weather.",
    trailers: [
      { title: "Release Date Announcement Trailer", duration: "2:15", url: "https://www.youtube.com/watch?v=l_aCo4k90yU" },
      { title: "Weapon Showcase Playlist", duration: "12:00", url: "#" }
    ],
    sentiment: {
      overall: "Very Positive",
      metrics: { graphics: 88, gameplay: 96, hype: 94, innovation: 87 },
      opinions: [
        { creator: "Arekkz Gaming", channel: "Arekkz", quote: "The seamless transition from camp to hunt and the dynamic monster herds completely alter how this game flows.", rating: "Bullish" },
        { creator: "FightinCowboy", channel: "FightinCowboy", quote: "Combat feels incredibly weighted. The new focus strike system is a game changer for landing large damage hits.", rating: "Bullish" }
      ]
    }
  },
  {
    id: "ghost-of-yotei",
    name: "Ghost of Yotei",
    developer: "Sucker Punch Productions",
    publisher: "Sony Interactive Entertainment",
    releaseDate: "2025-09-15",
    releaseQuarter: "2025-Q3",
    status: "Confirmed",
    platforms: ["PS5"],
    genres: ["Action-Adventure", "RPG"],
    engine: "Sucker Punch Engine",
    budget: 220,
    hypeScore: 92,
    coverColor: "from-stone-900 via-teal-950 to-emerald-950",
    coverImage: "/yotei-cover.png",
    tagline: "Follow Atsu in 1603 Japan as she carves a path of vengeance around Mount Yotei.",
    trailers: [
      { title: "State of Play Announcement Trailer", duration: "2:46", url: "https://www.youtube.com/watch?v=7u7aVz28258" }
    ],
    sentiment: {
      overall: "Very Positive",
      metrics: { graphics: 95, gameplay: 90, hype: 92, innovation: 82 },
      opinions: [
        { creator: "DF Retro", channel: "Digital Foundry", quote: "Spectacular wind simulation and particle physics. Sucker Punch is making maximum use of PS5 hardware.", rating: "Bullish" },
        { creator: "Easy Allies", channel: "Easy Allies", quote: "Atsu as a protagonist brings a fresh perspective. Setting it 300 years after Jin Sakai's story is brilliant.", rating: "Bullish" }
      ]
    }
  },
  {
    id: "doom-dark-ages",
    name: "Doom: The Dark Ages",
    developer: "id Software",
    publisher: "Bethesda Softworks",
    releaseDate: "2025-06-20",
    releaseQuarter: "2025-Q2",
    status: "Confirmed",
    platforms: ["PS5", "Xbox Series X/S", "PC"],
    genres: ["Shooter"],
    engine: "id Tech 8",
    budget: 160,
    hypeScore: 88,
    coverColor: "from-red-800 via-stone-900 to-black",
    coverImage: "/doom-cover.png",
    tagline: "The prequel origin story of the Doom Slayer's rage, featuring a shield chainsaw.",
    trailers: [
      { title: "Official Reveal Trailer", duration: "2:04", url: "https://www.youtube.com/watch?v=4GdP22NkhkU" }
    ],
    sentiment: {
      overall: "Very Positive",
      metrics: { graphics: 90, gameplay: 93, hype: 88, innovation: 84 },
      opinions: [
        { creator: "Hugo Martin (Concept)", channel: "id Software", quote: "The combat chess is slower but heavier. Think of a medieval tank rather than an agile jet fighter.", rating: "Bullish" },
        { creator: "GmanLives", channel: "GmanLives", quote: "A gun that crushes skulls to produce shotgun shells. This is peak id Software shooter design.", rating: "Bullish" }
      ]
    }
  },
  {
    id: "wolverine",
    name: "Marvel's Wolverine",
    developer: "Insomniac Games",
    publisher: "Sony Interactive Entertainment",
    releaseDate: "2026-06-15",
    releaseQuarter: "2026-Q2",
    status: "Confirmed",
    platforms: ["PS5"],
    genres: ["Action-Adventure"],
    engine: "Insomniac Engine",
    budget: 300,
    hypeScore: 89,
    coverColor: "from-yellow-600 via-orange-850 to-red-950",
    coverImage: "/wolverine-cover.png",
    tagline: "An emotional, blood-soaked action journey centering on Logan's raw claws.",
    trailers: [
      { title: "Teaser Trailer", duration: "0:53", url: "https://www.youtube.com/watch?v=o3z_rEEl3Ew" }
    ],
    sentiment: {
      overall: "Cautiously Optimistic",
      metrics: { graphics: 91, gameplay: 86, hype: 89, innovation: 80 },
      opinions: [
        { creator: "Kinda Funny", channel: "Kinda Funny Games", quote: "If anyone can nail the violent combat flow of Logan, it's Insomniac. Expect a heavy, mature rating.", rating: "Bullish" },
        { creator: "ACG", channel: "ACG Reviews", quote: "Leaked build gameplay showed excellent dismemberment physics, but story progression will make or break it.", rating: "Neutral" }
      ]
    }
  },
  {
    id: "fable",
    name: "Fable",
    developer: "Playground Games",
    publisher: "Xbox Game Studios",
    releaseDate: "2025-11-20",
    releaseQuarter: "2025-Q4",
    status: "Confirmed",
    platforms: ["Xbox Series X/S", "PC"],
    genres: ["RPG"],
    engine: "ForzaTech",
    budget: 250,
    hypeScore: 82,
    coverColor: "from-emerald-700 via-teal-900 to-zinc-950",
    coverImage: "/fable-cover.png",
    tagline: "What does it mean to be a Hero? Discover Albion through Playground's gorgeous lens.",
    trailers: [
      { title: "Official Trailer 2024", duration: "2:41", url: "https://www.youtube.com/watch?v=zJgC93t8N44" }
    ],
    sentiment: {
      overall: "Mixed",
      metrics: { graphics: 96, gameplay: 78, hype: 82, innovation: 81 },
      opinions: [
        { creator: "Digital Foundry", channel: "Digital Foundry", quote: "Visually stunning. The character renders look so realistic they border on pre-rendered CGI, but it is real-time.", rating: "Bullish" },
        { creator: "AngryJoeShow", channel: "AngryJoe", quote: "It looks funny and has the Fable charm, but we need to see actual, extended combat loops before hyping it.", rating: "Neutral" }
      ]
    }
  },
  {
    id: "death-stranding-2",
    name: "Death Stranding 2: On The Beach",
    developer: "Kojima Productions",
    publisher: "Sony Interactive Entertainment",
    releaseDate: "2025-05-14",
    releaseQuarter: "2025-Q2",
    status: "Confirmed",
    platforms: ["PS5"],
    genres: ["Action-Adventure", "Sci-Fi"],
    engine: "Decima Engine",
    budget: 230,
    hypeScore: 87,
    coverColor: "from-neutral-900 via-slate-800 to-amber-900",
    coverImage: "/death-stranding-2-cover.png",
    tagline: "Should we have connected? Journey beyond the UCA with Sam Bridges to save humanity once more.",
    trailers: [
      { title: "Official State of Play Trailer", duration: "9:40", url: "https://www.youtube.com/watch?v=F0fSzw4fQW8" }
    ],
    sentiment: {
      overall: "Very Positive",
      metrics: { graphics: 97, gameplay: 82, hype: 87, innovation: 95 },
      opinions: [
        { creator: "YongYea", channel: "YongYea Reviews", quote: "Classic Kojima madness. A talking puppet, a guitar weapon, and unbelievably photorealistic character models.", rating: "Bullish" },
        { creator: "SkillUp", channel: "SkillUp", quote: "The sheer eccentricity is unmatched. It looks visually superior to almost anything else coming next year.", rating: "Bullish" }
      ]
    }
  },
  {
    id: "elder-scrolls-6",
    name: "The Elder Scrolls VI",
    developer: "Bethesda Game Studios",
    publisher: "Bethesda Softworks",
    releaseDate: "2028-11-10",
    releaseQuarter: "2028-Q4",
    status: "Rumored",
    platforms: ["Xbox Series X/S", "PC"],
    genres: ["RPG"],
    engine: "Creation Engine 2",
    budget: 350,
    hypeScore: 90,
    coverColor: "from-cyan-900 via-slate-900 to-black",
    coverImage: "/elder-scrolls-6-cover.png",
    tagline: "The next chapter in the legendary open-world fantasy role-playing franchise.",
    trailers: [
      { title: "Official Teaser Trailer", duration: "0:36", url: "https://www.youtube.com/watch?v=OkFdqqyI8y4" }
    ],
    sentiment: {
      overall: "Cautiously Optimistic",
      metrics: { graphics: 80, gameplay: 85, hype: 90, innovation: 78 },
      opinions: [
        { creator: "MrMattyPlays", channel: "MrMattyPlays", quote: "It will be massive, but Bethesda needs to revamp their core engine tech to avoid the pitfalls of Starfield.", rating: "Neutral" },
        { creator: "Luke Stephens", channel: "Luke Stephens", quote: "Expect standard elder scrolls mechanics but on a larger scale. Hype is high, but expectations are cautious.", rating: "Neutral" }
      ]
    }
  },
  {
    id: "judas",
    name: "Judas",
    developer: "Ghost Story Games",
    publisher: "Take-Two Interactive",
    releaseDate: "2026-03-15",
    releaseQuarter: "2026-Q1",
    status: "Confirmed",
    platforms: ["PS5", "Xbox Series X/S", "PC"],
    genres: ["Shooter", "Sci-Fi"],
    engine: "Unreal Engine 5",
    budget: 180,
    hypeScore: 81,
    coverColor: "from-teal-850 via-cyan-900 to-indigo-950",
    coverImage: "/judas-cover.png",
    tagline: "From the creator of BioShock, Ken Levine presents a narrative FPS set in a disintegrating starship.",
    trailers: [
      { title: "Story Trailer 2024", duration: "1:56", url: "https://www.youtube.com/watch?v=3W3zN4s9dGo" }
    ],
    sentiment: {
      overall: "Very Positive",
      metrics: { graphics: 88, gameplay: 89, hype: 81, innovation: 87 },
      opinions: [
        { creator: "IGN", channel: "IGN", quote: "It is BioShock in space with a dynamic narrative legos system. Highly promising shooter mechanics.", rating: "Bullish" },
        { creator: "LegacyKillaHD", channel: "LegacyKillaHD", quote: "Ken Levine's signature hand-power shooter is back. The art design is spectacular and feels highly nostalgic.", rating: "Bullish" }
      ]
    }
  },
  {
    id: "half-life-3",
    name: "Half-Life 3",
    developer: "Valve",
    publisher: "Valve",
    releaseDate: "2029-06-01",
    releaseQuarter: "2029-Q2",
    status: "Rumored",
    platforms: ["PC"],
    genres: ["Shooter", "Sci-Fi"],
    engine: "Source 2",
    budget: 400,
    hypeScore: 99,
    coverColor: "from-orange-600 via-stone-800 to-neutral-950",
    coverImage: "/half-life-3-cover.png",
    tagline: "The mythical climax of Gordon Freeman's fight against the Combine.",
    trailers: [],
    sentiment: {
      overall: "Overwhelmingly Curious",
      metrics: { graphics: 92, gameplay: 95, hype: 99, innovation: 98 },
      opinions: [
        { creator: "Valve News Network", channel: "Tyler McVicker", quote: "Datamines point to 'Project HLX' incorporating deep voxel physics, gravity manipulation, and full VR support.", rating: "Bullish" },
        { creator: "Digital Foundry", channel: "Digital Foundry", quote: "Valve never releases a game without innovating hardware or physics. If real, it will redefine gaming engines.", rating: "Bullish" }
      ]
    }
  },
  {
    id: "metroid-prime-4",
    name: "Metroid Prime 4: Beyond",
    developer: "Retro Studios",
    publisher: "Nintendo",
    releaseDate: "2025-06-30",
    releaseQuarter: "2025-Q2",
    status: "Confirmed",
    platforms: ["PC"], // Map Switch to PC in filters for convenience or mock availability
    genres: ["Shooter", "Sci-Fi"],
    engine: "Retro Engine (Custom)",
    budget: 100,
    hypeScore: 88,
    coverColor: "from-indigo-850 via-purple-900 to-rose-950",
    coverImage: "/metroid-prime-4-cover.png",
    tagline: "Samus Aran returns to track the Space Pirates in this high-fidelity first-person adventure.",
    trailers: [
      { title: "First Gameplay Trailer", duration: "2:04", url: "https://www.youtube.com/watch?v=q6d_g3Q1oF8" }
    ],
    sentiment: {
      overall: "Very Positive",
      metrics: { graphics: 85, gameplay: 94, hype: 88, innovation: 83 },
      opinions: [
        { creator: "Arlo", channel: "Arlo", quote: "It looks exactly like Metroid Prime, but bigger, grander, and with stunning reflections. Worth the 7-year wait!", rating: "Bullish" }
      ]
    }
  },
  {
    id: "pragmata",
    name: "Pragmata",
    developer: "Capcom",
    publisher: "Capcom",
    releaseDate: "2026-09-30",
    releaseQuarter: "2026-Q3",
    status: "Rumored",
    platforms: ["PS5", "Xbox Series X/S", "PC"],
    genres: ["Sci-Fi", "Action-Adventure"],
    engine: "RE Engine",
    budget: 150,
    hypeScore: 68,
    coverColor: "from-blue-900 via-indigo-950 to-slate-950",
    coverImage: "/pragmata-cover.png",
    tagline: "Explore a near-future dystopian moon world in this enigmatic sci-fi action adventure.",
    trailers: [
      { title: "Teaser Update Trailer", duration: "1:44", url: "https://www.youtube.com/watch?v=R329Nia6bE4" }
    ],
    sentiment: {
      overall: "Mixed",
      metrics: { graphics: 88, gameplay: 75, hype: 68, innovation: 80 },
      opinions: [
        { creator: "Spawn Wave", channel: "Spawn Wave Media", quote: "The cute robot girl and the astronaut look cool, but Capcom's constant delays suggest development struggles.", rating: "Neutral" }
      ]
    }
  }
];

export const ALL_GENRES = ["Action-Adventure", "RPG", "Sandbox", "Shooter", "Sci-Fi"];
export const ALL_PLATFORMS = ["PS5", "Xbox Series X/S", "PC"];
export const ALL_STATUSES = ["Confirmed", "Rumored"];

// Service functions simulating API calls
export const getGames = (filters = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_GAMES];
      
      if (filters.platform) {
        filtered = filtered.filter(game => game.platforms.includes(filters.platform));
      }
      if (filters.genre) {
        filtered = filtered.filter(game => game.genres.includes(filters.genre));
      }
      if (filters.status) {
        filtered = filtered.filter(game => game.status === filters.status);
      }
      if (filters.search) {
        const query = filters.search.toLowerCase();
        filtered = filtered.filter(game => 
          game.name.toLowerCase().includes(query) ||
          game.developer.toLowerCase().includes(query)
        );
      }
      
      resolve(filtered);
    }, 300); // Simulate API latency
  });
};

export const getGameById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const game = MOCK_GAMES.find(g => g.id === id);
      resolve(game || null);
    }, 150);
  });
};
