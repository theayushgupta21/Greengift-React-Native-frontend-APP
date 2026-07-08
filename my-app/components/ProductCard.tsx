import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';
import { Product } from '../types';
import { useStore } from '../store/useStore';
import { Badge } from './Badge';

interface ProductCardProps {
  product: Product;
  horizontal?: boolean; // List style
  style?: ViewStyle;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  horizontal = false,
  style,
}) => {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const isWishlisted = isInWishlist(product.id);

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleCardPress = () => {
    router.push({ pathname: '/product/[id]', params: { id: product.id } });
  };

  const handleQuickAdd = (e: any) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e: any) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (horizontal) {
    // List Layout Card
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handleCardPress}
        style={[styles.horizontalCard, SHADOWS.light, style]}
      >
        {/* Product Image */}
        <View style={styles.horizontalImgWrapper}>
          <Image source={{ uri: product.image }} style={styles.horizontalImage} contentFit="cover" transition={200} />
          {discount > 0 && (
            <Badge
              content={`${discount}% OFF`}
              variant="accent"
              style={styles.horizontalDiscountBadge}
            />
          )}
        </View>

        {/* Product Details */}
        <View style={styles.horizontalDetails}>
          <View style={styles.titleRow}>
            <Text style={styles.categoryText}>{product.subCategory}</Text>
            <TouchableOpacity onPress={handleWishlist} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <MaterialCommunityIcons
                name={isWishlisted ? 'heart' : 'heart-outline'}
                size={22}
                color={isWishlisted ? COLORS.error : COLORS.textSecondary}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.horizontalName} numberOfLines={1}>{product.name}</Text>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <MaterialCommunityIcons name="star" size={14} color={COLORS.accent} />
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Text style={styles.reviewsText}>({product.reviewsCount})</Text>
          </View>

          {/* Eco Impact Indicator */}
          <View style={styles.ecoRow}>
            <MaterialCommunityIcons name="leaf" size={14} color={COLORS.primary} />
            <Text style={styles.ecoText} numberOfLines={1}>{product.ecoImpact}</Text>
          </View>

          {/* Price and CTA */}
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.price}>₹{product.price}</Text>
              {discount > 0 && (
                <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
              )}
            </View>

            {product.inStock ? (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleQuickAdd}
                style={styles.addButton}
              >
                <Text style={styles.addButtonText}>ADD</Text>
                <MaterialCommunityIcons name="plus" size={14} color={COLORS.white} />
              </TouchableOpacity>
            ) : (
              <View style={styles.outOfStockBadge}>
                <Text style={styles.outOfStockText}>SOLD OUT</Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  // Grid Layout Card
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={handleCardPress}
      style={[styles.gridCard, SHADOWS.light, style]}
    >
      {/* Product Image */}
      <View style={styles.gridImgWrapper}>
        <Image source={{ uri: product.image }} style={styles.gridImage} contentFit="cover" transition={200} />
        
        {discount > 0 && (
          <Badge
            content={`${discount}% OFF`}
            variant="accent"
            style={styles.gridDiscountBadge}
          />
        )}

        <TouchableOpacity
          onPress={handleWishlist}
          style={[styles.wishlistCircle, SHADOWS.light]}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialCommunityIcons
            name={isWishlisted ? 'heart' : 'heart-outline'}
            size={18}
            color={isWishlisted ? COLORS.error : COLORS.textSecondary}
          />
        </TouchableOpacity>
      </View>

      {/* Details */}
      <View style={styles.gridDetails}>
        <Text style={styles.categoryText} numberOfLines={1}>{product.subCategory}</Text>
        <Text style={styles.gridName} numberOfLines={1}>{product.name}</Text>

        {/* Rating & Carbon saved */}
        <View style={styles.gridMetaRow}>
          <View style={styles.ratingRow}>
            <MaterialCommunityIcons name="star" size={12} color={COLORS.accent} />
            <Text style={[styles.ratingText, { fontSize: 11 }]}>{product.rating}</Text>
          </View>
          <View style={styles.carbonBadge}>
            <MaterialCommunityIcons name="tree" size={10} color={COLORS.primary} />
            <Text style={styles.carbonText}>{Math.round(product.carbonSavedGrams / 1000)}kg CO₂</Text>
          </View>
        </View>

        {/* Price & Add to Cart */}
        <View style={styles.gridPriceRow}>
          <View>
            <Text style={styles.price}>₹{product.price}</Text>
            {discount > 0 && (
              <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
            )}
          </View>

          {product.inStock ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleQuickAdd}
              style={styles.gridAddButton}
            >
              <Text style={styles.gridAddText}>ADD</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.gridSoldOutText}>SOLD OUT</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Horizontal/List Card Styles
  horizontalCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  horizontalImgWrapper: {
    width: 105,
    height: 105,
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F0F0F0',
  },
  horizontalImage: {
    width: '100%',
    height: '100%',
  },
  horizontalDiscountBadge: {
    position: 'absolute',
    bottom: SPACING.xs,
    left: SPACING.xs,
  },
  horizontalDetails: {
    flex: 1,
    paddingLeft: SPACING.md,
    justifyContent: 'space-between',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
  },
  horizontalName: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.text,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: 3,
  },
  reviewsText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 2,
  },
  ecoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  ecoText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginLeft: 4,
    flex: 1,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  originalPrice: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: SIZES.radiusSm + 2,
  },
  addButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
    marginRight: 2,
  },
  outOfStockBadge: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radiusSm,
  },
  outOfStockText: {
    color: '#9E9E9E',
    fontSize: 10,
    fontWeight: 'bold',
  },

  // Grid Card Styles
  gridCard: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  gridImgWrapper: {
    aspectRatio: 1,
    width: '100%',
    borderRadius: SIZES.radiusMd,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F0F0F0',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  gridDiscountBadge: {
    position: 'absolute',
    top: SPACING.xs,
    left: SPACING.xs,
  },
  wishlistCircle: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridDetails: {
    marginTop: SPACING.sm,
    flex: 1,
  },
  gridName: {
    ...TYPOGRAPHY.h3,
    fontSize: 14,
    color: COLORS.text,
    marginTop: 2,
  },
  gridMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  carbonBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  carbonText: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.primary,
    marginLeft: 2,
  },
  gridPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  gridAddButton: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radiusSm,
  },
  gridAddText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 11,
  },
  gridSoldOutText: {
    color: '#9E9E9E',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
