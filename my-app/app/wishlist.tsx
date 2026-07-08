import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';
import { useStore } from '../store/useStore';

export default function WishlistScreen() {
  const router = useRouter();
  const { wishlist, toggleWishlist, addToCart, language } = useStore();

  const translations = {
    en: {
      title: 'My Wishlist',
      emptyText: 'Your wishlist is empty 💚',
      emptyBtn: 'Discover Products',
      moveAllCta: 'Move to Cart',
      removeTooltip: 'Remove',
    },
    hi: {
      title: 'मेरी इच्छा सूची',
      emptyText: 'आपकी विशलिस्ट खाली है 💚',
      emptyBtn: 'उत्पाद खोजें',
      moveAllCta: 'कार्ट में डालें',
      removeTooltip: 'हटाएं',
    },
  };

  const t = translations[language] || translations.en;

  const handleMoveToCart = (item: any) => {
    addToCart(item, 1);
    toggleWishlist(item); // Remove from wishlist once added to cart
    Alert.alert(
      language === 'hi' ? 'कार्ट में स्थानांतरित किया गया' : 'Moved to Cart',
      language === 'hi'
        ? `"${item.name}" को आपके कार्ट में स्थानांतरित कर दिया गया है।`
        : `"${item.name}" has been moved to your shopping cart.`
    );
  };

  if (wishlist.length === 0) {
    return (
      <View style={styles.container}>
        <Header title={t.title} showBack={true} />
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="heart-broken-outline" size={80} color={COLORS.textSecondary} />
          <Text style={styles.emptyTitle}>{t.emptyText}</Text>
          <Button title={t.emptyBtn} onPress={() => router.push('/(tabs)/shop')} style={styles.emptyBtnStyle} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={t.title} showBack={true} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.listSection}>
          {wishlist.map(item => (
            <View key={item.id} style={styles.wishlistItemWrapper}>
              {/* Reuse ProductCard in list style */}
              <ProductCard product={item} horizontal={true} />
              
              {/* Quick actions for Wishlist card */}
              <View style={styles.wishlistActions}>
                <TouchableOpacity
                  style={[styles.actionBtn, styles.deleteBtn]}
                  onPress={() => toggleWishlist(item)}
                >
                  <MaterialCommunityIcons name="heart-broken" size={16} color={COLORS.error} />
                  <Text style={styles.deleteText}>{t.removeTooltip}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionBtn, styles.moveBtn]}
                  onPress={() => handleMoveToCart(item)}
                >
                  <MaterialCommunityIcons name="shopping-outline" size={16} color={COLORS.primary} />
                  <Text style={styles.moveText}>{t.moveAllCta}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
    paddingTop: 120,
  },
  emptyTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  emptyBtnStyle: {
    width: 200,
  },
  listSection: {
    padding: SPACING.md,
  },
  wishlistItemWrapper: {
    marginBottom: SPACING.md,
  },
  wishlistActions: {
    flexDirection: 'row',
    marginTop: -SPACING.sm - 2, // overlap the card nicely
    borderBottomLeftRadius: SIZES.radiusMd,
    borderBottomRightRadius: SIZES.radiusMd,
    overflow: 'hidden',
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderWidth: 1,
  },
  deleteBtn: {
    backgroundColor: '#FFEBEE',
    borderColor: '#FFCDD2',
    borderBottomLeftRadius: SIZES.radiusMd,
  },
  moveBtn: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
    borderBottomRightRadius: SIZES.radiusMd,
    marginLeft: -1, // merge borders
  },
  deleteText: {
    color: COLORS.error,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  moveText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
});
