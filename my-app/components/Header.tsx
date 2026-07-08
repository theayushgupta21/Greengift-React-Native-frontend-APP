import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SHADOWS, TYPOGRAPHY } from '../theme';
import { useStore } from '../store/useStore';
import { Badge } from './Badge';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showLocation?: boolean;
  showSearchTrigger?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  showLocation = false,
  showSearchTrigger = false,
}) => {
  const router = useRouter();
  const { cart, user, language, notifications } = useStore();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const currentAddress = user.savedAddresses[0] || {
    label: 'Home',
    addressLine: 'Select address',
    city: 'Select location',
    pincode: '000000',
  };

  const handleLocationPress = () => {
    router.push('/(tabs)/profile');
  };

  const handleSearchPress = () => {
    router.push('/search');
  };

  const translations = {
    en: {
      delivery: 'Deliver to',
    },
    hi: {
      delivery: 'यहाँ भेजें',
    }
  };

  const t = translations[language] || translations.en;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.headerContainer, SHADOWS.light]}>
        {/* Left Side: Back button or Location or Logo */}
        <View style={styles.leftContainer}>
          {showBack ? (
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.iconButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.text} />
            </TouchableOpacity>
          ) : showLocation ? (
            <TouchableOpacity onPress={handleLocationPress} style={styles.locationContainer}>
              <View style={styles.row}>
                <MaterialCommunityIcons name="map-marker" size={18} color={COLORS.primary} />
                <Text style={styles.deliveryTo}>{t.delivery}</Text>
                <MaterialCommunityIcons name="chevron-down" size={16} color={COLORS.primary} />
              </View>
              <Text style={styles.addressText} numberOfLines={1}>
                {currentAddress.addressLine}, {currentAddress.city}
              </Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.titleText}>{title || 'GreenGift'}</Text>
          )}
        </View>

        {/* Right Side: Search, Wishlist, Notifications, Cart */}
        <View style={styles.rightContainer}>
          {showSearchTrigger && (
            <TouchableOpacity onPress={handleSearchPress} style={styles.iconButton}>
              <MaterialCommunityIcons name="magnify" size={24} color={COLORS.text} />
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={() => router.push('/wishlist')} style={styles.iconButton}>
            <MaterialCommunityIcons name="heart-outline" size={24} color={COLORS.text} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/notifications')} style={styles.iconButton}>
            <MaterialCommunityIcons name="bell-outline" size={24} color={COLORS.text} />
            {unreadNotifications > 0 && (
              <Badge
                content={unreadNotifications}
                variant="error"
                style={styles.badge}
              />
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/cart')} style={styles.cartButton}>
            <MaterialCommunityIcons name="shopping-outline" size={20} color={COLORS.white} />
            {cartCount > 0 && (
              <Badge
                content={cartCount}
                variant="accent"
                style={styles.cartBadge}
              />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === 'android' ? 30 : 0,
  },
  headerContainer: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  leftContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryTo: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    marginLeft: 4,
    marginRight: 2,
  },
  addressText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 22,
    fontWeight: '500',
  },
  titleText: {
    ...TYPOGRAPHY.h2,
    color: COLORS.primary,
  },
  locationContainer: {
    justifyContent: 'center',
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.xs,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 0,
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginLeft: SPACING.xs,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 0,
  },
});
