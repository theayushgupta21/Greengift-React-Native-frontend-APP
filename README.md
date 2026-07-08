# GreenGift Sustainability Platform 🌱

GreenGift is a premium, eco-friendly mobile e-commerce marketplace and afforestation program simulator built with **React Native (Expo SDK 54)**, **TypeScript**, **Expo Router**, and **Zustand**.

---

## 🌟 Key Features

*   **Premium Earthy UI/UX**: Designed using soft forest greens, sand accents, readable typography, and high legibility layouts (minimum 48px touch targets) suited for all demographics.
*   **Dual Language Engine**: Seamless support for English and हिन्दी (Hindi). Toggles instantly translate headers, chips, notifications, checkout forms, and confirmation alerts.
*   **State Persistence**: Uses a Zustand store backed by `AsyncStorage` to store Cart, Wishlist, Notifications, User Badges, and Delivery Addresses.
*   **Advanced Gifting Flow**: A custom eco-gift designer that configures message cards, seed papers, and biodegradable wrappers (Coco Coir, Jute sacks) before adding packs to the cart.
*   **Green India Mission CSR Coordinator**: Includes a carbon offset calculator, live afforestation stats (trees planted, CO₂ saved), local volunteering drive registers, and community leaderboards.
*   **Advanced Storefront & Search**: Combines list/grid layouts, category and price filter chips, rating sorting, and a voice search mic simulator.
*   **Zero Backend Required**: Comes preconfigured with a 100+ item local mock dataset (`data/mockData.ts`) and simulated checkout pipelines.

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
Run the following inside the `frontend/my-app` directory:
```bash
npm install
```

### 2. Run the Metro Bundler
Start the development server:
```bash
npx expo start
```

Press **`a`** to open in an Android Emulator, **`i`** for iOS Simulator, or scan the QR code with the Expo Go app.

---

## 📂 Project Architecture

```text
frontend/my-app/
├── app/                        # File-based routing navigation screens
│   ├── _layout.tsx             # Global Providers (GestureHandler, safe area)
│   ├── index.tsx               # Splash Onboarding & Language Selection
│   ├── cart.tsx                # Checkout Prep & Discount Coupon Engine
│   ├── checkout.tsx            # Payment selections & success animations
│   ├── search.tsx              # Autocomplete search list & voice dialog simulation
│   ├── wishlist.tsx            # Favorite products list & Move-to-Cart actions
│   ├── notifications.tsx       # Unread indicators & gardening alerts
│   └── (tabs)/                 # Main Bottom Tab Navigator
│       ├── _layout.tsx         # Translation-synced bottom tab bar
│       ├── index.tsx           # Home Dashboard (CSR stats, WhatsApp floating trigger)
│       ├── shop.tsx            # Filter products, layout toggles, price limits
│       ├── gift.tsx            # Eco-combo cards & Custom wrapper config
│       ├── mission.tsx         # Drive registrations, community leaderboard, badges
│       └── profile.tsx         # Addresses coordinator & Order History records
├── components/                 # Custom UI widgets (Button, Input, FAQ, cards, badges)
├── data/                       # Mock databases (100+ products, campaigns, users)
├── store/                      # Zustand store & AsyncStorage configuration
├── theme/                      # Visual Design tokens (colors, font weights)
└── types/                      # Strict TypeScript interfaces
```

---

## 🛡️ License
Distributed under the MIT License.
