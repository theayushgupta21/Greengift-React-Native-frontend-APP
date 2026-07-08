export interface Product {
  id: string;
  name: string;
  category: 'plant' | 'pot' | 'seed' | 'fertilizer' | 'tool' | 'gift';
  subCategory: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  description: string;
  image: string;
  benefits: string[];
  specifications: Record<string, string>;
  careInstructions?: {
    sunlight: string;
    water: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    growthTime: string;
  };
  inStock: boolean;
  isPopular?: boolean;
  isBestSeller?: boolean;
  ecoImpact: string; // e.g. "Absorbs 10kg CO2/year"
  carbonSavedGrams: number; // For environmental impact calculations
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  shippingAddress: {
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    pincode: string;
  };
  paymentMethod: 'cod' | 'upi' | 'card' | 'whatsapp';
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  trackingNumber?: string;
  ecoImpactPoints: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'offer' | 'tip' | 'mission';
  date: string;
  read: boolean;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  avatar: string;
  savedAddresses: Array<{
    id: string;
    label: string; // Home, Work, etc.
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    pincode: string;
  }>;
  treesPlanted: number;
  carbonSavedKg: number;
  seedBallsPurchased: number;
  badges: Array<{
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt: string;
  }>;
}

export interface MissionDrive {
  id: string;
  title: string;
  location: string;
  date: string;
  description: string;
  volunteersCount: number;
  isJoined?: boolean;
  image: string;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  treesPlanted: number;
  points: number;
  rank: number;
}
