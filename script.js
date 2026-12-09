const mobileReaderQuery = "(max-width: 760px) and (orientation: portrait), (max-width: 760px) and (pointer: fine)";

const commissionEuroToDkk = 7.46038;

const illustrationArchive = [
  {
    year: 2026, event: "BOF:22",
    works: [
      { title: "ADiOS", composer: "WhiteXoon (Star* & Axya)", team: "Ultimate Ravers", credit: "Illustration with TARA#376", estimateEur: [199, 399], src: "assets/works/bof-2026-adios.webp", width: 640, height: 480, eventId: 152, entryId: 183, pv: { id: "NClgUhtzppk", credit: "PV production by other creators. My contribution: illustration only; I did not participate in PV production." } },
      {
        title: "A Cozy Cottage In A Little Glade Sheltered From The Storm", composer: "Koto Spirit", team: "Ultimate Ravers", estimateEur: [249, 549], src: "assets/works/bof-2026-cozy-cottage.webp", width: 2400, height: 1800, eventId: 152, entryId: 370,
        feature: {
          title: "Scene & Render Production",
          paragraphs: [
            "I reworked a scene from an earlier project for Koto Spirit's track. In Blender, I used Geometry Nodes for procedural trees, and post-processing effects and glass reflections to create the water's appearance.",
            "For the PV, I built day and night versions, added animated elements to both, and rendered extra key frames for the video creator to work with.",
            "I supplied the scene and rendered material. The final PV is composited by another creator."
          ]
        }
      }
    ]
  },
  {
    year: 2025, event: "BOF21",
    works: [
      { title: "Pistil as Moon", composer: "Cryo-Myosotis", team: "Deadline Impact", estimateEur: [149, 299], src: "assets/works/bof-2025-pistil-as-moon.webp", width: 2400, height: 1800, eventId: 149, entryId: 71 },
      { title: "Phantoms of the Forgotten Void", composer: "system [Σ] meets TSound", team: "Deadline Impact", status: "Work in progress · redraw", src: "assets/works/bof-2025-phantoms-wip.webp", width: 2400, height: 1800, eventId: 149, entryId: 409, legacySrc: "assets/works/otherx-6.jpg" }
    ]
  },
  {
    year: 2024, event: "BOF:TT",
    works: [
      { title: "Labradorite", composer: "Flow3ry", team: "Ultimate Ravers", estimateEur: [199, 399], src: "assets/works/bof-2024-labradorite.webp", width: 1080, height: 810, eventId: 146, entryId: 53 },
      { title: "Hollow (Full Fire BMS Edit)", composer: "TSound vs Re-went ft. Weina", team: "Deadline Impact", estimateEur: [199, 399], src: "assets/works/bof-2024-hollow.webp", width: 1232, height: 928, eventId: 146, entryId: 56 }
    ]
  },
  {
    year: 2023, event: "BOF:NT",
    works: [
      { title: "Sounds of Heartbeat", composer: "Flow3ry", team: "Deadline Impact", estimateEur: [149, 299], src: "assets/works/bof-2023-sounds-of-heartbeat.webp", width: 1920, height: 1440, eventId: 142, entryId: 29 },
      { title: "Vivid Rose", composer: "Koto Spirit", team: "Deadline Impact", credit: "Artwork not included in the original BOF submission.", entryLabel: "Original entry", estimateEur: [199, 399], src: "assets/works/bof-2023-vivid-rose.webp", width: 2400, height: 1800, eventId: 142, entryId: 504 }
    ]
  },
  {
    year: 2022, event: "BOF:ET",
    works: [
      { title: "Lem0n_5odα_!ce_7ea", composer: "TSound (re-went)", team: "Ultimate Ravers", estimateEur: [149, 349], src: "assets/works/bof-2022-lemon.webp", width: 2400, height: 1800, eventId: 140, entryId: 29 },
      { title: "A New Horizon", composer: "system [Σ]", team: "Ultimate Ravers", estimateEur: [199, 399], src: "assets/works/bof-2022-a-new-horizon.webp", width: 1664, height: 1664, eventId: 140, entryId: 31 }
    ]
  }
];

const graphicDesignWorks = [
  { title: "EZVIZ IP Design", context: "Character & graphic design", credit: "Main figure, illustration style and layout. Reference images are included in the board.", estimateEur: [249, 499], src: "assets/works/otherx-3.jpg", width: 1900, height: 779 },
  { title: "Return", context: "Poster series", credit: "Typography, art style, central poster and backgrounds.", estimateEur: [249, 499], src: "assets/works/otherx-4.jpg", width: 1900, height: 779 },
  { title: "Jungfrau", context: "Travel poster", estimateEur: [249, 399], src: "assets/works/illustration-jungfrau-train.webp", width: 2400, height: 1737,
    story: { title: "A Small Reminder", paragraphs: [
      "An illustrated memory of a train ride through the Swiss Alps.",
      "A small, carefully made poster for your desk can bring back a favourite moment and make you smile whenever you glance at it."
    ] }
  }
];

const personalIllustrations = [
  { src: "assets/works/illustration-portrait-01.webp", width: 2400, height: 1969, alt: "Painted seated figure with folded arms and a grey background", subjectHandle: null },
  { src: "assets/works/illustration-portrait-03.webp", width: 2400, height: 1919, alt: "Painted reclining figure on a chair", subjectHandle: "iamjohnnyviper" },
  { src: "assets/works/illustration-portrait-04.webp", width: 1654, height: 2400, alt: "Blue portrait study with broad brush strokes", subjectHandle: "yonazdk" },
  { src: "assets/works/illustration-portrait-05.webp", width: 1654, height: 2400, alt: "Standing figure study drawn in profile", subjectHandle: null },
  { src: "assets/works/illustration-portrait-06.webp", width: 1654, height: 2400, alt: "Colourful portrait in a green hat and patterned outfit", subjectHandle: "mikey_graceffa" },
  { src: "assets/works/illustration-portrait-07.webp", width: 1654, height: 2400, alt: "Seated figure sketch in a sleeveless shirt", subjectHandle: "christiano_jay" },
  { src: "assets/works/illustration-portrait-08.webp", width: 1578, height: 2400, alt: "Full-length painted figure with folded arms and a tied jacket", subjectHandle: "christiano_jay" }
];

const portraitCommissionRates = [
  { title: "Black & white portrait", label: "Black & white", estimateEur: [149, 199] },
  { title: "Colour portrait", label: "Colour", estimateEur: [249, 299] }
];

const projects = [
  {
    id: "grave-misunderstanding",
    title: "A Grave Misunderstanding",
    tileTitle: "A Grave Misunderstanding",
    category: "concept",
    year: "2026",
    type: "DADIU Graduation Game / Visual & UI",
    keyword: "Graduation Game",
    thumb: "assets/works/grave-cover.webp",
    frontImage: "assets/works/grave-cover.webp",
    frontIntro: "DADIU graduation game with Wiggletree Studio. Environment & visual design, UI, illustration and partial 3D modeling.",
    cardRole: "Partial 3D modeling, environment & visual design, UI and illustration.",
    images: [
      "assets/works/grave-cover.webp",
      "assets/works/grave-gameplay.webp",
      "assets/works/grave-graveyard-board.webp",
      "assets/works/grave-modeling.webp",
      "assets/works/grave-bedroom-board.webp",
      "assets/works/grave-bedroom-final.webp",
      "assets/works/grave-church-board.webp",
      "assets/works/grave-church-window.webp",
      "assets/works/grave-ui.webp",
      "assets/works/grave-certificates.webp",
      "assets/works/grave-paper-cutscene.webp"
    ],
    homeIntro: "A 3D gothic puzzle-stealth graduation game built in Unity with Wiggletree Studio at DADIU.",
    intro: "A 3D gothic puzzle-stealth graduation game built in Unity with Wiggletree Studio at DADIU.",
    sections: [
      { title: "World", text: "After a clerical mix-up at the Department of Death separates Jane Doe from her husband John Doe, players sneak through a haunted graveyard and solve puzzles to win him back." },
      { title: "My Contribution", text: "Partial 3D modeling, environment design, visual design, UI, and illustration." },
      { title: "Playable Link", text: "https://wiggletreestudio.itch.io/a-grave-misunderstanding" }
    ]
  },
  {
    id: "underwater",
    title: "Underwater",
    category: "concept",
    year: "2026",
    type: "Art Direction / Unreal Engine 5",
    keyword: "Worldbuilding",
    thumb: "assets/works/underwater-1.jpg",
    frontImage: "assets/works/underwater-final-1.jpg",
    frontIntro: "Art Direction with BA students at KADK with Unreal Engine 5.",
    cardRole: "Art direction, environment design, shaders and terrain.",
    images: [
      "assets/works/underwater-cover.jpg",
      "assets/works/underwater-env-concept.jpg",
      "assets/works/underwater-concept-flower.jpg",
      "assets/works/underwater-noise.jpg",
      "assets/works/underwater-5.jpg",
      "assets/works/underwater-mountain-1.jpg",
      "assets/works/underwater-mountain-2.jpg",
      "assets/works/underwater-final-1.jpg",
      "assets/works/underwater-mushrooms.jpg",
      "assets/works/underwater-bunker-model.jpg",
      "assets/works/underwater-lab.jpg",
      "assets/works/underwater-vault-entrance.jpg",
      "assets/works/underwater-vault-1.jpg"
    ],
    homeIntro: "Atmospheric worldbuilding and environmental design showcase built inside Unreal Engine 5.",
    intro: "This final eight-week module served as a comprehensive capstone in Art Direction, executed through a co-design pipeline alongside BA students with Unreal Engine 5.",
    sections: [
      { title: "World", text: "UNDERWATER is an atmospheric worldbuilding and environmental design showcase set in Svalbard. The project follows a survival narrative where players venture from a weathered, elevated arctic research facility into an abandoned sub-glacial mine to retrieve lost cultural archives." },
      { title: "My Contribution", text: "Shader development, terrain and level design, architectural visual logic, sea material using Single Layer Water, procedural Versicolor mushroom textures, Parallax Occlusion Mapping, and high-contrast vermilion guidance systems." },
      { title: "Design Process", text: "The Worldbuilding Mandala connected geography, infrastructure, arctic weather, bioluminescent flora, and real Svalbard facility architecture into a cohesive sub-glacial ecosystem. Terrain iterations moved from 2D noise, to Voronoi smoothing, to a custom hand-drawn heightmap." }
    ]
  },
  {
    id: "this-land",
    title: "This Land of Ours",
    category: "concept",
    year: "2025",
    type: "Point-and-click / Low-poly Unlit",
    keyword: "Art Direction",
    thumb: "assets/works/land-cover.jpg",
    images: ["assets/works/land-cover.jpg", "assets/works/land-overview.jpg", "assets/works/land-path.jpg", "assets/works/land-render.jpg", "assets/works/land-design-process.jpg"],
    homeIntro: "Art direction course at KADK, Using a Low-Poly Unlit aesthetic to explore themes of bittersweet farewells and memory.",
    cardRole: "Visual lead, environment art, level layout and UI.",
    intro: "Art direction course at KADK using a Low-Poly Unlit aesthetic to explore themes of bittersweet farewells and memory.",
    sections: [
      { title: "Task", text: "This is the end. You lead your friends through your hometown in search of the finest ingredients for your last dinner together. You must manage their anxieties, hopes, and dreams, collect ingredients, and encounter NPCs and their stories." },
      { title: "My Story", text: "The player is a male moose. Today is the last day of the breeding season. Tomorrow, players will leave the herd and return to a solitary state. The player needs to collect food based on his wife and child's expectation for their last dinner together." },
      { title: "My Contribution", text: "I acted as Visual Lead and primary Environment Artist. I authored the style guide and design document, defined the high-contrast color palette, Low-Poly Unlit aesthetic, visual language, technical constraints, level layout, prop placement, UI, HUD, and visual focal points." }
    ]
  },
  {
    id: "run-auroch",
    title: "Run, Little Auroch",
    category: "concept",
    year: "2025",
    type: "Museum Collaboration",
    keyword: "Museum Game",
    thumb: "assets/works/run-auroch-1.jpg",
    images: ["assets/works/run-auroch-1.jpg", "assets/works/run-auroch-2.jpg", "assets/works/run-auroch-3.jpg", "assets/works/run-auroch-4.jpg"],
    homeIntro: "Four-week module in collaboration with the Danish National Museum. Group project at KADK.",
    cardRole: "Animal character concept and modeling, gameplay and cover design.",
    intro: "Four-week module in collaboration with the Danish National Museum. Group project at ZSTU.",
    sections: [
      { title: "Challenge", text: "Visitors often experience cognitive overload from complex museum data and struggle to find contemporary relevance in history, asking why they should care about a big cow from 8,000 years ago." },
      { title: "Character Design", text: "To honor the historical facts, I used real bone structures and scientific illustrations provided by the museum. I reconstructed two 3D models: a juvenile calf and an adult mother, mapping body proportions and horn curvature from fossil records and close evolutionary relatives." },
      { title: "My Contribution", text: "Animal character concept and modeling, gameplay contribution, cover design, color decisions for clarity, and a prehistoric dog model adjusted from a German Shepherd asset toward the Husky-like description provided by the museum." }
    ]
  },
  {
    id: "tea-horizon",
    title: "Tea Horizon",
    category: "concept",
    year: "2023",
    type: "Graduation Project / Pixel Art",
    keyword: "Pixel World",
    thumb: "assets/works/tea-1.jpg",
    images: ["assets/works/tea-1.jpg", "assets/works/tea-2.jpg", "assets/works/tea-3.jpg", "assets/works/tea-4.jpg", "assets/works/tea-5.jpg", "assets/works/tea-6.jpg", "assets/works/tea-7.jpg", "assets/works/tea-8.jpg", "assets/works/tea-9.jpg", "assets/works/tea-10.jpg", "assets/works/tea-11.jpg"],
    intro: "Graduation project in ZSTU using pixel art to create a fresh depiction of tea garden ecology in Yunnan, China, within a fictional world.",
    cardRole: "Lead design, art direction and pixel-art production.",
    sections: [
      { title: "World", text: "The project incorporates architecture from Chinese ethnic minorities such as the Bai, Tibetan, Dai, and Yi, translating cultural motifs into a playable tea garden ecology." },
      { title: "My Contribution", text: "As Lead Designer and Art Director, I led the production pipeline from initial conceptualization to final asset integration. I defined the world-building framework, core mechanics, numerical design, user research, and interaction flows." },
      { title: "Art Direction", text: "I established the visual identity, authored architectural concepts, developed tile-based texture systems and environment sprites, and executed the detailed painting of primary buildings and environmental scenes." }
    ]
  },
  {
    id: "fyrmester",
    title: "Fyrmester: The Burden of Light",
    tileTitle: "Fyrmester",
    category: "concept",
    year: "2026",
    type: "DADIU Vertical Slice / Visual Design",
    keyword: "Visual Design",
    thumb: "assets/works/fyrmester-menu.jpg",
    frontImage: "assets/works/fyrmester-menu.jpg",
    images: [
      "assets/works/fyrmester-menu.jpg",
      "assets/works/fyrmester-poster.jpg",
      "assets/works/fyrmester-concepts.jpg",
      "assets/works/fyrmester-ui.jpg",
      "assets/works/fyrmester-modeling.jpg",
      "assets/works/fyrmester-ocean.jpg",
      "assets/works/fyrmester-gameplay-1.jpg",
      "assets/works/fyrmester-gameplay-2.jpg"
    ],
    homeIntro: "A psychological maritime thriller set in 19th-century Denmark, shaped through concept art, UI and stylized 3D.",
    cardRole: "Visual design, concept art, UI, 3D modeling and ocean shader.",
    intro: "A psychological maritime thriller set in 19th-century Denmark.",
    sections: []
  },
  {
    id: "croquis",
    title: "Croquis",
    category: "concept",
    year: "2025",
    type: "Workshop / Drawing",
    keyword: "Figure Drawing",
    thumb: "assets/works/croquis-1.jpg",
    images: [
      "assets/works/croquis-1.jpg",
      "assets/works/croquis-2.jpg",
      "assets/works/croquis-3.jpg",
      "assets/works/croquis-4.jpg",
      "assets/works/croquis-5.jpg",
      "assets/works/croquis-6.jpg",
      "assets/works/croquis-7.jpg",
      "assets/works/croquis-8.jpg",
      "assets/works/croquis-9.jpg",
      "assets/works/croquis-10.jpg",
      "assets/works/croquis-11.jpg",
      "assets/works/croquis-12.jpg",
      "assets/works/croquis-13.jpg",
      "assets/works/croquis-14.jpg",
      "assets/works/croquis-15.jpg",
      "assets/works/croquis-16.jpg"
    ],
    homeIntro: "I usually sketch with regular pencil or pen, but in the workshop I have had a lot of experience with new material and drawing techniques.",
    cardRole: "Figure drawing and material studies.",
    intro: "I usually sketch with regular pencil or pen, but in the workshop I have had a lot of experience with new material and drawing techniques.",
    sections: [
      { title: "Practice", text: "I usually sketch with regular pencil or pen, but in the workshop I have had a lot of experience with new material and drawing techniques." },
      { title: "Thanks", text: "Special thanks to Professor Helle Mie Hellesen for her constant encouragement and guidance in exploring new ways of painting." }
    ]
  },
  {
    id: "embrace",
    title: "EmbraceNest",
    category: "concept",
    year: "2025",
    type: "Product Design / Psychology",
    keyword: "Product",
    thumb: "assets/works/embrace-1.jpg",
    images: ["assets/works/embrace-1.jpg", "assets/works/embrace-2.jpg", "assets/works/embrace-3.jpg", "assets/works/embrace-4.jpg", "assets/works/embrace-5.jpg", "assets/works/embrace-6.jpg", "assets/works/embrace-7.jpg", "assets/works/embrace-8.jpg", "assets/works/embrace-9.jpg", "assets/works/embrace-10.jpg", "assets/works/embrace-11.jpg"],
    intro: "A product design project about depression rates among teenagers and the idea of relieving this phenomenon from the perspective of childhood companionship.",
    cardRole: "Product design, visual system and user journey mapping.",
    sections: [
      { title: "Focus", text: "The project combines product design, psychology, and medical supply context into a structured visual proposal." },
      { title: "Process", text: "The presentation moves through problem framing, user journey mapping, product form, and explanatory diagrams." },
      { title: "My Contribution", text: "Product positioning, visual system, user journey map, product communication, and slide-based design explanation." }
    ]
  },
  {
    id: "dont-candy",
    title: "Don't Candy Crush",
    category: "game",
    year: "2026",
    type: "Global Game Jam",
    keyword: "Game Jam",
    thumb: "assets/works/candy-icon.png",
    images: ["assets/works/candy-icon.png", "assets/works/candy-2.jpg", "assets/works/candy-3.jpg", "assets/works/candy-4.jpg", "assets/works/candy-5.jpg", "assets/works/candy-6.jpg", "assets/works/candy-7.jpg", "assets/works/candy-8.jpg"],
    intro: "Created for Global Game Jam 2026. My contribution: concept, gameplay, art direction, and modeling.",
    cardRole: "Concept, gameplay, art direction and 3D modeling.",
    sections: [
      { title: "Theme", text: "The GGJ2026 theme was Mask. It reminded me of lion masks in Chinese lion dance culture and acrobatic performances where multiple people are connected by a huge long mask." },
      { title: "Concept", text: "After discussion, we understood mask as a candy template mask, and that led us to the game." },
      { title: "My Contribution", text: "Game inspiration, 3D art, 2D art, concept design, gameplay framing, and rapid production inside the jam schedule." },
      { title: "Playable Link", text: "https://byter64.itch.io/dont-candy-crush" }
    ]
  },
  {
    id: "kanako-yock",
    title: "Kanako & Yock",
    category: "concept",
    year: "2025",
    type: "Character / Rigging",
    keyword: "Character",
    thumb: "assets/works/kanako-cover.png",
    images: ["assets/works/kanako-cover.png", "assets/works/kanako-2.jpg", "assets/works/kanako-3.jpg", "assets/works/kanako-4.jpg", "assets/works/kanako-5.jpg", "assets/works/kanako-anim-1.gif", "assets/works/kanako-anim-2.gif"],
    intro: "Individual character production work at KADK, moving from concept sketches into Blender modeling, texturing, rigging, animation, and Live Link Face facial capture.",
    cardRole: "Character concept, modeling, texturing, rigging and animation.",
    sections: [
      { title: "Process", text: "I used Blender to model the characters, build textures, set up rigging, and test animation behavior." },
      { title: "Character", text: "I created two figures, Kanako and Yock, then focused on Kanako for deeper material work and animation testing." },
      { title: "Facial Capture", text: "I used Live Link Face for facial binding and expression tests, remaking face controls so the model could show different emotions more precisely." }
    ]
  },
  {
    id: "skyward",
    title: "Skyward Legacy",
    category: "game",
    year: "2025",
    type: "Semester Project",
    keyword: "Semester",
    thumb: "assets/works/skyward-cover.png",
    images: ["assets/works/skyward-cover.png", "assets/works/skyward-detail-1.png", "assets/works/skyward-detail-2.png", "assets/works/skyward-detail-3.png", "assets/works/skyward-detail-4.png", "assets/works/skyward-detail-5.png", "assets/works/skyward-detail-6.png", "assets/works/skyward-detail-7.png", "assets/works/skyward-detail-8.png"],
    concepts: ["assets/works/skyward-concept-1.png", "assets/works/skyward-concept-2.png", "assets/works/skyward-concept-3.png", "assets/works/skyward-concept-4.png"],
    intro: "Semester project at Royal Danish Academy.",
    cardRole: "World assets, visual design, UI exploration and presentation.",
    sections: [
      { title: "Project", text: "Skyward Legacy is presented as a semester project with a strong emphasis on stylized visual language, world assets, interface moments, and presentation clarity." },
      { title: "Visual Direction", text: "The project uses floating forms, luminous motifs, and game-world materials to support a compact fantasy atmosphere." },
      { title: "My Contribution", text: "World asset direction, visual design, presentation images, interface exploration, and project documentation." }
    ]
  },
  {
    id: "mosquito-odyssey",
    title: "Mosquito Odyssey",
    category: "game",
    year: "2025",
    type: "Game Design",
    keyword: "Prototype",
    thumb: "assets/works/mosquito-1.jpg",
    images: ["assets/works/mosquito-1.jpg", "assets/works/mosquito-2.jpg", "assets/works/mosquito-3.jpg", "assets/works/mosquito-4.jpg", "assets/works/mosquito-6.jpg"],
    intro: "A small game made with Platformermaker as part of a group project at KADK. We wanted to bring the life of mosquitos to a playable game that can be enjoyed and laughed at.",
    cardRole: "Level design, backgrounds and pixel art.",
    sections: [
      { title: "My Contribution", text: "Level design, background, and overall pixel art." },
      { title: "Playable Link", text: "https://lluc-gaux.itch.io/mosquito-odyssey" }
    ]
  },
  {
    id: "light-chaser",
    title: "Light Chaser",
    category: "game",
    year: "2025",
    type: "Game Design",
    keyword: "Light",
    thumb: "assets/works/light-chaser-1.jpg",
    images: ["assets/works/light-chaser-1.jpg", "assets/works/light-chaser-3.jpg", "assets/works/light-chaser-4.jpg"],
    intro: "A small game made with Unity, in collaboration with Francis Tian in KADK. Our goal was to create a mysterious atmosphere with simple game mechanics.",
    cardRole: "Game development, level design and graphic design.",
    sections: [
      { title: "My Contribution", text: "Game development, level design, graphic design." },
      { title: "Playable Link", text: "https://mitaiiii.itch.io/light-chaser" }
    ]
  },
  {
    id: "cityplan-masters",
    title: "Cityplan Masters",
    category: "game",
    year: "2025",
    type: "Game Design",
    keyword: "Systems",
    thumb: "assets/works/cityplan-1.jpg",
    images: ["assets/works/cityplan-1.jpg", "assets/works/cityplan-2.jpg", "assets/works/cityplan-3.jpg"],
    intro: "Created in collaboration with Yannik Stamm at KADK, CityPlan Masters allows players to experience the mind-bending challenges of being a city planner.",
    cardRole: "Mechanic design, layout design and 3D modeling.",
    sections: [
      { title: "My Contribution", text: "Mechanic design, layout design, and modeling." },
      { title: "Playable Link", text: "https://byter64.itch.io/traffic-manager" }
    ]
  },
  {
    id: "warplan",
    title: "Settlementplan Masters",
    category: "game",
    year: "2025",
    type: "Game Design",
    keyword: "Strategy",
    thumb: "assets/works/warplan-1.jpg",
    images: ["assets/works/warplan-1.jpg", "assets/works/warplan-2.jpg", "assets/works/warplan-3.jpg"],
    intro: "A small game made with Unity, in collaboration with Yannik Stamm in KADK. Our goal was to create an emergent experience than can be play mutiple times.",
    cardRole: "Level design and graphic design.",
    sections: [
      { title: "My Contribution", text: "Level design, graphic design." },
      { title: "Playable Link", text: "https://byter64.itch.io/settlementplan-master" }
    ]
  },
  {
    id: "bof",
    title: "BOF Archive",
    category: "concept",
    year: "2022-2026",
    type: "Music Artwork / Cover Design",
    keyword: "Music Artwork",
    thumb: "assets/works/bof-2026-adios.webp",
    frontImage: "assets/works/bof-2026-adios.webp",
    images: illustrationArchive.flatMap(group => group.works.map(work => work.src)),
    archive: illustrationArchive,
    intro: "Music artwork, cover illustration and rendered scenes for BOF, 2022-2026.",
    cardRole: "Music artwork, cover illustration and rendered scenes.",
    sections: []
  },
  {
    id: "illustration",
    title: "Illustration",
    category: "concept",
    year: "2022-2026",
    type: "Illustration / Cover Design",
    keyword: "Illustration",
    thumb: "assets/works/illustration-cover.webp",
    frontImage: "assets/works/illustration-cover.webp",
    images: [...illustrationArchive.flatMap((group) => group.works.filter((work) => !work.placeholder).map((work) => work.src)), ...graphicDesignWorks.map((work) => work.src), ...personalIllustrations.map((work) => work.src)],
    archive: illustrationArchive,
    processImages: [],
    graphicWorks: graphicDesignWorks,
    personalIllustrations,
    portraitCommissionRates,
    legacyImages: ["assets/works/otherx-1.jpg", "assets/works/otherx-2.jpg", "assets/works/otherx-3.jpg", "assets/works/otherx-4.jpg", "assets/works/otherx-5.jpg", "assets/works/otherx-6.jpg"],
    intro: "Graphic Design Work, Render and Posters.",
    cardRole: "Illustration, music artwork and cover design.",
    sections: [
      { title: "Archive", text: "Every picture is based on the style of the music itself and the preference of the music artist." },
      { title: "Work", text: "This section collects cover-page design, illustration, music-inspired visuals, and smaller visual experiments." },
      { title: "My Contribution", text: "Illustration, cover design, mood matching, composition, and visual exploration across different media." }
    ]
  }
];

const skills = [
  { title: "Concept & 3D Visual", level: 9, text: "Character, environment, interface concept, modeling, sculpting, texturing, baking." },
  { title: "Game Planning", level: 7, text: "Storyworld design, mechanics design, systems thinking, player psychology." },
  { title: "Game Engine", level: 7, text: "Unity and Unreal Engine production with materials, levels, and prototype logic." },
  { title: "Storyboard", level: 6, text: "Visual storytelling with environment, character, camera, and readable scene structure." }
];

const uvProjectNotes = {
  "grave-misunderstanding": "PLATE 01 · EXR gothic moon sky, cinematic bedroom & church scenes, and diegetic UI kit for Wiggletree Studio.",
  "underwater": "PLATE 02 · Single Layer Water + POM Versicolor shaders · Svalbard 78°13'N reference.",
  "this-land": "PLATE 03 · Low-Poly Unlit palette & minimal-HUD navigation · KADK.",
  "run-auroch": "PLATE 04 · Reconstructed from 8,000-year-old Bos primigenius osteology · Nationalmuseet.",
  "tea-horizon": "PLATE 05 · Bai, Tibetan, Dai & Yi architectural motifs · tile-grid pixel pipeline.",
  "fyrmester": "PLATE 06 · Fresnel lens concentric UI + Blender Voronoi ocean normal maps.",
  "croquis": "PLATE 07 · Charcoal, ink & live-model gesture studies · Royal Danish Academy.",
  "embrace": "PLATE 08 · Adolescent mental-health companion product system & journey map.",
  "bof": "PLATE 09 · 2022–2026 rhythm-game covers · includes day & night scene states for BOF:22.",
  "illustration": "PLATE 10 · Swiss Alps Jungfrau poster & portrait commissions · Copenhagen.",
  "dont-candy": "PLATE 11 · GGJ 2026 'Mask' theme · rapid 3D/2D visual direction.",
  "kanako-yock": "PLATE 12 · Blender character rig + Live Link Face ARKit expression tests.",
  "skyward": "PLATE 13 · Stylized floating-form study & HUD prototypes · KADK.",
  "light-chaser": "PLATE 14 · Unity light-and-shadow mechanic prototype.",
  "mosquito-odyssey": "PLATE 15 · Platformermaker level design & pixel backgrounds.",
  "cityplan-masters": "PLATE 16 · Traffic-routing mechanics & low-poly urban models.",
  "warplan": "PLATE 17 · Emergent grid strategy prototype & graphic system."
};

const awards = [
  ["2026.12", "DADIU Graduation Game: A Grave Misunderstanding (Wiggletree Studio)."],
  ["2026.6", "Host & Game on display: Games At The Academy (Underwater & Run, Little Auroch)."],
  ["2026.2", "Global Game Jam 2026, modeling and art direction for Don't Candy Crush."],
  ["2025.9-2025.11", "BOF21 cover-page designer for Team Deadline Impact."],
  ["2025.9-2025.11", "Croquis Udstilling by Det Kongelige Akademi, works on display."],
  ["2025.2", "Collaboration with Hikvision Ezviz, brand IP figure design."],
  ["2024.9-2025.11", "BOF TT cover-page designer for Team Ultimate Ravers."],
  ["2023.9", "Multimedia Design Competition in Zhejiang Province, First Prize."]
];

const hiddenProjectIds = new Set(["mosquito-odyssey", "cityplan-masters", "warplan"]);

const worksGroups = [
  {
    label: "Concept & Visual",
    ids: ["grave-misunderstanding", "underwater", "this-land", "run-auroch", "tea-horizon", "fyrmester"]
  },
  {
    label: "Game Design",
    ids: ["dont-candy", "light-chaser", "kanako-yock", "skyward"]
  },
  {
    label: "Other Works",
    ids: ["croquis", "embrace", "bof", "illustration"]
  }
];

function byId(id) {
  return document.getElementById(id);
}

function imageTag(src, alt, className = "", dimensions = null) {
  return `<img class="${className}" src="${src}" alt="${alt}" loading="lazy" decoding="async"${dimensions ? ` width="${dimensions.width}" height="${dimensions.height}"` : ""}>`;
}

function escapeMarkup(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
}

function renderCommissionPrice(work) {
  if (!work.estimateEur) return "";
  const eur = work.estimateEur.map((value) => value.toLocaleString("en-GB")).join("&ndash;");
  const dkk = work.estimateEur.map((value) => (Math.round(value * commissionEuroToDkk / 50) * 50).toLocaleString("en-GB")).join("&ndash;");
  const href = `mailto:berryambrose2@gmail.com?subject=${encodeURIComponent(`Illustration commission - ${work.title}`)}`;
  return `<a class="case-artwork__commission" href="${href}" aria-label="Enquire about a similar commission to ${escapeMarkup(work.title)}"><span>Similar commission</span><strong>&euro;${eur}</strong><span class="case-artwork__dkk">&asymp; DKK ${dkk}</span></a>`;
}

function renderArtworkHeading(work) {
  const metadata = work.composer ? `${work.composer} · ${work.team}` : work.context || "";
  const href = work.eventId && work.entryId ? `https://manbow.nothing.sh/event/event.cgi?action=More_def&event=${work.eventId}&num=${work.entryId}` : null;
  const entry = href ? `<a class="case-artwork__entry" href="${escapeMarkup(href)}" target="_blank" rel="noopener noreferrer" aria-label="Open BOF entry for ${escapeMarkup(work.title)}" title="Open official BOF entry">${escapeMarkup(work.entryLabel || (work.status ? "Original entry" : "Entry"))} <span aria-hidden="true">&#8599;</span></a>` : "";
  return `<header class="case-artwork__heading"><div><h4>${escapeMarkup(work.title)}</h4>${metadata ? `<p>${escapeMarkup(metadata)}</p>` : ""}${work.credit ? `<p>${escapeMarkup(work.credit)}</p>` : ""}${work.status ? `<p class="case-artwork__status">${escapeMarkup(work.status)}</p>` : ""}${renderCommissionPrice(work)}</div>${entry}</header>`;
}

function renderCaseContent(content) {
  if (content.kind === "year-nav") {
    return `<nav class="case-year-nav" aria-label="Artwork years">${content.years.map(year => `<a href="#bof" data-case-year="${year}">${year}</a>`).join("")}</nav>`;
  }
  if (content.kind === "copy") {
    const keyword = content.keyword ? `<p class="case-layout__keyword">${content.keyword}</p>` : "";
    const heading = content.artworkInfo ? renderArtworkHeading(content.artworkInfo) : content.title ? `<h3>${content.title}</h3>` : "";
    return `<div class="case-layout__copy${content.artworkInfo ? " case-artwork__copy" : ""}">${keyword}${heading}${content.body ? `<div class="case-layout__body">${content.body}</div>` : ""}</div>`;
  }
  if (content.kind === "video") {
    return `<div class="case-layout__video"><iframe src="${content.src}" title="${content.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`;
  }
  if (content.kind === "placeholder") {
    const work = content.work;
    const credits = work.composer ? `<p>${escapeMarkup(work.composer)} &middot; ${escapeMarkup(work.team)}</p>` : "";
    return `<article class="case-artwork case-artwork--placeholder"><header class="case-artwork__heading"><div><h4>${escapeMarkup(work.title)}</h4>${credits}</div></header><div class="case-artwork__blank"><span>${escapeMarkup(work.status || "Reserved")}</span></div></article>`;
  }
  if (content.artwork) {
    const work = content.artwork;
    const figure = `<figure class="case-layout__media case-layout__media--natural">${imageTag(content.src, escapeMarkup(content.alt), "", work)}</figure>`;
    const pv = work.pv ? `<details class="case-artwork__pv" data-pv-id="${escapeMarkup(work.pv.id)}" data-pv-title="${escapeMarkup(work.title)} PV"><summary>Watch PV <span aria-hidden="true"></span></summary><div class="case-artwork__pv-body"><p>${escapeMarkup(work.pv.credit)}</p><div class="case-layout__video" data-artwork-player hidden></div><a class="case-artwork__entry" href="https://www.youtube.com/watch?v=${escapeMarkup(work.pv.id)}" target="_blank" rel="noopener noreferrer">Watch on YouTube &#8599;</a></div></details>` : "";
    const notes = work.feature ? `<details class="case-artwork__notes"><summary>About this work <span aria-hidden="true"></span></summary><div>${work.feature.paragraphs.map((text) => `<p>${escapeMarkup(text)}</p>`).join("")}</div></details>` : "";
    const media = pv || notes ? `<div class="case-artwork__media">${figure}${pv}${notes}</div>` : figure;
    return `<article class="case-artwork">${renderArtworkHeading(work)}${media}</article>`;
  }
  const figure = `<figure class="case-layout__media case-layout__media--${content.fit}">${imageTag(content.src, content.alt, "", content.dimensions)}</figure>`;
  if (content.personal) {
    const handle = content.subjectHandle;
    const tabIndex = content.duplicate ? ' tabindex="-1"' : "";
    const credit = typeof handle === "string" && /^[a-zA-Z0-9._]{1,30}$/.test(handle)
      ? `<p class="case-portrait__subject">Subject &middot; <a${tabIndex} href="https://www.instagram.com/${encodeURIComponent(handle)}/" target="_blank" rel="noopener noreferrer">@${escapeMarkup(handle)}</a></p>`
      : content.workLink ? `<p class="case-portrait__subject"><a${tabIndex} href="${escapeMarkup(content.workLink)}">${escapeMarkup(content.workTitle)} &#8599;</a></p>` : "";
    const ratio = content.dimensions ? content.dimensions.width / content.dimensions.height : 1;
    return `<article class="case-portrait" style="--portrait-ratio:${ratio}">${figure}${credit}</article>`;
  }
  return figure;
}

function renderCaseBlock(block, index = null) {
  const variant = block.variant ? ` case-layout--${escapeMarkup(block.variant)}` : "";
  const proof = typeof index === "number" ? ` data-uv-proof="SEC.${String(index + 1).padStart(2, "0")}"` : "";
  if (block.layout === "year-pair") {
    return `<section class="case-layout case-layout--year-pair"${proof}>${block.groups.map((group) => `<section class="case-year-group" id="year-${group.year}" aria-label="${group.year} artworks"><header class="case-layout--archive-heading">${renderCaseContent(group.heading)}</header><div class="case-layout--gallery case-year-group__works">${group.items.map(renderCaseContent).join("")}</div></section>`).join("")}</section>`;
  }
  if (block.layout === "carousel") {
    const original = block.items.map(renderCaseContent).join("");
    const duplicate = block.items.map((item) => renderCaseContent({ ...item, duplicate: true })).join("");
    return `<section class="case-layout case-layout--carousel case-portrait-carousel${variant}"${proof} aria-label="${escapeMarkup(block.label)}" tabindex="0" style="--carousel-duration:${Math.max(25, block.items.length * 3.5)}s"><div class="case-portrait-track"><div class="case-portrait-sequence" data-portrait-sequence="original">${original}</div><div class="case-portrait-sequence" aria-hidden="true">${duplicate}</div></div></section>`;
  }
  if (block.layout === "gallery") {
    return `<section class="case-layout case-layout--gallery${variant}"${proof} aria-label="${escapeMarkup(block.label || `${block.year} artworks`)}">${block.items.map(renderCaseContent).join("")}</section>`;
  }
  if (block.layout === "split") {
    return `<section class="case-layout case-layout--split${variant}"${proof}>${renderCaseContent(block.left)}${renderCaseContent(block.right)}</section>`;
  }
  return `<section class="case-layout case-layout--full${variant}"${proof}>${renderCaseContent(block.content)}</section>`;
}

function setupCaseCarousels(root) {
  root.querySelectorAll('.case-portrait-carousel').forEach((carousel) => {
    const track = carousel.querySelector('.case-portrait-track');
    const changeSpeed = (rate) => {
      track.getAnimations().forEach((animation) => animation.updatePlaybackRate(rate));
    };
    const togglePause = () => {
      const paused = carousel.dataset.paused !== "true";
      carousel.dataset.paused = String(paused);
      carousel.setAttribute("aria-label", `${carousel.dataset.label} (${paused ? "paused" : "playing"})`);
    };
    carousel.dataset.label = carousel.getAttribute("aria-label");
    carousel.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') changeSpeed(2);
    });
    carousel.addEventListener('pointerleave', () => changeSpeed(1));
    carousel.addEventListener('click', (event) => {
      if (!event.target.closest('a, button')) togglePause();
    });
    carousel.addEventListener('keydown', (event) => {
      if (event.target !== carousel || ![' ', 'Enter'].includes(event.key)) return;
      event.preventDefault();
      togglePause();
    });
  });
}

function renderSketchbook() {
  const container = byId("front-studies-images");
  if (!container || container.childElementCount || window.matchMedia(mobileReaderQuery).matches) return;

  const croquisOrder = [2, 4, 7, 9, 1, 3, 5, 6, 8, 10, 11, 12, 13, 14, 15, 16];
  const designs = ["grave-graveyard-board.webp", "underwater-env-concept-1.jpg", "fyrmester-concepts.jpg", "grave-bedroom-board.webp", "land-design-process.jpg", "auroch-baby.jpg", "grave-church-board.webp", "underwater-concept-design.jpg", "fyrmester-ui.jpg", "tea-6.jpg", "underwater-concept-flower.jpg"];
  const sketches = croquisOrder.flatMap((number, index) => [
    { src: `assets/works/croquis-${number}.jpg`, alt: `Croquis figure study ${number}`, kind: "sketch" },
    { src: `assets/works/${designs[index % designs.length]}`, alt: "Visual design and concept study", kind: "design" }
  ]);
  const track = document.createElement("div");
  track.className = "front-studies__track";
  for (let copy = 0; copy < 2; copy += 1) {
    const sequence = document.createElement("div");
    sequence.className = "front-studies__sequence";
    if (copy) sequence.setAttribute("aria-hidden", "true");
    for (const [index, sketch] of sketches.entries()) {
      const image = document.createElement("img");
      image.src = sketch.src;
      image.alt = copy ? "" : sketch.alt;
      image.dataset.studyKind = sketch.kind;
      image.loading = index < 5 && !copy ? "eager" : "lazy";
      image.decoding = "async";
      sequence.append(image);
    }
    track.append(sequence);
  }
  container.replaceChildren(track);
}

function projectCard(project, index) {
  return `
    <a class="project-card" href="works.html#${project.id}">
      <div class="project-image">${imageTag(project.thumb, project.title)}</div>
      <div class="card-body">
        <div class="meta-row"><span>Fig. ${String(index + 1).padStart(2, "0")}</span><span class="tag">${project.keyword || project.category}</span><span>${project.year}</span></div>
        <h3>${project.title}</h3>
        <p>${project.cardRole}</p>
      </div>
    </a>
  `;
}

function renderHome() {
  const featured = byId("featured-projects");
  if (featured) {
    const featuredIds = ["underwater", "this-land", "run-auroch", "tea-horizon", "croquis", "skyward"];
    const featuredProjects = featuredIds.map((id) => projects.find((project) => project.id === id)).filter(Boolean);
    featured.innerHTML = featuredProjects.map(projectCard).join("");
  }

  const skillGrid = byId("skills-grid");
  if (skillGrid) {
    skillGrid.innerHTML = skills.map((skill) => `
      <article class="skill-card">
        <div class="meta-row"><span class="tag">Skill</span></div>
        <h3>${skill.title}</h3>
        <p>${skill.text}</p>
        <div class="meter" aria-label="${skill.level} out of 10">
          ${Array.from({ length: 10 }, (_, index) => `<span class="${index < skill.level ? "is-filled" : ""}"></span>`).join("")}
        </div>
      </article>
    `).join("");
  }

  const awardsGrid = byId("awards-grid");
  if (awardsGrid) {
    awardsGrid.innerHTML = awards.map(([date, text]) => `
      <article class="award-card">
        <div class="meta-row"><span>${date}</span></div>
        <p>${text}</p>
      </article>
    `).join("");
  }
}

function setupHeadlineSlides(root = document) {
  if (!root) return;
  const selector = [
    ".front-directory__title", ".front-project__title > span", ".work-tile__label",
    ".front-studies__cta",
    ".front-rail__edition-links a", ".front-rail__contact a", ".front-mobile-contact a",
    ".document-link"
  ].join(",");
  root.querySelectorAll(selector).forEach((target) => {
    if (!target.closest("a, button, summary")) return;
    if (target.querySelector(":scope > .headline-slide-window") || !target.textContent.trim()) return;
    const viewport = document.createElement("span");
    const base = document.createElement("span");
    viewport.className = "headline-slide-window";
    base.className = "headline-slide-base";
    // Keep authored line breaks and emphasis in both visual copies.
    base.append(...target.childNodes);
    const alt = base.cloneNode(true);
    alt.className = "headline-slide-alt";
    alt.setAttribute("aria-hidden", "true");
    alt.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    viewport.append(base, alt);
    target.append(viewport);
    target.classList.add("headline-slide-target");
  });
  if (setupHeadlineSlides.initialized) return;
  setupHeadlineSlides.initialized = true;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const touch = window.matchMedia("(hover: none) and (pointer: coarse)");
  const mobile = window.matchMedia("(max-width: 1024px)");
  let idleTimer;
  let lastInteraction = 0;
  function scheduleIdleSlide() {
    window.clearTimeout(idleTimer);
    if (motion.matches || !touch.matches || !mobile.matches || document.hidden) return;
    idleTimer = window.setTimeout(() => {
      if (Date.now() - lastInteraction > 1200 && !document.querySelector(".image-viewer[open]")) {
        const visible = [...document.querySelectorAll(".headline-slide-target:not(.is-sliding)")].filter((target) => {
          const box = target.getBoundingClientRect();
          return box.width > 0 && box.height > 0 && box.top >= 0 && box.bottom <= innerHeight
            && box.left >= 0 && box.right <= innerWidth && getComputedStyle(target).visibility === "visible";
        });
        visible[Math.floor(Math.random() * visible.length)]?.classList.add("is-sliding");
      }
      scheduleIdleSlide();
    }, 4500 + Math.random() * 3500);
  }
  document.addEventListener("pointerover", (event) => {
    const target = event.target.closest(".headline-slide-target");
    if (!target || target.contains(event.relatedTarget) || event.pointerType === "touch" || motion.matches) return;
    target.classList.add("is-sliding");
  });
  document.addEventListener("animationend", (event) => {
    if (event.animationName === "headline-rise-base") event.target.closest(".headline-slide-target")?.classList.remove("is-sliding");
  });
  motion.addEventListener("change", () => {
    if (motion.matches) document.querySelectorAll(".headline-slide-target.is-sliding").forEach((target) => target.classList.remove("is-sliding"));
    scheduleIdleSlide();
  });
  touch.addEventListener("change", scheduleIdleSlide);
  mobile.addEventListener("change", scheduleIdleSlide);
  document.addEventListener("visibilitychange", scheduleIdleSlide);
  document.addEventListener("scroll", () => { lastInteraction = Date.now(); }, { passive: true, capture: true });
  document.addEventListener("pointerdown", () => { lastInteraction = Date.now(); }, { passive: true });
  window.addEventListener("pagehide", () => window.clearTimeout(idleTimer));
  window.addEventListener("pageshow", scheduleIdleSlide);
  scheduleIdleSlide();
}

// Move the existing content on phones; desktop keeps its original DOM and layout.
function setupMobileReader({ main, cover, directory, directoryToggle, list, sketch, sketchToggle }) {
  const media = window.matchMedia(mobileReaderQuery);
  const shortRailMedia = window.matchMedia("(max-height: 600px) and (orientation: landscape)");
  const grid = main.parentElement;
  const rail = byId("about");
  const intro = rail.querySelector(".front-rail__intro");
  const edition = rail.querySelector(".front-rail__edition");
  const name = intro.querySelector(".front-rail__name");
  const location = intro.querySelector(".front-rail__location");
  const kicker = intro.querySelector(".front-rail__kicker");
  const role = intro.querySelector("h2");
  const skills = intro.querySelector("p:last-child");
  const identityColumn = document.createElement("div");
  identityColumn.className = "front-mobile-identity";
  const roleColumn = document.createElement("div");
  roleColumn.className = "front-mobile-role";
  const events = rail.querySelector(".front-rail__events");
  const contact = rail.querySelector(".front-rail__contact");
  const railScroll = document.createElement("div");
  railScroll.className = "front-rail__scroll";
  const quickLinks = document.createElement("nav");
  quickLinks.className = "front-mobile-contact";
  quickLinks.setAttribute("aria-label", "Contact links");
  const profile = document.createElement("details");
  profile.className = "front-mobile-profile";
  profile.innerHTML = '<summary>Profile &amp; events <span aria-hidden="true"></span></summary>';
  const footer = document.createElement("footer");
  footer.className = "front-mobile-footer";
  footer.setAttribute("aria-label", "Contact and profile");
  const menu = document.createElement("div");
  menu.className = "front-mobile-menu";
  menu.hidden = true;
  const nodes = [rail, directory, sketch, main, intro, edition, events, contact, directoryToggle, list, name, location, kicker, role, skills];
  const slots = new Map(nodes.map((node) => {
    const slot = document.createComment("responsive position");
    node.before(slot);
    return [node, slot];
  }));
  const links = [
    contact.querySelector('a[href^="mailto:"]'),
    contact.querySelector('a[href^="tel:"]'),
    contact.querySelector('a[href*="linktr.ee"]'),
    [...contact.querySelectorAll("a")].find((link) => link.textContent.trim() === "CV"),
    contact.querySelector('a[href*="linkedin.com"]')
  ].filter(Boolean);
  const linkSlots = links.map((link) => {
    const slot = document.createComment("contact position");
    link.before(slot);
    return { link, slot, text: link.textContent };
  });
  footer.append(quickLinks, profile);
  grid.after(menu, footer);
  const title = document.createElement("span");
  title.className = "front-mobile-menu__title";
  directoryToggle.replaceChildren(title, document.createElement("span"));
  directoryToggle.lastElementChild.setAttribute("aria-hidden", "true");
  cover.tabIndex = -1;
  let compact = false;
  let desktopSketchCollapsed = grid.classList.contains("is-studies-collapsed");
  let frame = 0;
  let selectionRevision = 0;
  const toolbarHeight = 56;
  let entrance;
  let finishScroll = () => {};

  function restore(node) { slots.get(node).after(node); }

  function setMenuOpen(open, focus = false) {
    open = Boolean(open && compact && media.matches);
    menu.classList.toggle("is-open", open);
    directoryToggle.setAttribute("aria-expanded", String(open));
    if (compact) list.hidden = !open;
    if (focus) {
      (open ? list.querySelector(".is-active") || list.querySelector("button") : directoryToggle)?.focus({ preventScroll: true });
    }
  }

  function revealSelected() {
    const selected = list.querySelector(".is-active");
    if (selected) list.scrollLeft = Math.max(0, selected.offsetLeft - list.offsetLeft - 16);
  }

  function refresh() {
    if (!media.matches) return;
    const next = directory.getBoundingClientRect().bottom <= toolbarHeight + 1;
    if (next === compact) return;
    if (next) {
      // Keep the original row's height while the same cards live in the reader menu.
      directory.style.height = `${directory.getBoundingClientRect().height}px`;
      compact = true;
      menu.append(list);
      menu.hidden = false;
      setMenuOpen(false);
    } else {
      setMenuOpen(false);
      compact = false;
      list.hidden = false;
      restore(list);
      directory.style.height = "";
      menu.hidden = true;
    }
  }

  function scheduleRefresh() {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; refresh(); });
  }

  function updateSketch() {
    const collapsed = media.matches || desktopSketchCollapsed;
    grid.classList.toggle("is-studies-collapsed", !media.matches && collapsed);
    sketch.querySelector("header").inert = collapsed;
    sketch.querySelector(".front-studies__images").inert = collapsed;
    sketch.querySelector(".front-studies__hit-area").inert = collapsed;
    sketchToggle.setAttribute("aria-expanded", String(!collapsed));
    const label = collapsed ? "Show sketchbook" : "Hide sketchbook";
    sketchToggle.setAttribute("aria-label", label);
    sketchToggle.title = label;
  }

  function applyLayout() {
    selectionRevision += 1;
    finishScroll();
    entrance?.cancel();
    setMenuOpen(false);
    compact = false;
    list.hidden = false;
    restore(list);
    directory.style.height = "";
    menu.hidden = true;
    rail.classList.toggle("has-compact-contact", !media.matches && shortRailMedia.matches);
    contact.hidden = media.matches;
    if (media.matches) {
      rail.prepend(intro);
      railScroll.remove();
      grid.append(rail, directory, sketch, menu, main, footer);
      intro.append(identityColumn, roleColumn);
      identityColumn.append(name, location, edition);
      roleColumn.append(kicker, role, skills);
      profile.append(events, contact);
      for (const { link } of linkSlots) quickLinks.append(link);
      menu.append(directoryToggle);
    } else {
      for (const node of nodes) restore(node);
      railScroll.remove();
      identityColumn.remove();
      roleColumn.remove();
      for (const { link, slot, text } of linkSlots) { slot.after(link); link.textContent = text; }
      grid.after(menu, footer);
      if (shortRailMedia.matches) {
        rail.prepend(railScroll);
        railScroll.append(intro, edition, events);
      }
      renderSketchbook();
    }
    updateSketch();
    setupHeadlineSlides();
    scheduleRefresh();
  }

  sketchToggle.addEventListener("click", () => {
    if (media.matches) return;
    desktopSketchCollapsed = !desktopSketchCollapsed;
    updateSketch();
  });
  const sketchScrollPositions = new WeakMap();
  const syncSketchOnScroll = (event) => {
    if (media.matches || !(event.target instanceof Element)) return;
    const node = event.target;
    const previous = sketchScrollPositions.get(node) || 0;
    if (node.scrollTop < previous || node.scrollTop > previous + 4) sketchScrollPositions.set(node, node.scrollTop);
    if (node.scrollTop <= 4 && previous > 4 && desktopSketchCollapsed) {
      desktopSketchCollapsed = false;
      updateSketch();
    } else if (node.scrollTop > previous + 4 && !desktopSketchCollapsed) {
      desktopSketchCollapsed = true;
      updateSketch();
    }
  };
  main.addEventListener("scroll", syncSketchOnScroll, { passive: true });
  directory.addEventListener("scroll", syncSketchOnScroll, { passive: true, capture: true });
  rail.addEventListener("scroll", syncSketchOnScroll, { passive: true, capture: true });
  directoryToggle.addEventListener("click", () => {
    const open = directoryToggle.getAttribute("aria-expanded") !== "true";
    setMenuOpen(open, true);
    if (open) revealSelected();
  });
  document.addEventListener("click", (event) => {
    if (compact && !menu.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) setMenuOpen(false, true);
  });
  window.addEventListener("scroll", scheduleRefresh, { passive: true });
  window.addEventListener("resize", scheduleRefresh, { passive: true });
  media.addEventListener("change", applyLayout);
  shortRailMedia.addEventListener("change", applyLayout);
  applyLayout();

  return {
    isMobile: () => media.matches,
    prepareSelection(animate) {
      if (!media.matches) return;
      const previousHeight = main.offsetHeight;
      finishScroll();
      entrance?.cancel();
      // Keep a long case from collapsing the page before its smooth return finishes.
      if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        main.style.minHeight = `${previousHeight}px`;
      }
    },
    selected(project, scrollToCover, animate = false) {
      title.textContent = project.title;
      directoryToggle.setAttribute("aria-label", `Choose project. Current project: ${project.title}`);
      setMenuOpen(false);
      if (!media.matches) return;
      if (!compact) revealSelected();
      const revision = ++selectionRevision;
      const smooth = animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const applyPosition = () => {
        if (!media.matches || revision !== selectionRevision) return;
        if (scrollToCover) {
          const destination = window.scrollY + cover.getBoundingClientRect().top - toolbarHeight;
          let fallback;
          finishScroll = () => {
            window.removeEventListener("scrollend", finishScroll);
            window.clearTimeout(fallback);
            main.style.minHeight = "";
          };
          if (smooth && Math.abs(destination - window.scrollY) > 1) {
            window.addEventListener("scrollend", finishScroll, { once: true });
            fallback = window.setTimeout(finishScroll, 2000);
          } else finishScroll();
          window.scrollTo({ top: destination, behavior: smooth ? "smooth" : "instant" });
          if (smooth) {
            entrance = main.animate([
              { opacity: 0.7, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" }
            ], { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" });
          }
          cover.focus({ preventScroll: true });
        } else window.scrollTo({ top: 0, behavior: "instant" });
        refresh();
      };
      if (!smooth && (!document.fonts || document.fonts.status === "loaded")) applyPosition();
      else if (document.fonts) document.fonts.ready.then(() => requestAnimationFrame(applyPosition));
      else requestAnimationFrame(applyPosition);
    }
  };
}

function renderWorks() {
  const homeReader = Boolean(byId("front-reader-list"));
  const gameEdition = homeReader && document.body.classList.contains("game-edition");
  const list = byId("works-list") || byId("front-reader-list");
  if (!list) return;

  const detail = byId("work-detail");
  const directory = byId("front-directory");
  const directoryToggle = byId("front-directory-toggle");
  const main = byId("front-main");
  const cover = byId("front-main-cover");
  const sketch = byId("front-studies");
  const sketchToggle = byId("front-studies-toggle");
  const coverImage = cover?.querySelector(".front-main__hero img");
  const coverTitle = cover?.querySelector(".front-main__overview h1");
  const coverIntro = cover?.querySelector(".front-main__overview-grid p");
  const homeExcludedIds = new Set(worksGroups.find((group) => group.label === "Game Design")?.ids || []);
  const gameProjectIds = ["grave-misunderstanding", "dont-candy", "light-chaser", "kanako-yock", "skyward", "mosquito-odyssey", "cityplan-masters", "warplan"];
  const defaultHomeId = gameEdition ? gameProjectIds[0] : "grave-misunderstanding";
  const initialSidebarIds = homeReader ? (gameEdition
    ? gameProjectIds.slice(1)
    : ["underwater", "this-land", "run-auroch", "tea-horizon", "fyrmester", "croquis", ...availableProjects().map((project) => project.id).filter((id) => !["grave-misunderstanding", "underwater", "this-land", "run-auroch", "tea-horizon", "fyrmester", "croquis", "bof", "illustration"].includes(id)), "bof", "illustration"]) : [];
  const orderedHomeIds = [defaultHomeId, ...initialSidebarIds];
  let activeHomeId = defaultHomeId;
  const selectedDirectoryObserver = homeReader ? new ResizeObserver(([entry]) => {
    directory.style.setProperty("--selected-project-height", `${entry.target.getBoundingClientRect().height}px`);
  }) : null;
  const mobileReader = homeReader ? setupMobileReader({ main, cover, directory, directoryToggle, list, sketch, sketchToggle }) : null;

  let activeRevealAnimations = [];

  function transitionHome(apply, animate, clickedCard) {
    const canAnimate = homeReader && animate && window.innerWidth > 760 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const previousId = activeHomeId;
    const closingThumb = canAnimate ? clickedCard?.querySelector(".front-project__image") : null;
    const closingHeight = closingThumb ? closingThumb.getBoundingClientRect().height : 0;
    const closingClone = closingThumb && closingHeight > 0 ? closingThumb.cloneNode(true) : null;

    apply();
    if (!canAnimate) return;

    for (const anim of activeRevealAnimations) {
      try { anim.cancel(); } catch {}
    }
    activeRevealAnimations = [];

    // Simultaneously fold the newly selected card's thumbnail shut and unfold the previous card's thumbnail out
    const foldEasing = "cubic-bezier(0.22, 1, 0.36, 1)";
    const nextActiveCard = list?.querySelector(".front-directory__project.is-active");
    if (closingClone && nextActiveCard && nextActiveCard.dataset.id !== previousId) {
      closingClone.classList.add("front-project__image--folding");
      closingClone.setAttribute("aria-hidden", "true");
      nextActiveCard.prepend(closingClone);
      const foldAnim = closingClone.animate(
        [
          { height: `${closingHeight}px`, opacity: 1 },
          { height: "0px", opacity: 0 }
        ],
        { duration: 420, easing: foldEasing, fill: "forwards" }
      );
      foldAnim.finished.catch(() => {}).finally(() => closingClone.remove());
      activeRevealAnimations.push(foldAnim);
    }

    const returnedThumb = previousId && previousId !== activeHomeId
      ? list?.querySelector(`.front-directory__project[data-id="${previousId}"] .front-project__image`)
      : null;
    if (returnedThumb) {
      const targetHeight = returnedThumb.getBoundingClientRect().height;
      if (targetHeight > 0) {
        const unfoldAnim = returnedThumb.animate(
          [
            { height: "0px", opacity: 0 },
            { height: `${targetHeight}px`, opacity: 1 }
          ],
          { duration: 420, easing: foldEasing }
        );
        activeRevealAnimations.push(unfoldAnim);
      }
    }

    const wipe = document.createElement("span");
    wipe.className = "front-main__wipe-rule";
    wipe.setAttribute("aria-hidden", "true");
    main.append(wipe);
    const wipeAnim = wipe.animate(
      [
        { transform: "scaleX(0)", opacity: 1 },
        { transform: "scaleX(1)", opacity: 1, offset: 0.65 },
        { transform: "scaleX(1)", opacity: 0 }
      ],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );
    wipeAnim.finished.finally(() => wipe.remove());
    activeRevealAnimations.push(wipeAnim);

    const heroImg = cover?.querySelector(".front-main__hero img");
    const heading = cover?.querySelector(".front-main__overview h1");
    const lead = cover?.querySelector(".front-main__overview-grid");

    if (heroImg) {
      activeRevealAnimations.push(
        heroImg.animate(
          [
            { opacity: 0.35 },
            { opacity: 1 }
          ],
          { duration: 240, easing: "ease-out" }
        )
      );
    }
    if (heading) {
      activeRevealAnimations.push(
        heading.animate(
          [
            { opacity: 0.28, transform: "translateY(6px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 240, delay: 25, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
        )
      );
    }
    if (lead) {
      activeRevealAnimations.push(
        lead.animate(
          [
            { opacity: 0.28, transform: "translateY(5px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 240, delay: 50, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
        )
      );
    }
  }

  function visibleProjects() {
    const projectMap = new Map(projects.map((project) => [project.id, project]));
    return worksGroups.flatMap((group) => group.ids.map((id) => projectMap.get(id)).filter((project) => project && !hiddenProjectIds.has(project.id)));
  }

  function availableProjects() {
    const visible = visibleProjects();
    if (gameEdition) {
      const projectMap = new Map(projects.map((project) => [project.id, project]));
      return gameProjectIds.map((id) => projectMap.get(id)).filter(Boolean);
    }
    return homeReader ? visible.filter((project) => !homeExcludedIds.has(project.id)) : visible;
  }

  function renderHomeCover(project) {
    coverImage.src = gameEdition && project.id === "dont-candy" ? "assets/works/candy-6.jpg" : project.frontImage || project.thumb || project.images[0];
    coverImage.alt = `${project.title} project cover`;
    coverTitle.textContent = project.title;
    coverIntro.textContent = project.frontIntro || project.homeIntro || project.intro;
    const plateIndex = String(Math.max(1, orderedHomeIds.indexOf(project.id) + 1)).padStart(2, "0");
    cover.dataset.uvPlate = `FOLIO ${plateIndex} · ${project.year} · ${project.id.toUpperCase()}`;
    let uvStamp = cover.querySelector(".uv-cover-stamp");
    if (!uvStamp) {
      uvStamp = document.createElement("p");
      uvStamp.className = "uv-cover-stamp";
      uvStamp.setAttribute("data-uv-reveal", "");
      uvStamp.setAttribute("aria-hidden", "true");
      cover.querySelector(".front-main__overview")?.append(uvStamp);
    }
    uvStamp.textContent = uvProjectNotes[project.id] || `PLATE ${plateIndex} · ${project.title}`;
    cover.hidden = false;
  }

  function renderList(activeId) {
    const projectMap = new Map(projects.map((project) => [project.id, project]));
    if (homeReader) {
      const focusedId = list.contains(document.activeElement) ? document.activeElement.closest("[data-id]")?.dataset.id : null;
      list.innerHTML = orderedHomeIds.map((id) => projectMap.get(id)).filter(Boolean).map((project, index) => `<button class="front-project front-directory__project ${project.id === activeId ? "is-active" : ""}" type="button" data-id="${project.id}" data-uv-plate="F.${String(index + 1).padStart(2, "0")}" aria-label="Open ${project.title}"${project.id === activeId ? ' aria-current="true"' : ""}>
            ${project.id === activeId ? "" : `<figure class="front-project__image">${imageTag(project.thumb, project.title)}</figure>`}
            <span class="front-project__body">
              <span class="front-project__title"><strong class="front-directory__title">${project.title}</strong></span>
              <span class="front-directory__intro">${project.cardRole}</span>
            </span>
          </button>`).join("");
      selectedDirectoryObserver.disconnect();
      const selected = list.querySelector('.is-active');
      if (selected) {
        directory.style.setProperty("--selected-project-height", `${selected.getBoundingClientRect().height}px`);
        selectedDirectoryObserver.observe(selected);
      }
      if (focusedId) list.querySelector(`[data-id="${focusedId}"]`)?.focus({ preventScroll: true });
      return;
    }
    list.innerHTML = worksGroups.map((group) => {
      const groupProjects = group.ids.map((id) => projectMap.get(id)).filter((project) => project && !hiddenProjectIds.has(project.id));
      if (!groupProjects.length) return "";
      return `
        <section class="work-group" aria-label="${group.label}">
          <div class="work-group__heading"><span></span><strong>${group.label}</strong><span></span></div>
          <div class="work-group__tiles">
            ${groupProjects.map((project) => `
              <button class="work-tile ${project.id === activeId ? "is-active" : ""}" data-id="${project.id}" aria-label="Open ${project.title}">
                <span class="work-tile__image">${imageTag(project.thumb, project.title)}</span>
                <span class="work-tile__label">${project.tileTitle || project.title}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `;
    }).join("");
    list.querySelector(".is-active")?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  function renderThisLandDetail(project) {
    const img = {
      cover: "assets/works/land-cover.jpg",
      overview: "assets/works/land-overview.jpg",
      path: "assets/works/land-path.jpg",
      render: "assets/works/land-render.jpg",
      designProcess: "assets/works/land-design-process.jpg",
      hud1: "assets/works/land-hud-1.jpg",
      hud2: "assets/works/land-hud-2.jpg",
      hud3: "assets/works/land-hud-3.jpg",
      uiLegacy: "assets/works/land-ui-legacy.jpg",
      uiFinal: "assets/works/land-ui-final.jpg",
      vertical: "assets/works/land-vertical.jpg",
      titleCard: "assets/works/land-title-card.jpg",
      document: "assets/works/land-design-rule.pdf"
    };

    detail.className = "work-detail work-detail--land";
    detail.innerHTML = `
      <article class="land-article">
        <header class="land-hero">
          <figure>${imageTag(img.titleCard, "This Land of Ours title card")}</figure>
          <div class="land-title">
            <div class="meta-row"><span class="tag">${project.keyword}</span><span>${project.type}</span><span>${project.year}</span></div>
            <h2>THIS LAND OF OURS</h2>
            <p>Art direction course at KADK.</p>
            <p>Using a Low-Poly Unlit aesthetic to explore themes of bittersweet farewells and memory. Focusing on bold color theory and stylized shape, to create a narrative-driven world that prioritizes visual storytelling and emotional resonance.</p>
          </div>
        </header>

        <section class="land-split">
          <div>
            <p>In this project, I acted as Visual Lead and primary Environment Artist.</p>
            <p>My key technical contributions included:</p>
            <p><strong>Visual Development:</strong> Authored the comprehensive style guide, defining the high-contrast color palette and the specific "Low-Poly Unlit" aesthetic.</p>
            <p><strong>Pipeline Management:</strong> Authored the comprehensive Design Document and style guide, defining the visual language, color palette, and technical constraints to ensure aesthetic consistency.</p>
            <p><strong>Environmental Storytelling:</strong> Designed the level layout and prop placement to guide player exploration and reinforce narrative themes through visual focal points.</p>
          </div>
          <figure>${imageTag(img.overview, "This Land of Ours overview render")}</figure>
        </section>

        <section class="land-split land-split--task">
          <figure class="land-task-figures">
            ${imageTag(img.path, "This Land path render")}
          </figure>
          <div>
            <p><strong>Task:</strong> Point-and-click game</p>
            <p>This is the end. You lead your friends through your hometown in search of the finest ingredients for your last dinner together. You must manage their anxieties/hopes/dreams, and together collect ingredients. Navigate the environment and encounter NPCs and their stories. Perhaps they have the ingredients you are looking for. But at what price?</p>
            <p><strong>My story:</strong></p>
            <p>The player is a male moose. Today is the last day of the breeding season. Tomorrow, players will leave the herd and return to a solitary state.</p>
            <p>The player needs to collect food in the environment based on his wife and child's expectation for their last dinner together.</p>
          </div>
        </section>

        <section class="land-split">
          <figure class="land-vertical-figure">
            ${imageTag(img.vertical, "This Land vertical environment render")}
          </figure>
          <div>
            <p class="eyebrow">Design Process</p>
            <p>After confirming the theme, I was basically certain that I wanted to make a 3D game, and then I created a series of models to experiment with different styles.</p>
            <figure>${imageTag(img.designProcess, "This Land design process board")}</figure>
            <p>Then I thought that the combination of blocks with medium to low brightness and high saturation colors gave a sense of exploration and vitality, while also conveying a bittersweet feeling of impending parting.</p>
            <p><strong>Polishing & Post Effect</strong></p>
            <div class="land-mini-duo">
              ${imageTag(img.overview, "This Land prototyping")}
              ${imageTag(img.render, "This Land final render")}
            </div>
          </div>
        </section>

        <section class="land-split">
          <div>
            <p class="eyebrow">UI & HUD</p>
            <p>I wanted to minimize the number of menus to enhance player immersion.</p>
            <p>Players can switch directly within the game interface instead of having to go back, select the moose, and then enter the menu in a easily identifiable way.</p>
            <div class="land-small-steps">
              ${imageTag(img.hud1, "This Land HUD step image")}
              ${imageTag(img.uiFinal, "This Land UI step image")}
            </div>
          </div>
          <div>
            <p><strong>Final UI / HUD</strong></p>
            <figure class="land-final-hud">
              ${imageTag(img.hud3, "This Land final HUD")}
            </figure>
          </div>
        </section>

        <figure class="land-memory">
          ${imageTag(img.cover, "This Land of Ours closing scene")}
        </figure>

        <section class="land-document">
          <p class="eyebrow">Design Document</p>
          <a class="document-link" href="${img.document}" target="_blank" rel="noopener">
            Open Design Document
          </a>
        </section>
      </article>
    `;
  }

  function renderDetail(project) {
    if (project.id === "this-land") {
      renderThisLandDetail(project);
      if (homeReader) {
        const hero = detail.querySelector(".land-hero");
        const firstSection = detail.querySelector(".land-split");
        const firstCopy = firstSection?.querySelector("div");
        const context = hero?.querySelector(".land-title p:last-of-type");
        if (context && firstCopy) firstCopy.prepend(context);
        const figure = hero?.querySelector("figure");
        if (figure && firstSection) {
          figure.classList.add("home-case-figure");
          firstSection.insertAdjacentElement("afterend", figure);
        }
        hero?.remove();
      }
      const note = uvProjectNotes[project.id];
      if (note) detail.querySelector(".land-article")?.insertAdjacentHTML("beforeend", `<aside class="uv-colophon" data-uv-reveal aria-label="Print proof note"><span>${escapeMarkup(note)}</span><span>55°40'N 12°34'E · YILIN AN PRESS</span></aside>`);
      return;
    }
    detail.className = `work-detail work-detail--case work-detail--${project.id}`;
    const coverImage = project.frontImage || project.thumb || project.images[0];
    const cover = homeReader ? "" : `<header class="case-cover"><figure>${imageTag(coverImage, `${project.title} cover`)}</figure><div class="case-cover__heading"><h2>${project.title}</h2><p>${project.frontIntro || project.intro}</p></div></header>`;
    const uvNote = uvProjectNotes[project.id] || `PLATE · ${project.title}`;
    const colophon = `<aside class="uv-colophon" data-uv-reveal aria-label="Print proof note"><span>${escapeMarkup(uvNote)}</span><span>55°40'N 12°34'E · YILIN AN PRESS</span></aside>`;
    detail.innerHTML = `${cover}<article class="case-study">${getCaseBlocks(project).map((block, index) => renderCaseBlock(block, index)).join("")}${colophon}</article>`;
    setupCaseCarousels(detail);
  }

  function setActive(id, updateHash = true, animate = updateHash, clickedCard = null, scrollToCover = true) {
    const available = availableProjects();
    const project = available.find((item) => item.id === id) || available[0] || projects[0];
    if (homeReader && project.id === activeHomeId && detail.innerHTML) {
      if (updateHash && location.hash !== `#${project.id}`) history.pushState({ projectId: project.id }, "", `#${project.id}`);
      mobileReader.prepareSelection(animate);
      mobileReader.selected(project, scrollToCover, animate);
      setupHeadlineSlides(cover);
      return;
    }
    transitionHome(() => {
      mobileReader?.prepareSelection(animate);
      if (homeReader) activeHomeId = project.id;
      if (updateHash) {
        if (homeReader) history.pushState({ projectId: project.id }, "", `#${project.id}`);
        else history.replaceState(null, "", `#${project.id}`);
      }
      renderList(project.id);
      renderDetail(project);
      if (homeReader) {
        renderHomeCover(project);
        main.dataset.project = project.id;
        directory.classList.remove("is-open");
        directoryToggle.setAttribute("aria-expanded", "false");
        main.scrollTop = 0;
        if (!mobileReader.isMobile()) window.scrollTo({ top: 0, behavior: "instant" });
        mobileReader.selected(project, scrollToCover, animate);
      }
      setupHeadlineSlides(list);
      setupHeadlineSlides(detail);
      if (homeReader) setupHeadlineSlides(cover);
    }, animate, clickedCard);
  }

  if (homeReader) {
    document.querySelector(".front-page").addEventListener("click", (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href").slice(1);
      if (!availableProjects().some((project) => project.id === id)) return;
      event.preventDefault();
      setActive(id);
    });
    const syncHomeState = () => {
      const id = readProjectHash();
      const target = availableProjects().some((project) => project.id === id) ? id : defaultHomeId;
      activeHomeId = defaultHomeId;
      detail.innerHTML = "";
      setActive(target, false, false, null, target === id);
    };
    window.addEventListener("popstate", syncHomeState);
    window.addEventListener("hashchange", syncHomeState);
    syncHomeState();
  }

  detail.addEventListener("click", (event) => {
    const link = event.target.closest("[data-case-year]");
    if (!link || !/^\d{4}$/.test(link.dataset.caseYear)) return;
    const target = detail.querySelector(`#year-${link.dataset.caseYear}`);
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (homeReader && mobileReader.isMobile()) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 56, behavior });
    else if (homeReader) main.scrollTo({ top: main.scrollTop + target.getBoundingClientRect().top - main.getBoundingClientRect().top, behavior });
    else target.scrollIntoView({ behavior, block: "start" });
  });

  list.addEventListener("click", (event) => {
    const row = event.target.closest("[data-id]");
    if (row) setActive(row.dataset.id, true, true, row);
  });

  if (!homeReader) window.addEventListener("hashchange", () => {
    const id = readProjectHash();
    if (id) setActive(id, false);
  });

  function readProjectHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return ""; }
    if (id === "other") {
      history.replaceState(history.state, "", "#illustration");
      return "illustration";
    }
    return id;
  }

  const initialId = readProjectHash();
  if (!homeReader) {
    const initialProject = projects.find((project) => project.id === initialId) || projects[0];
    setActive(initialProject.id, Boolean(initialId));
  }
}

function setupHeader() {
  const masthead = document.querySelector(".masthead");
  const update = () => masthead?.classList.toggle("is-compact", window.scrollY > 48);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function setupArtworkVideos() {
  document.addEventListener("toggle", (event) => {
    const details = event.target;
    if (!(details instanceof HTMLDetailsElement) || !details.matches(".case-artwork__pv")) return;
    const player = details.querySelector("[data-artwork-player]");
    if (!details.open) {
      player.replaceChildren();
      player.hidden = true;
      return;
    }
    if (player.childElementCount || !/^[\w-]{11}$/.test(details.dataset.pvId)) return;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${details.dataset.pvId}?rel=0`;
    iframe.title = details.dataset.pvTitle;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    player.replaceChildren(iframe);
    player.hidden = false;
  }, true);
}

function setupImageViewer() {
  const imageSelector = ".front-main__hero img, #work-detail img";
  const viewer = document.createElement("dialog");
  viewer.className = "image-viewer";
  viewer.setAttribute("aria-label", "Image preview");
  const close = document.createElement("button");
  close.className = "image-viewer__close";
  close.type = "button";
  close.setAttribute("aria-label", "Return to project");
  close.title = "Return to project (Esc)";
  close.autofocus = true;
  close.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M5 12h14"/></svg>';
  const image = document.createElement("img");
  image.className = "image-viewer__image";
  image.draggable = false;
  const stage = document.createElement("div");
  stage.className = "image-viewer__stage";
  viewer.append(stage, close);
  document.body.append(viewer);
  let returnFocus;
  let returnScroll = [];
  let revision = 0;
  let scale = 1;
  let pan = { x: 0, y: 0 };
  let suppressClick = false;
  const pointers = new Map();

  function paint() {
    const limitX = Math.max(0, (image.offsetWidth * scale - stage.clientWidth) / 2);
    const limitY = Math.max(0, (image.offsetHeight * scale - stage.clientHeight) / 2);
    pan.x = Math.max(-limitX, Math.min(limitX, pan.x));
    pan.y = Math.max(-limitY, Math.min(limitY, pan.y));
    image.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${scale})`;
    stage.classList.toggle("is-zoomed", scale > 1);
  }

  function resetZoom() {
    scale = 1;
    pan = { x: 0, y: 0 };
    paint();
  }

  function zoomAt(nextScale, x, y, movement = { x: 0, y: 0 }) {
    const rect = stage.getBoundingClientRect();
    const ratio = Math.max(1, Math.min(6, nextScale)) / scale;
    const anchor = { x: x - rect.left - rect.width / 2, y: y - rect.top - rect.height / 2 };
    pan.x = anchor.x - (anchor.x - pan.x) * ratio + movement.x;
    pan.y = anchor.y - (anchor.y - pan.y) * ratio + movement.y;
    scale *= ratio;
    paint();
  }

  function gesture() {
    const [a, b] = [...pointers.values()];
    return b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(b.x - a.x, b.y - a.y) }
      : { ...a, distance: 0 };
  }

  stage.addEventListener("wheel", (event) => {
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1;
    zoomAt(scale * Math.exp(-event.deltaY * unit * 0.002), event.clientX, event.clientY);
  }, { passive: false });
  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    if (!pointers.size) suppressClick = event.target === image;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size > 1) suppressClick = true;
    stage.setPointerCapture(event.pointerId);
    stage.classList.add("is-dragging");
  });
  stage.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId)) return;
    const before = gesture();
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const after = gesture();
    const movement = { x: after.x - before.x, y: after.y - before.y };
    if (Math.hypot(movement.x, movement.y) > 2) suppressClick = true;
    zoomAt(before.distance ? scale * after.distance / before.distance : scale, before.x, before.y, movement);
  });
  const release = (event) => {
    pointers.delete(event.pointerId);
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    if (!pointers.size) stage.classList.remove("is-dragging");
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("lostpointercapture", release);
  stage.addEventListener("dblclick", (event) => {
    if (event.target !== image && !suppressClick && scale === 1) return;
    event.preventDefault();
    zoomAt(scale > 1 ? 1 : 2, event.clientX, event.clientY);
  });
  viewer.addEventListener("keydown", (event) => {
    if (!["+", "=", "-", "0"].includes(event.key)) return;
    event.preventDefault();
    const rect = stage.getBoundingClientRect();
    zoomAt(event.key === "0" ? 1 : scale * (event.key === "-" ? 1 / 1.25 : 1.25), rect.left + rect.width / 2, rect.top + rect.height / 2);
  });
  image.addEventListener("load", resetZoom);
  window.addEventListener("resize", () => { if (viewer.open) paint(); });

  function prepare(node) {
    if (!(node instanceof Element) || viewer.contains(node)) return;
    const images = node.matches("img") ? [node] : node.querySelectorAll("img");
    images.forEach((item) => {
      if (!item.matches(imageSelector) || viewer.contains(item)) return;
      item.dataset.imagePreview = "";
      item.title = "View full image";
      if (!item.parentElement?.closest("a, button, [role='button'], [aria-hidden='true']")) {
        item.tabIndex = 0;
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", `View full image: ${item.alt || "Project image"}`);
      }
    });
  }

  function open(item) {
    const src = item.dataset.fullSrc || item.currentSrc || item.src;
    if (!src || viewer.open) return;
    revision += 1;
    returnFocus = item.closest("a, button") || item;
    const scrollers = new Set([document.scrollingElement]);
    for (let parent = item.parentElement; parent; parent = parent.parentElement) {
      if (parent.scrollHeight > parent.clientHeight || parent.scrollWidth > parent.clientWidth) scrollers.add(parent);
    }
    returnScroll = [...scrollers].map((node) => ({ node, top: node.scrollTop, left: node.scrollLeft }));
    image.alt = item.alt || [...document.images].find((other) => other.src === item.src && other.alt)?.alt || "Project image";
    viewer.setAttribute("aria-label", `Image preview: ${image.alt}`);
    image.src = src;
    stage.append(image);
    document.documentElement.style.setProperty("--image-viewer-scrollbar", `${Math.max(0, innerWidth - document.documentElement.clientWidth)}px`);
    viewer.showModal();
    document.documentElement.classList.add("is-viewing-image");
    suppressClick = false;
    resetZoom();
  }

  // Directory cards retain navigation; only the active project's images open the viewer.
  document.addEventListener("click", (event) => {
    const item = event.target.closest("img");
    if (!item?.matches(imageSelector) || viewer.contains(item)) return;
    event.preventDefault();
    event.stopPropagation();
    open(item);
  }, true);
  document.addEventListener("keydown", (event) => {
    if (!event.target.matches("img[data-image-preview][role='button']") || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    open(event.target);
  }, true);
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || (event.target === stage && !suppressClick)) viewer.close();
  });
  viewer.addEventListener("close", () => {
    pointers.clear();
    stage.classList.remove("is-dragging");
    resetZoom();
    document.documentElement.classList.remove("is-viewing-image");
    document.documentElement.style.removeProperty("--image-viewer-scrollbar");
    image.remove();
    image.removeAttribute("src");
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    const positions = returnScroll;
    const closedRevision = revision;
    const restoreScroll = () => positions.forEach(({ node, top, left }) => {
      if (node.isConnected) node.scrollTo({ top, left, behavior: "instant" });
    });
    restoreScroll();
    // Restore once more after the native dialog's focus and scroll anchoring settle.
    requestAnimationFrame(() => { if (!viewer.open && revision === closedRevision) restoreScroll(); });
    returnScroll = [];
  });
  window.addEventListener("popstate", () => { if (viewer.open) viewer.close(); });
  window.addEventListener("hashchange", () => { if (viewer.open) viewer.close(); });
  prepare(document.body);
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "attributes") prepare(record.target);
      else record.addedNodes.forEach(prepare);
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "alt"] });
}

renderHome();
renderSketchbook();
renderWorks();
setupHeadlineSlides();
setupHeader();
setupArtworkVideos();
setupImageViewer();
setupHiddenPrint();

function setupHiddenPrint() {
  const root = document.documentElement;
  const storageKey = "yilin-print-mode";
  const readPref = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const writePref = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  let mode = readPref(storageKey) === "uv" ? "uv" : "day";

  const toggle = document.createElement("button");
  toggle.className = "uv-corner-switch";
  toggle.type = "button";
  toggle.setAttribute("data-uv-toggle", "");
  toggle.setAttribute("aria-label", "Switch between Daylight and Night UV edition");
  toggle.title = "Toggle Daylight / Night UV Mode (U)";
  toggle.innerHTML = `<span class="uv-corner-switch__icon" aria-hidden="true"><svg class="uv-icon-contrast" viewBox="0 0 24 24" width="16" height="16" fill="none"><circle cx="12" cy="12" r="8.25" stroke="currentColor" stroke-width="1.7"/><path d="M12 3.75a8.25 8.25 0 0 1 0 16.5Z" fill="currentColor"/></svg></span>`;
  document.body.append(toggle);

  function syncState() {
    const isUv = mode === "uv";
    root.dataset.printMode = mode;
    toggle.setAttribute("aria-pressed", String(isUv));
    toggle.setAttribute("aria-label", isUv ? "Switch to Daylight mode" : "Switch to Night UV mode");
  }

  let themeTimer = 0;

  function applyMode(nextMode) {
    mode = nextMode;
    writePref(storageKey, mode);
    root.classList.add("is-theme-switching");
    window.clearTimeout(themeTimer);
    syncState();
    themeTimer = window.setTimeout(() => root.classList.remove("is-theme-switching"), 650);
  }

  toggle.addEventListener("click", () => {
    applyMode(mode === "uv" ? "day" : "uv");
  });

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest("input, textarea, select, [contenteditable]")) return;
    if (document.querySelector(".image-viewer[open]")) return;
    if (event.key.toLowerCase() === "u") {
      applyMode(mode === "uv" ? "day" : "uv");
    }
  });

  syncState();
}

function setupPressPreloader() {
  const initialOverlay = document.querySelector("[data-press-preloader]");
  if (!initialOverlay) return;
  const coverMarkup = initialOverlay.innerHTML;
  const storageKey = "yilin-press-entered";
  const forceIntro = /[?&]intro=1(?:&|$)/.test(location.search);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let alreadyEntered = false;
  try { alreadyEntered = localStorage.getItem(storageKey) === "1"; } catch {}

  function attachDismiss(overlay) {
    let dismissed = false;
    function dismissCover() {
      if (dismissed) return;
      dismissed = true;
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("wheel", onWheel, { passive: true });
      try { localStorage.setItem(storageKey, "1"); } catch {}
      overlay.classList.add("is-lifting");
      overlay.addEventListener("transitionend", () => overlay.remove(), { once: true });
      setTimeout(() => overlay.remove(), 650);
    }
    function onKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (["Shift", "Control", "Alt", "Meta", "CapsLock"].includes(event.key)) return;
      event.preventDefault();
      dismissCover();
    }
    function onWheel(event) {
      if (Math.abs(event.deltaY) > 12) dismissCover();
    }
    overlay.addEventListener("pointerdown", () => dismissCover(), { once: true });
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => dismissed;
  }

  function openPortfolioCover() {
    if (document.querySelector("[data-press-preloader]")) return;
    delete document.documentElement.dataset.pressSkip;
    const overlay = document.createElement("div");
    overlay.className = "press-preloader is-ready is-lifting";
    overlay.setAttribute("data-press-preloader", "");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Portfolio cover");
    overlay.innerHTML = coverMarkup;
    const barEl = overlay.querySelector("[data-preloader-bar]");
    const statusEl = overlay.querySelector("[data-preloader-status]");
    if (barEl) barEl.style.transform = "scaleX(1)";
    if (statusEl) statusEl.textContent = "CLICK OR PRESS ANY KEY →";
    document.body.append(overlay);
    requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.remove("is-lifting")));
    attachDismiss(overlay);
  }

  const railName = document.querySelector(".front-rail__name");
  if (railName) {
    railName.setAttribute("role", "button");
    railName.setAttribute("tabindex", "0");
    railName.setAttribute("aria-label", "Open portfolio cover page");
    railName.title = "点击返回封面介绍页";
    railName.addEventListener("click", openPortfolioCover);
    railName.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPortfolioCover();
      }
    });
  }

  if (!forceIntro && (alreadyEntered || location.hash.length > 1 || reduced)) {
    initialOverlay.remove();
    return;
  }

  const counterEl = initialOverlay.querySelector("[data-preloader-count]");
  const statusEl = initialOverlay.querySelector("[data-preloader-status]");
  const barEl = initialOverlay.querySelector("[data-preloader-bar]");
  const start = performance.now();
  const minDuration = 720;
  const maxDuration = 1600;
  let ready = false;
  let armed = false;
  const isDismissed = attachDismiss(initialOverlay);

  const waitHero = () => {
    const img = document.querySelector(".front-main__hero img");
    if (!img) return Promise.resolve();
    if (img.complete && img.naturalWidth > 0) return Promise.resolve();
    if (typeof img.decode === "function") return img.decode().catch(() => {});
    return new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  };

  Promise.race([
    Promise.all([document.fonts ? document.fonts.ready : Promise.resolve(), waitHero()]),
    new Promise((resolve) => setTimeout(resolve, maxDuration))
  ]).finally(() => {
    ready = true;
  });

  function tick(now) {
    if (isDismissed() || armed) return;
    const elapsed = now - start;
    const timeRatio = Math.min(1, elapsed / minDuration);
    const current = ready
      ? Math.min(100, Math.round(timeRatio * 100))
      : Math.min(88, Math.round(timeRatio * 86));
    if (counterEl) counterEl.textContent = String(current).padStart(2, "0");
    if (barEl) barEl.style.transform = `scaleX(${current / 100})`;
    if (ready && elapsed >= minDuration) {
      armed = true;
      if (barEl) barEl.style.transform = "scaleX(1)";
      if (statusEl) statusEl.textContent = "CLICK OR PRESS ANY KEY →";
      initialOverlay.classList.add("is-ready");
      return;
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

setupPressPreloader();
setupSidebarToggle();

function setupSidebarToggle() {
  const grid = document.querySelector(".home-editorial .front-page__grid");
  const directory = grid?.querySelector(".front-directory");
  const rail = grid?.querySelector(".front-rail");
  if (!grid || !directory || !rail || grid.querySelector("[data-reopen-dock]")) return;

  const makeCollapseBtn = (col, label) => {
    const btn = document.createElement("button");
    btn.className = `sidebar-collapse-btn sidebar-collapse-btn--${col}`;
    btn.type = "button";
    btn.dataset.collapseCol = col;
    btn.setAttribute("aria-label", label);
    btn.title = label;
    btn.innerHTML = `<span class="sidebar-tab__arrow" aria-hidden="true"></span>`;
    return btn;
  };

  const dirBtn = makeCollapseBtn("directory", "收起项目目录栏");
  const railBtn = makeCollapseBtn("rail", "收起个人档案栏");
  directory.prepend(dirBtn);
  rail.append(railBtn);

  const dock = document.createElement("div");
  dock.className = "sidebar-reopen-dock";
  dock.setAttribute("data-reopen-dock", "");
  dock.innerHTML = `
    <button class="sidebar-reopen-tab" type="button" data-reopen-col="directory" aria-label="展开项目目录栏" title="展开项目目录栏">INDEX</button>
    <button class="sidebar-reopen-tab" type="button" data-reopen-col="rail" aria-label="展开个人档案栏" title="展开个人档案栏">INFO</button>
  `;
  grid.append(dock);

  function setCol(col, collapsed) {
    grid.classList.add("is-sidebars-animating");
    const cls = col === "directory" ? "is-dir-collapsed" : "is-rail-collapsed";
    grid.classList.toggle(cls, collapsed);
    window.setTimeout(() => grid.classList.remove("is-sidebars-animating"), 360);
  }

  const bindEdgeProximity = (panel, btn) => {
    const threshold = 38;
    panel.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const dist = e.clientX - panel.getBoundingClientRect().left;
      panel.classList.toggle("is-edge-hot", dist >= -4 && dist <= threshold);
    }, { passive: true });
    panel.addEventListener("pointerleave", () => {
      panel.classList.remove("is-edge-hot");
    });
    btn.addEventListener("pointerenter", () => panel.classList.add("is-edge-hot"));
  };

  bindEdgeProximity(directory, dirBtn);
  bindEdgeProximity(rail, railBtn);

  dirBtn.addEventListener("click", (e) => { e.stopPropagation(); directory.classList.remove("is-edge-hot"); setCol("directory", true); });
  railBtn.addEventListener("click", (e) => { e.stopPropagation(); rail.classList.remove("is-edge-hot"); setCol("rail", true); });
  dock.querySelector('[data-reopen-col="directory"]').addEventListener("click", () => setCol("directory", false));
  dock.querySelector('[data-reopen-col="rail"]').addEventListener("click", () => setCol("rail", false));
}
