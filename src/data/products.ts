export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  category: 'treadmills' | 'bikes' | 'dumbbells' | 'plates' | 'stations' | 'benches' | 'strength' | 'accessories';
  categoryName: string;
  images: string[];
  rating: number;
  reviewCount: number;
  availability: 'in-stock' | 'low-stock' | 'out-of-stock';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  discountPercentage?: number;
  sku: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  reviews: Array<{
    id: string;
    author: string;
    rating: number;
    date: string;
    comment: string;
    verified: boolean;
  }>;
}

export const PRODUCTS: Product[] = [
  {
    id: 'bav-001',
    name: 'Bavidex Commercial Heavy-Duty Treadmill pro',
    slug: 'commercial-heavy-duty-treadmill-pro',
    price: 850000,
    originalPrice: 950000,
    category: 'treadmills',
    categoryName: 'Treadmills',
    images: [
      '/images/treadmill_main.jpg',
      '/images/gym_setup_high.jpg',
      '/images/strength_training.jpg'
    ],
    rating: 4.9,
    reviewCount: 38,
    availability: 'in-stock',
    isBestSeller: true,
    isNewArrival: false,
    discountPercentage: 11,
    sku: 'BVX-TD-900',
    description: 'Decommercial-grade treadmill designed for professional fitness centers and home gyms. Features an ultra-quiet 4.5HP heavy-duty DC motor, responsive multi-point shock absorption system to protect your joints, and modern console supporting pre-set cardiac and fat-burn programs.',
    features: [
      'Industrial-grade 4.5 HP continuous motor (Peak 6.0 HP)',
      'Spacious 55cm x 150cm multi-layered running belt',
      '0 - 15% motorized incline for extreme slope trainings',
      'Advanced spring-flex shock absorption system',
      'Max user capacity up to 180kg',
      'Robust LCD display showcasing velocity, mileage, calories, and cardiac metrics'
    ],
    specifications: {
      'Motor Power': '4.5 HP continuous / 6.0 HP Peak',
      'Speed Range': '1.0 - 22.0 km/h',
      'Incline Level': '0 - 15% Smart Motorized Incline',
      'Running Area': '1500mm x 550mm',
      'Max User Weight': '180 KG',
      'Console Display': '7-inch Blue Backlight LCD',
      'Warranty': '3 Years Frame & Motor Warranty'
    },
    reviews: [
      {
        id: 'rev-1a',
        author: 'Emeka Nwosu',
        rating: 5,
        date: '2026-04-12',
        comment: 'This trainer is excellent! It stands solid even at maximum speed. No noise at all, perfect for our estate home in Lekki.',
        verified: true
      },
      {
        id: 'rev-1b',
        author: 'Toyin Adesina',
        rating: 4.8,
        date: '2026-05-02',
        comment: 'Very premium. Bavidex team delivered and assembled it on schedule. Loving the automated slope settings.',
        verified: true
      }
    ]
  },
  {
    id: 'bav-002',
    name: 'Bavidex Ultra-Slim Foldable Walking Pad',
    slug: 'ultra-slim-foldable-walking-pad',
    price: 380000,
    category: 'treadmills',
    categoryName: 'Treadmills',
    images: [
      '/images/walking_pad_main.jpg',
      '/images/treadmill_main.jpg'
    ],
    rating: 4.7,
    reviewCount: 24,
    availability: 'in-stock',
    isBestSeller: false,
    isNewArrival: true,
    sku: 'BVX-WP-100',
    description: 'An elegant space-saving walk pad perfect for light jogging or under-desk walking. Equipped with smart remote control and dual folding mechanisms, it is easy to stow away under your sofa or bed. Ideal for keeping active at home or in the office.',
    features: [
      '180-degree folding technology maximizing workspace storage',
      'Smart speed control adapts to your steps',
      'Quiet brush-less motor (65dB operation noise)',
      'Subtle LED dashboard tracking progress live',
      'Supports speeds from 0.5 to 6.0 km/h',
      'Lightweight aluminum frame'
    ],
    specifications: {
      'Motor Power': '1.25 HP',
      'Speed Range': '0.5 - 6.0 km/h',
      'Maximum Load': '100 KG',
      'Folded Dimensions': '822mm x 547mm x 129mm',
      'Control Method': 'Remote Control & App Integration',
      'Net Weight': '22 KG'
    },
    reviews: [
      {
        id: 'rev-2a',
        author: 'Ngozi Obi',
        rating: 5,
        date: '2026-05-18',
        comment: 'Absolutely love how flat it folds! Fits perfectly under the bed. Great customer support from Bavidex.',
        verified: true
      }
    ]
  },
  {
    id: 'bav-003',
    name: 'Bavidex 40kg Premium Adjustable Dumbbell Set',
    slug: '40kg-premium-adjustable-dumbbell-set',
    price: 185000,
    originalPrice: 220000,
    category: 'dumbbells',
    categoryName: 'Dumbbells',
    images: [
      '/images/dumbbells_adjustable.jpg',
      '/images/strength_training.jpg'
    ],
    rating: 4.8,
    reviewCount: 56,
    availability: 'in-stock',
    isBestSeller: true,
    isNewArrival: false,
    discountPercentage: 15,
    sku: 'BVX-ADB-40',
    description: 'Ditch the clutter of 15 different pairs of dumbbells. Our premium dial system allows you to easily switch intensity starting from 5kg up to 40kg. Made of laser-cut steel with contoured non-slip grip handlebars for secure lifting sessions.',
    features: [
      'Replace 15 pairs of traditional weights in a single block',
      'Robust dialect selector click mechanism',
      'Heavy-duty molded thermoplastic shield preventing metal-on-metal clattering',
      'Textured chrome grip for a secure, professional hold',
      'Heavy duty custom storage tray included'
    ],
    specifications: {
      'Weight Range': '5 KG to 40 KG (11 lbs to 90 lbs)',
      'Weight Settings': '15 individual increments',
      'Handle Type': 'Contoured Non-Slip Chrome',
      'Material': 'Laser-cut industrial plate steel with scratch guards',
      'Tray Base': 'Impact-resistant polycarbonate'
    },
    reviews: [
      {
        id: 'rev-3a',
        author: 'Adebayo Alao',
        rating: 5,
        date: '2026-04-30',
        comment: 'Saves so much space! The click system is very smooth. Definitely worth every kobo.',
        verified: true
      }
    ]
  },
  {
    id: 'bav-004',
    name: 'Bavidex Heavy-Duty Multi-Gym Station Pro',
    slug: 'heavy-duty-multi-gym-station-pro',
    price: 1250000,
    category: 'stations',
    categoryName: 'Multi-Gym Stations',
    images: [
      '/images/strength_training.jpg',
      '/images/gym_setup_high.jpg'
    ],
    rating: 4.9,
    reviewCount: 15,
    availability: 'low-stock',
    isBestSeller: true,
    isNewArrival: true,
    sku: 'BVX-MG-88',
    description: 'A complete all-in-one gym station designed for ultimate strength training. It combines a chest press, lat pulldown, leg developer, preacher curl pad, and low pulley system. Built with exceptionally thick commercial steel tube frame to support intense heavy loads safely.',
    features: [
      '100kg solid vinyl plate selector weight stack',
      'Aircraft-grade cables rated at 2000 lbs tensile strength',
      'Padded deep-steeled double stitched cushions',
      'Durable powder coat paint prevention finish',
      'Multi-grip press arm configuration'
    ],
    specifications: {
      'Weight Stack': '100 KG (Selectorized)',
      'Frame Gauge': '12-gauge 50px x 100px Steel tubing',
      'Cables': 'Steel core nylon coated aircraft specifications',
      'Pulley Diameter': '95mm impact-resistant fiberglass nylon',
      'Exercises Supported': 'Over 35 unique movements',
      'Max User Weight': '160 KG'
    },
    reviews: [
      {
        id: 'rev-4a',
        author: 'Chinedu Egwu',
        rating: 5,
        date: '2026-05-12',
        comment: 'This is a commercial workout station in my garage. Assembly was structured and the action is super smooth. Customer support was excellent helping set this up.',
        verified: true
      }
    ]
  },
  {
    id: 'bav-005',
    name: 'Bavidex Pro Stationary Spin Exercise Bike',
    slug: 'pro-stationary-spin-exercise-bike',
    price: 320000,
    originalPrice: 350000,
    category: 'bikes',
    categoryName: 'Exercise Bikes',
    images: [
      '/images/spin_bike_pro.jpg',
      '/images/treadmill_main.jpg'
    ],
    rating: 4.8,
    reviewCount: 19,
    availability: 'in-stock',
    isBestSeller: false,
    isNewArrival: true,
    discountPercentage: 9,
    sku: 'BVX-SB-550',
    description: 'Burn calories with our pro-grade magnetic spin bike. Features a quiet magnetic resistance control belt, dynamic 18kg bidirectional flywheel, and ergonomic, fully adjustable leather seat. Keep track of your cadence, RPM, and time on the high contrast dashboard.',
    features: [
      '18kg fly-wheel paired with a smooth belt-drive transmission',
      'Whisper silent magnetic resistance',
      '4-way adjustable ergonomic seat and handlebar config',
      'Heavy-duty alloy pedals with safety cages',
      'Universal tablet holder and water bottle mounts'
    ],
    specifications: {
      'Flywheel Weight': '18 KG Solid Bidirectional',
      'Resistance System': 'Stepless Magnetic Adjustment',
      'Drive System': 'Silent Poly-V Belt Drive',
      'Max User Capacity': '150 KG',
      'Monitor': 'Time, Speed, Distance, Calories, Pulse, Odometer',
      'Pedals': 'Alloy cages with adjustment straps'
    },
    reviews: [
      {
        id: 'rev-5a',
        author: 'Fatima Yar’Adua',
        rating: 5,
        date: '2026-06-02',
        comment: 'Highly professional build. The magnetic flywheel makes absolutely zero noise. Spinning is so fluid.',
        verified: true
      }
    ]
  },
  {
    id: 'bav-006',
    name: 'Bavidex Adjustable Multi-Position Weight Bench',
    slug: 'adjustable-multi-position-weight-bench',
    price: 145000,
    category: 'benches',
    categoryName: 'Gym Benches',
    images: [
      '/images/weight_bench_adj.jpg',
      '/images/strength_training.jpg'
    ],
    rating: 4.6,
    reviewCount: 31,
    availability: 'in-stock',
    isBestSeller: true,
    isNewArrival: false,
    sku: 'BVX-WB-220',
    description: 'Perform decline, flat, or extreme incline bench presses with safety. This multi-position utility bench has a quick ladder adjustment system for both the spine rest and seat pad. Covered with sweat-resistant hybrid commercial leather covers and thick supportive padding.',
    features: [
      '7 adjustable spine angle settings (-15° to 85°)',
      '3 seat cushion slope adjustments',
      'Heavy duty 300kg total load capacity',
      'Tear-resistant Double-stitched vinyl upholstery cushion',
      'Rear built-in wheels for easy transport around your rack room'
    ],
    specifications: {
      'Total Capacity': '300 KG (User + Lift load)',
      'Positions': '7 Backrest Angles, 3 Seat Angles',
      'Steel Width': '50mm heavy gauge steel frame',
      'Pad Thickness': '60mm high-density premium comfort foam',
      'Net Weight': '18.5 KG'
    },
    reviews: [
      {
        id: 'rev-6a',
        author: 'Tunde Bakare',
        rating: 4.5,
        date: '2026-05-15',
        comment: 'Extremely supportive. This pad does not sink or shift during heavy dumbell presses. Very satisfied.',
        verified: true
      }
    ]
  },
  {
    id: 'bav-007',
    name: 'Bavidex Solid Olympic Weight Plates',
    slug: 'solid-olympic-weight-plates',
    price: 95000,
    category: 'plates',
    categoryName: 'Weight Plates',
    images: [
      '/images/strength_training.jpg'
    ],
    rating: 4.9,
    reviewCount: 42,
    availability: 'in-stock',
    isBestSeller: false,
    isNewArrival: false,
    sku: 'BVX-OP-SET',
    description: 'High-density molded virgin rubber plates with a durable steel core ring insert. These olympic standard plates protect your floor from dropping damage and minimize bounce during rapid bar drops.',
    features: [
      'Fits standard 50mm Olympic barbell collars',
      'Durable solid virgin rubber compound build',
      'Low, predictable dead bounce when dropped',
      'Embossed weight marking figures',
      'Available in pairs ranging from 10kg, 15kg to 25kg'
    ],
    specifications: {
      'Collar Opening': '50.4mm Olympic standard',
      'Material': 'High-density natural rubber shell',
      'Core Design': 'Stainless steel ring insert',
      'Weight Tolerance': 'Within +/- 1% of target weight'
    },
    reviews: [
      {
        id: 'rev-7a',
        author: 'Uche Okafor',
        rating: 5,
        date: '2026-03-22',
        comment: 'Excellent bounce absorption. Dropped them repeatedly on my garage floor, no marks or damage at all.',
        verified: true
      }
    ]
  },
  {
    id: 'bav-008',
    name: 'Bavidex Ultra Power Deep Tissue Massage Gun',
    slug: 'ultra-power-deep-tissue-massage-gun',
    price: 45000,
    originalPrice: 55000,
    category: 'accessories',
    categoryName: 'Accessories',
    images: [
      '/images/strength_training.jpg'
    ],
    rating: 4.7,
    reviewCount: 68,
    availability: 'out-of-stock',
    isBestSeller: false,
    isNewArrival: false,
    discountPercentage: 18,
    sku: 'BVX-MG-100',
    description: 'Recover fast from intense lifting sessions with our muscle percussion gun. Featuring 30 speed levels, 6 customized tips, and a quiet brushless motor to release muscle knots, increase range of motion, and promote overall circulation.',
    features: [
      '30 adjustable smart speed configurations (up to 3200 RPM)',
      '6 interchangeable massage tips included for different target zones',
      'Ultra Quiet brushless motor technology',
      'Rechargeable 2500mAh Lithium-ion battery (up to 6 hours duty)',
      'Modern LCD touch speed display'
    ],
    specifications: {
      'Speed Range': '1200 - 3200 RPM',
      'Acoustic Noise': 'Under 45dB quiet operation',
      'Battery Capacity': '2500mAh Lithium Battery',
      'Charging Time': '2.5 Hours',
      'Massage Tips': 'Ball, Flat, Bullet, Fork, Shovel, Thumb'
    },
    reviews: [
      {
        id: 'rev-8a',
        author: 'Chidi Kalu',
        rating: 5,
        date: '2026-06-11',
        comment: 'Amazing power. Clears muscle fatigue so effectively. Delivery to Port Harcourt was fast.',
        verified: true
      }
    ]
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Products', icon: 'Dumbbell' },
  { id: 'treadmills', name: 'Treadmills', icon: 'Activity', count: 2 },
  { id: 'bikes', name: 'Exercise Bikes', icon: 'Bike', count: 1 },
  { id: 'dumbbells', name: 'Dumbbells', icon: 'Milestone', count: 1 },
  { id: 'plates', name: 'Weight Plates', icon: 'ChevronDown', count: 1 },
  { id: 'stations', name: 'Multi-Gym Stations', icon: 'Layers', count: 1 },
  { id: 'benches', name: 'Gym Benches', icon: 'Square', count: 1 },
  { id: 'accessories', name: 'Accessories', icon: 'Sparkles', count: 1 }
];
