import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product, CartItem, Order, NotificationItem, UserProfile, FAQItem } from '../types';
import { MOCK_PRODUCTS, MOCK_USER, MOCK_NOTIFICATIONS } from '../data/mockData';

interface AppState {
  // Theme & Language
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  // Wishlist
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  // Search History
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  // Profile & Stats
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
  addAddress: (address: Omit<UserProfile['savedAddresses'][0], 'id'>) => void;
  removeAddress: (id: string) => void;

  // Joined Plantation Drives
  joinedDrives: string[];
  toggleJoinDrive: (driveId: string) => void;

  // Orders
  orders: Order[];
  placeOrder: (orderData: {
    items: CartItem[];
    totalAmount: number;
    shippingAddress: Order['shippingAddress'];
    paymentMethod: Order['paymentMethod'];
  }) => Order;

  // Notifications
  notifications: NotificationItem[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  unreadCount: () => number;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Theme & Language
      theme: 'light',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),

      // Cart
      cart: [],
      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existingItemIndex = state.cart.findIndex((item) => item.product.id === product.id);
          if (existingItemIndex > -1) {
            const newCart = [...state.cart];
            newCart[existingItemIndex].quantity += quantity;
            return { cart: newCart };
          }
          return { cart: [...state.cart, { product, quantity }] };
        });
      },
      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        }));
      },
      updateCartQuantity: (productId, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((item) => item.product.id !== productId) };
          }
          const newCart = state.cart.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          );
          return { cart: newCart };
        });
      },
      clearCart: () => set({ cart: [] }),

      // Wishlist
      wishlist: [],
      toggleWishlist: (product) => {
        set((state) => {
          const index = state.wishlist.findIndex((p) => p.id === product.id);
          if (index > -1) {
            return { wishlist: state.wishlist.filter((p) => p.id !== product.id) };
          }
          return { wishlist: [...state.wishlist, product] };
        });
      },
      isInWishlist: (productId) => {
        return get().wishlist.some((p) => p.id === productId);
      },

      // Search History
      recentSearches: ['Monstera', 'Clay Pot', 'Organic fertilizer', 'Tulsi'],
      addRecentSearch: (query) => {
        if (!query.trim()) return;
        set((state) => {
          const filtered = state.recentSearches.filter((q) => q.toLowerCase() !== query.toLowerCase());
          return { recentSearches: [query, ...filtered].slice(0, 10) };
        });
      },
      clearRecentSearches: () => set({ recentSearches: [] }),

      // Profile & Stats
      user: MOCK_USER,
      updateUser: (updates) => set((state) => ({ user: { ...state.user, ...updates } })),
      addAddress: (address) => {
        set((state) => {
          const newAddress = {
            ...address,
            id: `addr-${Date.now()}`,
          };
          return {
            user: {
              ...state.user,
              savedAddresses: [...state.user.savedAddresses, newAddress],
            },
          };
        });
      },
      removeAddress: (id) => {
        set((state) => ({
          user: {
            ...state.user,
            savedAddresses: state.user.savedAddresses.filter((addr) => addr.id !== id),
          },
        }));
      },

      // Joined Plantation Drives
      joinedDrives: ['drive-2'], // default joined Aravalli
      toggleJoinDrive: (driveId) => {
        set((state) => {
          const isJoined = state.joinedDrives.includes(driveId);
          const newJoinedDrives = isJoined
            ? state.joinedDrives.filter((id) => id !== driveId)
            : [...state.joinedDrives, driveId];
          return { joinedDrives: newJoinedDrives };
        });
      },

      // Orders
      orders: [],
      placeOrder: (orderData) => {
        const carbonSavedGrams = orderData.items.reduce(
          (sum, item) => sum + (item.product.carbonSavedGrams || 0) * item.quantity,
          0
        );
        const seedBallsQty = orderData.items.reduce((sum, item) => {
          if (item.product.subCategory === 'Seed Balls') {
            const match = item.product.name.match(/\d+/);
            const countPerPack = match ? parseInt(match[0]) : 20;
            return sum + countPerPack * item.quantity;
          }
          return sum;
        }, 0);

        const newTreesPlanted = orderData.items.reduce((sum, item) => {
          // Gifting plants plants an extra tree! Or if they buy a plant, let's say every 2 plants plants 1 tree.
          let trees = 0;
          if (item.product.category === 'gift') {
            trees += 1 * item.quantity;
          } else if (item.product.category === 'plant') {
            trees += 0.5 * item.quantity;
          }
          return sum + trees;
        }, 0);

        const newOrder: Order = {
          id: `GG-ORDER-${1000 + Math.floor(Math.random() * 9000)}`,
          date: new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
          items: orderData.items,
          totalAmount: orderData.totalAmount,
          shippingAddress: orderData.shippingAddress,
          paymentMethod: orderData.paymentMethod,
          status: 'pending',
          ecoImpactPoints: Math.round(carbonSavedGrams / 100),
        };

        set((state) => {
          const updatedUser = {
            ...state.user,
            treesPlanted: state.user.treesPlanted + Math.ceil(newTreesPlanted),
            carbonSavedKg: state.user.carbonSavedKg + parseFloat((carbonSavedGrams / 1000).toFixed(1)),
            seedBallsPurchased: state.user.seedBallsPurchased + seedBallsQty,
          };

          // Check for new achievements
          const updatedBadges = [...state.user.badges];
          if (updatedUser.treesPlanted >= 20 && !updatedBadges.some((b) => b.id === 'badge-4')) {
            updatedBadges.push({
              id: 'badge-4',
              name: 'Oxygen Tycoon',
              description: 'Planted more than 20 trees under Green India Mission',
              icon: 'tree-outline',
              unlockedAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
            });
          }

          // Trigger new order notification
          const newNotif: NotificationItem = {
            id: `notif-${Date.now()}`,
            title: '🛍️ Order Placed Successfully',
            message: `Your order ${newOrder.id} of ₹${newOrder.totalAmount} has been received. Green India Mission stats updated!`,
            type: 'order',
            date: 'Just now',
            read: false,
          };

          return {
            orders: [newOrder, ...state.orders],
            user: { ...updatedUser, badges: updatedBadges },
            notifications: [newNotif, ...state.notifications],
          };
        });

        return newOrder;
      },

      // Notifications
      notifications: MOCK_NOTIFICATIONS,
      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),
      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
      unreadCount: () => {
        return get().notifications.filter((n) => !n.read).length;
      },
    }),
    {
      name: 'greengift-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        cart: state.cart,
        wishlist: state.wishlist,
        recentSearches: state.recentSearches,
        user: state.user,
        joinedDrives: state.joinedDrives,
        orders: state.orders,
        notifications: state.notifications,
      }),
    }
  )
);
