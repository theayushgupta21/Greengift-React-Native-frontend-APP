import { Product, Review, FAQItem, MissionDrive, LeaderboardUser, NotificationItem, UserProfile } from '../types';

// Curated image links from Unsplash for realistic product listing
const IMAGES = {
  plants: [
    'https://images.unsplash.com/photo-1597055181300-e3633a207518?w=600&auto=format&fit=crop&q=80', // Fiddle Leaf
    'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&auto=format&fit=crop&q=80', // Monstera
    'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=600&auto=format&fit=crop&q=80', // Snake Plant
    'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=600&auto=format&fit=crop&q=80', // Succulent
    'https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&auto=format&fit=crop&q=80', // Aloe Vera
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80', // Herbs
    'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600&auto=format&fit=crop&q=80', // Rose
    'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&auto=format&fit=crop&q=80', // Peace Lily
    'https://images.unsplash.com/photo-1512428813824-f48d9516658a?w=600&auto=format&fit=crop&q=80', // Pothos
    'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=600&auto=format&fit=crop&q=80', // Cactus
  ],
  pots: [
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&auto=format&fit=crop&q=80', // Ceramic Pot
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&auto=format&fit=crop&q=80', // Clay Pot
    'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=80', // Planter
    'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600&auto=format&fit=crop&q=80', // Metal Pot
  ],
  seeds: [
    'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=600&auto=format&fit=crop&q=80', // Seed packet / seedlings
    'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&auto=format&fit=crop&q=80', // Sprouts
    'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&auto=format&fit=crop&q=80', // Seeds in soil
  ],
  fertilizers: [
    'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&auto=format&fit=crop&q=80', // Soil/Fertilizer bag
    'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=80', // Compost
  ],
  tools: [
    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&auto=format&fit=crop&q=80', // Watering can & shovel
    'https://images.unsplash.com/photo-1534710961216-75c9d402f03e?w=600&auto=format&fit=crop&q=80', // Shears & trowel
    'https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?w=600&auto=format&fit=crop&q=80', // Gardening tools
  ],
  gifts: [
    'https://images.unsplash.com/photo-1549490349-8643362247b5?w=600&auto=format&fit=crop&q=80', // Gift wrap/Boxed plant
    'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=600&auto=format&fit=crop&q=80', // Gift hamper
  ]
};

// Base Plant templates
const plantBases = [
  { name: 'Monstera Deliciosa', subCategory: 'Air Purifying', difficulty: 'Easy' as const, sun: 'Indirect Light', water: 'Once a week', impact: 'Absorbs 12kg CO2/year', carbon: 12000 },
  { name: 'Fiddle Leaf Fig', subCategory: 'Indoor', difficulty: 'Medium' as const, sun: 'Bright Indirect', water: 'Every 10 days', impact: 'Absorbs 15kg CO2/year', carbon: 15000 },
  { name: 'Snake Plant (Sansevieria)', subCategory: 'Air Purifying', difficulty: 'Easy' as const, sun: 'Low to Bright', water: 'Every 2-3 weeks', impact: 'Produces 80L Oxygen/day', carbon: 9000 },
  { name: 'Golden Pothos (Devil\'s Ivy)', subCategory: 'Indoor', difficulty: 'Easy' as const, sun: 'Low to Medium', water: 'Weekly', impact: 'Absorbs Formaldehyde', carbon: 7000 },
  { name: 'Peace Lily', subCategory: 'Flowering', difficulty: 'Easy' as const, sun: 'Low Light', water: 'When leaves droop', impact: 'Absorbs VOCs & Carbon', carbon: 10000 },
  { name: 'Sacred Tulsi (Holy Basil)', subCategory: 'Medicinal', difficulty: 'Easy' as const, sun: 'Full Sun', water: 'Daily', impact: 'Purifies surrounding air', carbon: 6000 },
  { name: 'Neem Plant (Azadirachta Indica)', subCategory: 'Medicinal', difficulty: 'Easy' as const, sun: 'Full Sun', water: 'Alternate days', impact: 'Absorbs 20kg CO2/year', carbon: 20000 },
  { name: 'Areca Palm', subCategory: 'Air Purifying', difficulty: 'Easy' as const, sun: 'Filtered Sunlight', water: 'Twice a week', impact: 'High transpiration humidifier', carbon: 14000 },
  { name: 'Aloe Vera', subCategory: 'Medicinal', difficulty: 'Easy' as const, sun: 'Full Sun', water: 'Every 2 weeks', impact: 'Releases oxygen at night', carbon: 5000 },
  { name: 'Bougainvillea (Glabra)', subCategory: 'Flowering', difficulty: 'Medium' as const, sun: 'Direct Sun', water: 'Low water', impact: 'Beautifies & cools balconies', carbon: 11000 },
  { name: 'Alphonso Mango Grafted', subCategory: 'Fruit Plants', difficulty: 'Hard' as const, sun: 'Full Direct Sun', water: 'Regularly', impact: 'Absorbs 45kg CO2/year (mature)', carbon: 45000 },
  { name: 'Sweet Lime (Mosambi)', subCategory: 'Fruit Plants', difficulty: 'Medium' as const, sun: 'Full Direct Sun', water: 'Regularly', impact: 'Absorbs 30kg CO2/year', carbon: 30000 },
  { name: 'Mogra (Arabian Jasmine)', subCategory: 'Flowering', difficulty: 'Easy' as const, sun: 'Full/Partial Sun', water: 'Daily in Summer', impact: 'Fragrance reduces stress', carbon: 8000 },
  { name: 'Bonsai Jade Plant', subCategory: 'Outdoor', difficulty: 'Medium' as const, sun: 'Direct Sunlight', water: 'When dry', impact: 'Symbol of good luck & green', carbon: 4000 },
  { name: 'English Lavender', subCategory: 'Flowering', difficulty: 'Hard' as const, sun: 'Full Sun', water: 'Low water', impact: 'Attracts pollinators & bees', carbon: 7500 }
];

// Helper to generate 100 plants
const generatePlants = (): Product[] => {
  const list: Product[] = [];
  
  // Seed initial 15 base plants with high-fidelity info
  plantBases.forEach((p, idx) => {
    const isPopular = idx % 3 === 0;
    const isBestSeller = idx % 4 === 0;
    const price = 299 + (idx * 45) % 800;
    const originalPrice = Math.round(price * 1.3);
    const rating = parseFloat((4.2 + (idx * 0.17) % 0.8).toFixed(1));
    const reviewsCount = 12 + (idx * 27) % 300;
    
    list.push({
      id: `plant-${idx + 1}`,
      name: p.name,
      category: 'plant',
      subCategory: p.subCategory,
      price,
      originalPrice,
      rating,
      reviewsCount,
      description: `The ${p.name} is a stunning addition to any home. Highly regarded for its aesthetic value and eco-friendly benefits. Ideal for adding a touch of natural tranquility to your living or workspace, it also helps filter common airborne toxins and releases pure oxygen.`,
      image: IMAGES.plants[idx % IMAGES.plants.length],
      benefits: [
        'Naturally filters air toxins like formaldehyde and benzene',
        'Improves ambient humidity and indoor moisture levels',
        'Enhances focus, productivity, and reduces stress',
        'Comes potted in our biodegradable eco-coco coir starter cup'
      ],
      specifications: {
        'Botanical Name': p.name.includes('(') ? p.name.split('(')[1].replace(')', '') : p.name,
        'Plant Height': `${20 + (idx * 5) % 40} cm to ${40 + (idx * 10) % 80} cm`,
        'Potted In': 'Eco-coco cup',
        'Ideal Placement': p.sun.includes('Indirect') ? 'Indoor / Living Room' : 'Balcony / Outdoor'
      },
      careInstructions: {
        sunlight: p.sun,
        water: p.water,
        difficulty: p.difficulty,
        growthTime: `${3 + (idx % 4)} to ${6 + (idx % 6)} Months`
      },
      inStock: idx !== 14, // make one out of stock
      isPopular,
      isBestSeller,
      ecoImpact: p.impact,
      carbonSavedGrams: p.carbon,
    });
  });

  // Programmatically generate remaining 85 plants to hit exactly 100
  const adjectives = ['Premium', 'Deluxe', 'Exotic', 'Dwarf', 'Vibrant', 'Variegated', 'Mini', 'Golden', 'Royal', 'Rare'];
  const locations = ['Kashmiri', 'Pune Special', 'Kerala', 'Himalayan', 'Goan', 'Nursery Choice', 'Ooty Special'];
  
  for (let i = list.length; i < 100; i++) {
    const base = plantBases[i % plantBases.length];
    const adj = adjectives[i % adjectives.length];
    const loc = locations[i % locations.length];
    const name = `${adj} ${loc} ${base.name.split('(')[0].trim()}`;
    const price = 199 + (i * 23) % 1200;
    const rating = parseFloat((4.0 + (i * 0.08) % 0.9).toFixed(1));
    const reviewsCount = 5 + (i * 13) % 150;
    
    list.push({
      id: `plant-${i + 1}`,
      name,
      category: 'plant',
      subCategory: base.subCategory,
      price,
      originalPrice: Math.round(price * 1.25),
      rating,
      reviewsCount,
      description: `A unique variation of the classic ${base.name}. Handpicked by local nursery experts, this ${name} is acclimated for local Indian climates, ensuring superior longevity and lush green foliage. Perfect as an eco-friendly gift or home decoration.`,
      image: IMAGES.plants[i % IMAGES.plants.length],
      benefits: [
        'Robust growth habit adapted for home environments',
        'High oxygen output and natural carbon sequestration',
        'Improves mental well-being and visual appeal of spaces'
      ],
      specifications: {
        'Plant Height': `${15 + (i * 3) % 30} cm`,
        'Water Preference': base.water,
        'Sunlight Required': base.sun
      },
      careInstructions: {
        sunlight: base.sun,
        water: base.water,
        difficulty: base.difficulty,
        growthTime: '4-8 Months'
      },
      inStock: i % 18 !== 0,
      isPopular: i % 8 === 0,
      isBestSeller: i % 9 === 0,
      ecoImpact: base.impact,
      carbonSavedGrams: base.carbon,
    });
  }

  return list;
};

// Base Pot templates
const potBases = [
  { name: 'Self-Watering Eco Planter', subCategory: 'Plastic', price: 149 },
  { name: 'Classic Terracotta Clay Pot', subCategory: 'Clay', price: 99 },
  { name: 'Pastel Ceramic Glazed Pot', subCategory: 'Ceramic', price: 299 },
  { name: 'Macrame Hanging Planter', subCategory: 'Hanging', price: 199 },
  { name: 'Handcrafted Brass Finish Pot', subCategory: 'Metal', price: 499 },
  { name: 'Geometric White Ceramic Pot', subCategory: 'Ceramic', price: 349 },
  { name: 'Biodegradable Coco Coir Pot', subCategory: 'Clay', price: 49 },
  { name: 'Coconut Shell Hanging Basket', subCategory: 'Hanging', price: 159 }
];

// Helper to generate 50 pots
const generatePots = (): Product[] => {
  const list: Product[] = [];
  for (let i = 0; i < 50; i++) {
    const base = potBases[i % potBases.length];
    const index = i + 1;
    const sizes = ['Small', 'Medium', 'Large', 'Extra Large'];
    const size = sizes[i % sizes.length];
    const name = `${size} ${base.name}`;
    const price = base.price + (i % 4) * 50;
    const rating = parseFloat((4.1 + (i * 0.05) % 0.8).toFixed(1));
    
    list.push({
      id: `pot-${index}`,
      name,
      category: 'pot',
      subCategory: base.subCategory,
      price,
      originalPrice: Math.round(price * 1.2),
      rating,
      reviewsCount: 8 + (i * 5) % 100,
      description: `A premium ${base.subCategory} pot designed to complement any plant. Sturdy, functional, and aesthetically pleasing. Features proper drainage holes to avoid root rot. Made with durable eco-friendly materials.`,
      image: IMAGES.pots[i % IMAGES.pots.length],
      benefits: [
        'Optimal drainage system prevents root decay',
        'Durable, weather-resistant coating for indoor/outdoor use',
        'Eco-friendly materials sourcing'
      ],
      specifications: {
        'Material': base.subCategory,
        'Size': size,
        'Diameter': `${10 + (i % 4) * 5} inches`,
        'Drainage Holes': 'Yes'
      },
      inStock: i % 15 !== 0,
      isPopular: i % 6 === 0,
      ecoImpact: '100% recyclable material',
      carbonSavedGrams: 200,
    });
  }
  return list;
};

// Base Seed templates
const seedBases = [
  { name: 'Organic Tomato Seeds', subCategory: 'Vegetable' },
  { name: 'Sweet Basil Herb Seeds', subCategory: 'Herb' },
  { name: 'French Marigold Flower Seeds', subCategory: 'Flower' },
  { name: 'Giant Sunflower Seeds', subCategory: 'Flower' },
  { name: 'Coriander (Dhania) Seeds', subCategory: 'Herb' },
  { name: 'Spicy Green Chilli Seeds', subCategory: 'Vegetable' },
  { name: 'Fresh Spinach (Palak) Seeds', subCategory: 'Vegetable' },
  { name: 'Earthy Mint Herb Seeds', subCategory: 'Herb' }
];

// Helper to generate 30 seed packs
const generateSeeds = (): Product[] => {
  const list: Product[] = [];
  for (let i = 0; i < 30; i++) {
    const base = seedBases[i % seedBases.length];
    const index = i + 1;
    const isHybrid = i % 2 === 0;
    const prefix = isHybrid ? 'Hybrid' : 'Desi Organic';
    const name = `${prefix} ${base.name}`;
    const price = 49 + (i % 3) * 15;
    const rating = parseFloat((4.3 + (i * 0.04) % 0.6).toFixed(1));
    
    list.push({
      id: `seed-${index}`,
      name,
      category: 'seed',
      subCategory: base.subCategory,
      price,
      originalPrice: Math.round(price * 1.3),
      rating,
      reviewsCount: 15 + (i * 9) % 120,
      description: `High germination rate (${rating > 4.5 ? '92%' : '85%'}) ${name} packet. Contains 100% organic, non-GMO heirloom seeds. Easy to grow in pots, kitchen gardens, or grow bags. Comes with a detailed sowing guide card.`,
      image: IMAGES.seeds[i % IMAGES.seeds.length],
      benefits: [
        'High germination guarantee of over 85%',
        '100% organic, non-GMO, chemical-free seeds',
        'Perfect for urban kitchen balcony gardens'
      ],
      specifications: {
        'Seed Count': `${50 + (i % 5) * 50} seeds`,
        'Germination Rate': `${85 + (i % 3) * 4}%`,
        'Sowing Depth': '0.5 cm',
        'Harvest Time': '60-90 days'
      },
      inStock: true,
      ecoImpact: 'Grows food locally, saves shipping carbon',
      carbonSavedGrams: 500,
    });
  }
  return list;
};

// Base Fertilizer templates
const fertBases = [
  { name: 'Pure Organic Vermicompost', subCategory: 'Compost', price: 99 },
  { name: 'Cold-pressed Neem Cake Powder', subCategory: 'Organic', price: 120 },
  { name: 'Seaweed Extract Liquid Fertilizer', subCategory: 'Liquid', price: 249 },
  { name: 'Steamed Bone Meal Powder', subCategory: 'Organic', price: 140 },
  { name: 'Decomposed Cow Dung Manure', subCategory: 'Compost', price: 79 },
  { name: 'Epsom Salt (Magnesium Sulfate)', subCategory: 'Organic', price: 110 }
];

// Helper to generate 20 fertilizers
const generateFertilizers = (): Product[] => {
  const list: Product[] = [];
  for (let i = 0; i < 20; i++) {
    const base = fertBases[i % fertBases.length];
    const index = i + 1;
    const weight = i % 2 === 0 ? '1 kg' : '5 kg';
    const name = `${base.name} (${weight})`;
    const price = weight === '5 kg' ? base.price * 3.5 : base.price;
    const rating = parseFloat((4.4 + (i * 0.03) % 0.5).toFixed(1));
    
    list.push({
      id: `fertilizer-${index}`,
      name,
      category: 'fertilizer',
      subCategory: base.subCategory,
      price: Math.round(price),
      originalPrice: Math.round(price * 1.25),
      rating,
      reviewsCount: 20 + (i * 12) % 200,
      description: `Give your plants the absolute best nutrition with our ${name}. Rich in NPK (Nitrogen, Phosphorus, Potassium) and essential micro-nutrients. Restores soil biology, enhances foliage color, and boosts root development naturally.`,
      image: IMAGES.fertilizers[i % IMAGES.fertilizers.length],
      benefits: [
        '100% natural and organic nutrients release',
        'Improves soil aeration and water retention capacity',
        'Acts as a natural pest repellent (for Neem variants)'
      ],
      specifications: {
        'Weight': weight,
        'Type': base.subCategory,
        'Application': 'Topsoil mixing or dilution',
        'Frequency': 'Every 15-30 days'
      },
      inStock: true,
      ecoImpact: 'Restores natural soil microbes',
      carbonSavedGrams: 800,
    });
  }
  return list;
};

// Base Tool templates
const toolBases = [
  { name: 'Ergonomic Hand Trowel', subCategory: 'Hand Tools', price: 149 },
  { name: 'Professional Bypass Pruning Shears', subCategory: 'Pruning', price: 349 },
  { name: 'Heavy-duty Hand Rake', subCategory: 'Hand Tools', price: 129 },
  { name: 'Claw-grip Gardening Gloves', subCategory: 'Basic', price: 99 },
  { name: 'Premium Copper Spray Watering Can', subCategory: 'Basic', price: 399 },
  { name: 'Complete 5-Piece Gardening Tool Kit', subCategory: 'Premium', price: 699 }
];

// Helper to generate 15 tools
const generateTools = (): Product[] => {
  const list: Product[] = [];
  for (let i = 0; i < 15; i++) {
    const base = toolBases[i % toolBases.length];
    const index = i + 1;
    const isRustFree = i % 2 === 0;
    const name = `${isRustFree ? 'Rust-Free' : 'Classic'} ${base.name}`;
    const price = base.price + (i % 3) * 30;
    const rating = parseFloat((4.2 + (i * 0.05) % 0.7).toFixed(1));
    
    list.push({
      id: `tool-${index}`,
      name,
      category: 'tool',
      subCategory: base.subCategory,
      price,
      originalPrice: Math.round(price * 1.3),
      rating,
      reviewsCount: 11 + (i * 4) % 80,
      description: `Professional-grade ${name}. Made with high-tensile carbon steel handles and comfortable non-slip grips. Ideal for digging, weeding, pruning, and loosening soil. Designed to reduce hand strain during long gardening sessions.`,
      image: IMAGES.tools[i % IMAGES.tools.length],
      benefits: [
        'Heavy-duty steel construction resists bending',
        'Soft ergonomic handles reduce hand fatigue',
        'Rust-resistant coating for durable longevity'
      ],
      specifications: {
        'Material': 'Carbon Steel & Rubber Grip',
        'Rust Resistant': isRustFree ? 'Yes' : 'Coated',
        'Weight': `${200 + i * 50}g`,
        'Warranty': '6 Months Manufacturer Warranty'
      },
      inStock: true,
      ecoImpact: 'Built to last, reducing metal waste',
      carbonSavedGrams: 300,
    });
  }
  return list;
};

// Generates Eco-Friendly Gift Packs (combos)
const generateGifts = (): Product[] => {
  const giftCombos = [
    { name: 'Birthday Air-Purifier Hamper', subCategory: 'Birthday Gifts', price: 799, plants: 'Snake Plant + Peace Lily', pot: 'Ceramic Pots' },
    { name: 'Wedding Blessing Green Combo', subCategory: 'Wedding Gifts', price: 1299, plants: 'Areca Palm + Bonsai Jade', pot: 'Brass Finish Pots' },
    { name: 'Eco-Friendly Office Desk Trio', subCategory: 'Corporate Gifts', price: 999, plants: 'ZZ Plant + Succulent + Aloe', pot: 'Premium Pots' },
    { name: 'Festive Shubh Tulsi Combo', subCategory: 'Festival Gifts', price: 599, plants: 'Sacred Tulsi + Jasmine', pot: 'Brass finish Metal Pot' },
    { name: 'Housewarming Green Starter Kit', subCategory: 'Custom Gift Packs', price: 1499, plants: 'Monstera + Pothos + Neem', pot: 'Self-watering Pots + Vermicompost + Trowel' },
    { name: 'Kids Gardening Grow Kit', subCategory: 'Custom Gift Packs', price: 449, plants: 'Tomato seeds + Marigold seeds', pot: '2 Biodegradable Pots + Soil Mix + Mini Spade' }
  ];

  return giftCombos.map((g, idx) => ({
    id: `gift-${idx + 1}`,
    name: g.name,
    category: 'gift',
    subCategory: g.subCategory,
    price: g.price,
    originalPrice: Math.round(g.price * 1.35),
    rating: parseFloat((4.6 + (idx * 0.06) % 0.4).toFixed(1)),
    reviewsCount: 34 + idx * 12,
    description: `Express your care with our curated ${g.name}. Includes healthy pre-potted plants (${g.plants}), premium planters (${g.pot}), and a customizable greeting card. Packaged in our signature zero-plastic organic gift box wrapping.`,
    image: IMAGES.gifts[idx % IMAGES.gifts.length],
    benefits: [
      '100% plastic-free, biodegradable luxury gifting box',
      'Includes custom hand-written message card',
      'Perfect combination of aesthetics and health benefits',
      'Every combo plants an extra tree under the Green India Mission!'
    ],
    specifications: {
      'Gift Contents': g.plants,
      'Planter Details': g.pot,
      'Card Option': 'Digital or Printed Seed-Paper Card',
      'Impact Extra': 'Plants 1 tree in Rajasthan drylands'
    },
    inStock: true,
    isPopular: true,
    ecoImpact: 'Carbon-neutral packing + 1 tree planted',
    carbonSavedGrams: 25000, // Very high because of extra tree planted!
  }));
};

export const MOCK_PRODUCTS = [
  ...generatePlants(),
  ...generatePots(),
  ...generateSeeds(),
  ...generateFertilizers(),
  ...generateTools(),
  ...generateGifts(),
];

// 5 Seed Ball plantation options (specific subset of plants/seeds for direct planting)
export const MOCK_SEED_BALLS: Product[] = [
  {
    id: 'seedball-1',
    name: 'Neem & Banyan Seed Balls (Pack of 20)',
    category: 'seed',
    subCategory: 'Seed Balls',
    price: 99,
    originalPrice: 150,
    rating: 4.8,
    reviewsCount: 154,
    description: 'Clay and organic compost balls embedded with Native Neem and Banyan seeds. Just throw them on empty patches of land or hillsides before the monsoon, and they will sprout naturally! Coated with natural pest repellent to prevent birds from eating them.',
    image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&auto=format&fit=crop&q=80',
    benefits: ['No digging or planting effort required', 'Protective clay shell resists insects and birds', 'Supports massive afforestation in drylands'],
    specifications: { 'Pack Content': '20 Seed Balls', 'Seed Type': 'Native Indian Trees', 'Best Throw Time': 'June - August (Monsoons)' },
    inStock: true,
    ecoImpact: 'Plants 20 native trees in nature',
    carbonSavedGrams: 100000,
  },
  {
    id: 'seedball-2',
    name: 'Wildflower Bee-Friendly Seed Balls (Pack of 50)',
    category: 'seed',
    subCategory: 'Seed Balls',
    price: 149,
    originalPrice: 200,
    rating: 4.7,
    reviewsCount: 89,
    description: 'Perfect for roadside throws or vacant city plots. Contains Marigold, Sunflower, and Cosmos seeds mixed with clay and rich organic nutrients. Promotes native bee populations and creates micro-habitats in cities.',
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=600&auto=format&fit=crop&q=80',
    benefits: ['Attracts bees, butterflies, and ladybugs', 'Beautifies urban concrete spaces with colors', 'Extremely high germination rate in rains'],
    specifications: { 'Pack Content': '50 Seed Balls', 'Seed Type': 'Wildflowers Mix', 'Best Place': 'Roadsides, Gardens, Fields' },
    inStock: true,
    ecoImpact: 'Restores urban pollinator habitats',
    carbonSavedGrams: 15000,
  },
  {
    id: 'seedball-3',
    name: 'Miyawaki Forest Seed Balls Combo (Pack of 100)',
    category: 'seed',
    subCategory: 'Seed Balls',
    price: 299,
    originalPrice: 450,
    rating: 4.9,
    reviewsCount: 312,
    description: 'A curated mix of multi-tiered native trees (Shrubs, Sub-trees, Canopy trees). Ideal for creating fast-growing dense micro-forests. Highly recommended for school drives, community volunteering, and NGOs.',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&auto=format&fit=crop&q=80',
    benefits: ['Creates self-sustaining dense micro-forests', '100% native species ensures 90%+ local survival', 'Ideal for corporate CSR green planting drives'],
    specifications: { 'Pack Content': '100 Seed Balls', 'Species Included': 'Neem, Peepal, Babul, Palash, Sheesham', 'Coverage Area': 'Approx 200 sq.ft' },
    inStock: true,
    ecoImpact: 'Massive carbon sequestration potential',
    carbonSavedGrams: 500000,
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Ramesh Kumar',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop',
    rating: 5,
    date: 'July 5, 2026',
    comment: 'The plants were delivered in absolute mint condition! The coco coir pots are amazing. Ordering through WhatsApp was super quick.',
    verified: true,
  },
  {
    id: 'rev-2',
    userName: 'Anjali Sharma',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop',
    rating: 5,
    date: 'June 28, 2026',
    comment: 'Gave the Wedding Blessing Combo to my brother. The premium brass pot looks gorgeous in his living room! Great eco impact too.',
    verified: true,
  },
  {
    id: 'rev-3',
    userName: 'Col. V.K. Singh (Retd.)',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop',
    rating: 4,
    date: 'June 15, 2026',
    comment: 'Highly satisfied with the Vermicompost. My rose plants have started blooming like never before. Large touch targets in the app make it very easy to use for senior citizens.',
    verified: true,
  },
  {
    id: 'rev-4',
    userName: 'Sunita Patel',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop',
    rating: 5,
    date: 'May 30, 2026',
    comment: 'Seed balls are brilliant! Threw a bunch on the empty highway stretch near my farm, and with the first rains, they have sprouted. Amazing initiative!',
    verified: true,
  }
];

export const MOCK_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do you deliver plants safely?',
    answer: 'We pack our plants in specially designed, ventilated biodegradable cardboard boxes. The soil is locked in place using organic coco coir wrap, preventing any spillage or damage. If a plant arrives damaged, we replace it for free!',
  },
  {
    id: 'faq-2',
    question: 'What is the Green India Mission integration?',
    answer: 'For every plant or eco-gift combo you buy, a portion of the proceeds goes directly to planting native trees in deforested areas of Rajasthan, Madhya Pradesh, and Uttarakhand. You can track your trees and total carbon saved directly in your profile!',
  },
  {
    id: 'faq-3',
    question: 'How does WhatsApp Order work?',
    answer: 'Just click the WhatsApp Order button on any product or cart page. It will compile your cart details into a pre-written text message and open WhatsApp, letting you complete your order with minimal typing in English or Hindi.',
  },
  {
    id: 'faq-4',
    question: 'Are the plants easy to care for?',
    answer: 'Yes! We categorize plants into Easy, Medium, and Hard. If you are a beginner, we recommend starting with Easy plants like Snake Plants, Aloe Vera, or Pothos, which require very little watering and indirect sunlight.',
  },
  {
    id: 'faq-5',
    question: 'Can I choose standard Cash on Delivery (COD)?',
    answer: 'Absolutely! We offer Cash on Delivery across 18,000+ pin codes in India, alongside secure UPI, Credit/Debit cards, and direct WhatsApp payment options.',
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: '🌿 Plant Care Tip of the Day',
    message: 'Monstera leaves love humidity! Spray water on them twice a week to keep their shine and speed up growth.',
    type: 'tip',
    date: '2 hours ago',
    read: false,
  },
  {
    id: 'notif-2',
    title: '🎉 Order Shipped Successfully',
    message: 'Your Green Birthday Hamper is out for delivery with tracking ID #GG-8921. It will reach you by this evening.',
    type: 'order',
    date: 'Yesterday',
    read: true,
  },
  {
    id: 'notif-3',
    title: '🔥 Today\'s Exclusive Deal',
    message: 'Get flat 25% off on all Self-watering Pots & Ceramic Pots. Use code ECOPOT at checkout. Offer valid till midnight!',
    type: 'offer',
    date: '2 days ago',
    read: true,
  },
  {
    id: 'notif-4',
    title: '🌳 Green Mission Update',
    message: 'GreenGift community has just crossed 10,000 trees planted in the Thar Desert! View the updated leaderboard.',
    type: 'mission',
    date: '3 days ago',
    read: true,
  }
];

export const MOCK_MISSION_DRIVES: MissionDrive[] = [
  {
    id: 'drive-1',
    title: 'Yamuna Floodplain Seed Ball Throw',
    location: 'New Delhi, Delhi NCR',
    date: 'Sunday, July 19, 2026',
    description: 'Join local volunteers to throw 5,000 native seed balls along the Yamuna floodplains. Perfect community activity to restore soil quality and plant native trees without digging.',
    volunteersCount: 142,
    image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&auto=format&fit=crop&q=80',
    isJoined: false,
  },
  {
    id: 'drive-2',
    title: 'Aravalli Afforestation Drive',
    location: 'Gurugram Hills, Haryana',
    date: 'Saturday, August 1, 2026',
    description: 'Help restore the dry Aravalli range. We will be planting 200 native saplings including Neem, Peepal, and Palash. Shovels, compost, and refreshments will be provided.',
    volunteersCount: 284,
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&auto=format&fit=crop&q=80',
    isJoined: true,
  },
  {
    id: 'drive-3',
    title: 'Sanjay Gandhi National Park Plantation',
    location: 'Borivali, Mumbai',
    date: 'Sunday, August 16, 2026',
    description: 'A monsoon drive to plant native shrubs and bamboo clusters to prevent soil erosion. Recommended for children and corporate teams.',
    volunteersCount: 95,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    isJoined: false,
  }
];

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { id: 'l-1', name: 'Amit Pathak', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop', treesPlanted: 147, points: 7350, rank: 1 },
  { id: 'l-2', name: 'Suhail Khan', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop', treesPlanted: 122, points: 6100, rank: 2 },
  { id: 'l-3', name: 'Neha Deshmukh', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop', treesPlanted: 98, points: 4900, rank: 3 },
  { id: 'l-4', name: 'Rahul Sen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop', treesPlanted: 74, points: 3700, rank: 4 },
  { id: 'l-5', name: 'Pooja Nair', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop', treesPlanted: 52, points: 2600, rank: 5 }
];

export const MOCK_USER: UserProfile = {
  name: 'Rajesh Sharma',
  phone: '+91 98765 43210',
  email: 'rajesh.sharma@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop',
  savedAddresses: [
    {
      id: 'addr-1',
      label: '🏠 Home',
      fullName: 'Rajesh Sharma',
      phone: '+91 98765 43210',
      addressLine: 'Flat 402, Green Meadows, Sector 45',
      city: 'Gurugram, Haryana',
      pincode: '122003'
    },
    {
      id: 'addr-2',
      label: '🏢 Work',
      fullName: 'Rajesh Sharma',
      phone: '+91 98765 43210',
      addressLine: '7th Floor, Eco-Space IT Park, Bellandur',
      city: 'Bengaluru, Karnataka',
      pincode: '560103'
    }
  ],
  treesPlanted: 14,
  carbonSavedKg: 215,
  seedBallsPurchased: 120,
  badges: [
    {
      id: 'badge-1',
      name: 'Eco Starter',
      description: 'Purchased your first air-purifying plant',
      icon: 'sprout',
      unlockedAt: '12 May 2026'
    },
    {
      id: 'badge-2',
      name: 'Forest Builder',
      description: 'Planted more than 10 trees in Green India Mission',
      icon: 'tree',
      unlockedAt: '05 June 2026'
    },
    {
      id: 'badge-3',
      name: 'Seed Thrower',
      description: 'Bought and dispersed over 100 seed balls',
      icon: 'leaf',
      unlockedAt: '25 June 2026'
    }
  ]
};
