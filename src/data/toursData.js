export const toursData = [
  {
    id: 'paris-bohemian',
    title: 'Bohemian Chronicles of Montmartre',
    city: 'Paris',
    category: 'History',
    duration: '3.5 Hours',
    price: 45,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    description: 'Walk in the footsteps of Picasso, Van Gogh, and Apollinaire. Discover the secret vineyards, cobblestone alleys, and the artistic revolution of late 19th-century Paris.',
    highlights: [
      'Guided walk through hidden alleys away from tourist crowds',
      'Visit the last remaining vineyard in Paris (Clos Montmartre)',
      'Stand outside historical artist studios (Bateau-Lavoir)',
      'Rich storytelling regarding the cabaret culture of Moulin Rouge'
    ],
    itinerary: [
      { time: '0:00', title: 'Rendezvous at Abbesses Metro', description: 'Brief introduction to the geologic history of the hill and the martyr legend.' },
      { time: '1:00', title: 'The Studios of Bateau-Lavoir', description: 'Hear tales of Cubism\'s birth and Picasso\'s early struggles.' },
      { time: '2:15', title: 'Clos Montmartre Vineyard', description: 'An exclusive look at the neighborhood\'s private historic vineyard.' },
      { time: '3:00', title: 'Sacre-Cœur Sunset View', description: 'Conclude with panoramic city views and a discussion of the Basilica\'s controversial history.' }
    ]
  },
  {
    id: 'kyoto-philosopher',
    title: 'The Philosopher\'s Path & Temple Solitude',
    city: 'Kyoto',
    category: 'Architecture',
    duration: '4 Hours',
    price: 60,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    description: 'A meditative stroll along the stone path lined with cherry blossoms and maple trees. Explore hidden wooden temples and understand the Zen architecture that defines Kyoto.',
    highlights: [
      'Stroll the full length of the historic Philosopher\'s Path',
      'Exclusive early-access garden tour at Honen-in',
      'Matcha tea ceremony in a traditional wooden Machiya',
      'Introduction to Zen dry-landscape rock gardens'
    ],
    itinerary: [
      { time: '0:00', title: 'Ginkaku-ji Gateway', description: 'Meet under the pines and discuss the Muromachi culture and the Silver Pavilion.' },
      { time: '1:00', title: 'Walking the Path', description: 'A slow-paced walk alongside the canal with brief readings of Nishida Kitaro\'s philosophy.' },
      { time: '2:30', title: 'Zen Meditation at Honen-in', description: 'Step off the path into a tranquil, moss-covered sanctuary for quiet reflection.' },
      { time: '3:30', title: 'Tea Ceremony Experience', description: 'Conclude with whisked Uji matcha and traditional seasonal sweets.' }
    ]
  },
  {
    id: 'rome-trastevere',
    title: 'Culinary Secrets of Ancient Trastevere',
    city: 'Rome',
    category: 'Culinary',
    duration: '3 Hours',
    price: 55,
    rating: 4.95,
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    description: 'Delve into the historic working-class quarter of Rome. Taste authentic roman street food, visit centuries-old bakeries, and discover Roman history through its evolving flavors.',
    highlights: [
      '7 curated food tastings at local family-owned shops',
      'Exclusive wine tasting in a cellar older than the Colosseum',
      'Learn the history of classic Roman pastas (Carbonara & Cacio e Pepe)',
      'Explore the stunning 3rd-century Basilica of Santa Maria'
    ],
    itinerary: [
      { time: '0:00', title: 'Piazza Trilussa Meetup', description: 'Introduction to Trastevere\'s distinct culture separated from imperial Rome.' },
      { time: '0:45', title: 'The Century-Old Panificio', description: 'Sample fresh pizza bianca straight from a volcanic wood-fired oven.' },
      { time: '1:45', title: 'Basement Wine Cellar Exploration', description: 'Descend into pre-imperial ruins to sample regional Lazio wines.' },
      { time: '2:30', title: 'Osteria Pasta & Gelato Finish', description: 'Enjoy hand-made pasta at a neighborhood tavern and authentic artisanal gelato.' }
    ]
  },
  {
    id: 'nyc-village',
    title: 'Literary Ghosts of the West Village',
    city: 'New York',
    category: 'History',
    duration: '2.5 Hours',
    price: 35,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
    description: 'Discover the brick carriage houses and winding tree-lined streets where Edgar Allan Poe, Dylan Thomas, and the Beat Generation wrote their masterpieces.',
    highlights: [
      'Walk past NYC\'s narrowest house and historic carriage homes',
      'Sit in the tavern booths where Dylan Thomas drank and wrote',
      'See the residences of James Baldwin and Edith Wharton',
      'Fascinating tales of the Greenwich Village folk music boom'
    ],
    itinerary: [
      { time: '0:00', title: 'Washington Square Arch', description: 'Meet by the marble arch and discuss the square\'s transition from potter\'s field to literary hub.' },
      { time: '0:45', title: 'Carriage House Alleys', description: 'Explore Patchin Place and Gay Street to view hidden architectural anomalies.' },
      { time: '1:30', title: 'Chumley\'s & Speakeasy Lore', description: 'Stand outside the legendary writers\' speakeasy and hear tales of Hemingway\'s visits.' },
      { time: '2:00', title: 'White Horse Tavern', description: 'End at the historic tavern for a mocktail/drink and final discussion of Beat literature.' }
    ]
  },
  {
    id: 'tokyo-yanaka',
    title: 'Yanaka: Nostalgic Tokyo of Yesteryear',
    city: 'Tokyo',
    category: 'Architecture',
    duration: '3.5 Hours',
    price: 50,
    rating: 4.85,
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    description: 'Explore Yanaka, one of the few Tokyo neighborhoods that survived WWII bombings. Experience "Shitamachi" nostalgic atmosphere, temple clusters, and traditional crafts.',
    highlights: [
      'Explore traditional Yanaka Ginza shopping street',
      'Visit Tenno-ji, a tranquil temple dating back to 1274',
      'Observe traditional cedar wood architecture and mud-tile walls',
      'Hands-on printmaking demonstration at an local gallery'
    ],
    itinerary: [
      { time: '0:00', title: 'Yanaka Station Gate', description: 'Meet the guide and get an overview of Yanaka\'s preservation history.' },
      { time: '0:45', title: 'Tenno-ji Shrine grounds', description: 'Visit the peaceful bronze Buddha and look at Edo-period stone carvings.' },
      { time: '1:45', title: 'Traditional Craft Shops', description: 'Meet local craftsmen specializing in bamboo and hand-made washi paper.' },
      { time: '2:45', title: 'Yanaka Ginza Sunset Steps', description: 'Walk down the famous "Yuyake Dandan" sunset stairs for street food snacks.' }
    ]
  },
  {
    id: 'london-soho',
    title: 'Underground Soho: Rhythms & Rebels',
    city: 'London',
    category: 'Culinary',
    duration: '3 Hours',
    price: 40,
    rating: 4.75,
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
    description: 'Discover London\'s legendary district of entertainment and bohemian life. From Mozart\'s childhood home to Karl Marx\'s lodgings and the birthplaces of British Rock & Roll.',
    highlights: [
      'Visit the clubs where The Who, Rolling Stones, and Jimi Hendrix played',
      'Hear tales of Soho\'s jazz era and illicit coffee bar booms',
      'See the flat where Karl Marx drafted Das Kapital',
      'Conclude at a historic 18th-century pub with craft ales'
    ],
    itinerary: [
      { time: '0:00', title: 'Golden Square Meetup', description: 'Learn about Soho\'s roots as an aristocratic residential square turned immigrant enclave.' },
      { time: '1:00', title: 'Wardour Street Rock & Roll', description: 'Stand at the sites of the Marquee Club and other counter-culture locations.' },
      { time: '2:00', title: 'Karl Marx Lodgings', description: 'Explore the narrow Dean Street tenement blocks and discuss the radical politics of the 1850s.' },
      { time: '2:30', title: 'The French House Pub', description: 'End at the historic pub frequented by French Resistance leaders and artists.' }
    ]
  }
];
