import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
  Linking,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../../theme';
import { Header } from '../../components/Header';
import { Tag } from '../../components/Tag';
import { Button } from '../../components/Button';
import { useStore } from '../../store/useStore';
import { MOCK_PRODUCTS } from '../../data/mockData';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart, toggleWishlist, isInWishlist, language } = useStore();

  const [qty, setQty] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);

  // Find product
  const product = MOCK_PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Product not found!</Text>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Render dummy alternate images for gallery carousel
  const gallery = [
    product.image,
    'https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=600&auto=format&fit=crop'
  ];

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${product.name} on GreenGift for ₹${product.price}! We plant a native tree for every purchase. 🌱`,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const handleWhatsAppOrder = () => {
    const message = language === 'hi'
      ? `नमस्ते ग्रीनगिफ्ट! मैं "${product.name}" (मात्रा: ${qty}) का ऑर्डर देना चाहता हूँ।`
      : `Hello GreenGift! I would like to order "${product.name}" (Qty: ${qty}) to my address.`;
    const encoded = encodeURIComponent(message);
    Linking.openURL(`https://wa.me/919876543210?text=${encoded}`);
  };

  const handleAddToCart = () => {
    addToCart(product, qty);
    Alert.alert(
      language === 'hi' ? 'कार्ट में जोड़ा गया!' : 'Added to Cart!',
      language === 'hi'
        ? `"${product.name}" (${qty} मात्रा) को सफलतापूर्वक आपके कार्ट में जोड़ दिया गया है।`
        : `"${product.name}" (qty: ${qty}) has been successfully added to your cart.`
    );
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    router.push('/cart');
  };

  // Find related products in same category
  const relatedProducts = MOCK_PRODUCTS.filter(
    p => p.category === product.category && p.id !== product.id
  ).slice(0, 5);

  return (
    <View style={styles.container}>
      {/* Top Navigation */}
      <Header title="Product Details" showBack={true} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Main Product Image */}
        <View style={styles.imageSection}>
          <Image source={{ uri: gallery[activeThumb] }} style={styles.mainImage} contentFit="cover" transition={200} />
          
          {discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{discount}% OFF</Text>
            </View>
          )}

          {/* Action Row overlapping image */}
          <View style={styles.imgActionsRow}>
            <TouchableOpacity onPress={() => toggleWishlist(product)} style={[styles.imgCircleBtn, SHADOWS.medium]}>
              <MaterialCommunityIcons
                name={isWishlisted ? 'heart' : 'heart-outline'}
                size={22}
                color={isWishlisted ? COLORS.error : COLORS.text}
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={handleShare} style={[styles.imgCircleBtn, SHADOWS.medium]}>
              <MaterialCommunityIcons name="share-variant" size={20} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Gallery Thumbnails */}
        <View style={styles.thumbnailRow}>
          {gallery.map((img, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => setActiveThumb(idx)}
              style={[styles.thumbContainer, activeThumb === idx && styles.thumbActive]}
            >
              <Image source={{ uri: img }} style={styles.thumbImage} contentFit="cover" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Product Details Section */}
        <View style={styles.infoSection}>
          <Text style={styles.subCategoryText}>{product.subCategory.toUpperCase()}</Text>
          <Text style={styles.productName}>{product.name}</Text>

          {/* Rating & Stock */}
          <View style={styles.metaRow}>
            <View style={styles.ratingRow}>
              <MaterialCommunityIcons name="star" size={16} color={COLORS.accent} />
              <Text style={styles.ratingValue}>{product.rating}</Text>
              <Text style={styles.reviewsCount}>({product.reviewsCount} reviews)</Text>
            </View>
            <View style={[styles.stockBadge, { backgroundColor: product.inStock ? '#E8F5E9' : '#FFEBEE' }]}>
              <Text style={[styles.stockText, { color: product.inStock ? COLORS.success : COLORS.error }]}>
                {product.inStock ? 'IN STOCK' : 'OUT OF STOCK'}
              </Text>
            </View>
          </View>

          {/* Price Tag */}
          <View style={styles.priceRow}>
            <Text style={styles.priceText}>₹{product.price}</Text>
            {discount > 0 && (
              <Text style={styles.originalPriceText}>₹{product.originalPrice}</Text>
            )}
          </View>

          {/* Eco Impact Banner */}
          <View style={styles.ecoImpactBanner}>
            <MaterialCommunityIcons name="leaf" size={20} color={COLORS.primary} />
            <View style={styles.ecoTextWrapper}>
              <Text style={styles.ecoImpactTitle}>Environmental Impact</Text>
              <Text style={styles.ecoImpactDesc}>
                This purchase saves approx {product.carbonSavedGrams / 1000}kg CO₂ and supports Indian afforestation.
              </Text>
            </View>
          </View>
        </View>

        {/* Care Instructions (Only if plant) */}
        {product.careInstructions && (
          <View style={styles.detailsBlock}>
            <Text style={styles.blockTitle}>Care Instructions 🌿</Text>
            <View style={styles.careGrid}>
              <View style={styles.careBox}>
                <MaterialCommunityIcons name="weather-sunny" size={22} color={COLORS.primary} />
                <Text style={styles.careValue}>{product.careInstructions.sunlight}</Text>
                <Text style={styles.careLabel}>Sunlight</Text>
              </View>

              <View style={styles.careBox}>
                <MaterialCommunityIcons name="water" size={22} color="#2196F3" />
                <Text style={styles.careValue}>{product.careInstructions.water}</Text>
                <Text style={styles.careLabel}>Watering</Text>
              </View>

              <View style={styles.careBox}>
                <MaterialCommunityIcons name="speedometer" size={22} color="#E91E63" />
                <Text style={styles.careValue}>{product.careInstructions.difficulty}</Text>
                <Text style={styles.careLabel}>Difficulty</Text>
              </View>

              <View style={styles.careBox}>
                <MaterialCommunityIcons name="clock-outline" size={22} color="#FF9800" />
                <Text style={styles.careValue}>{product.careInstructions.growthTime}</Text>
                <Text style={styles.careLabel}>Growth Time</Text>
              </View>
            </View>
          </View>
        )}

        {/* Description & Benefits */}
        <View style={styles.detailsBlock}>
          <Text style={styles.blockTitle}>Description</Text>
          <Text style={styles.descriptionText}>{product.description}</Text>

          <Text style={[styles.blockTitle, { marginTop: SPACING.md }]}>Key Benefits</Text>
          {product.benefits.map((benefit, idx) => (
            <View key={idx} style={styles.benefitRow}>
              <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.primary} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>

        {/* Technical Specifications */}
        <View style={styles.detailsBlock}>
          <Text style={styles.blockTitle}>Specifications</Text>
          <View style={styles.specsTable}>
            {Object.entries(product.specifications).map(([key, val], idx) => (
              <View key={idx} style={[styles.specsRow, idx % 2 === 0 && styles.specsRowEven]}>
                <Text style={styles.specKey}>{key}</Text>
                <Text style={styles.specVal}>{val}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Related Products list */}
        {relatedProducts.length > 0 && (
          <View style={[styles.detailsBlock, { marginBottom: SPACING.xxl + 40 }]}>
            <Text style={styles.blockTitle}>Related Green Products</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.relatedScroll}>
              {relatedProducts.map(rel => (
                <TouchableOpacity
                  key={rel.id}
                  onPress={() => {
                    setQty(1);
                    router.setParams({ id: rel.id }); // swaps detail ID
                  }}
                  style={[styles.relatedCard, SHADOWS.light]}
                >
                  <Image source={{ uri: rel.image }} style={styles.relatedImg} />
                  <Text style={styles.relatedName} numberOfLines={1}>
                    {rel.name}
                  </Text>
                  <Text style={styles.relatedPrice}>₹{rel.price}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>

      {/* Sticky Bottom Purchase Actions */}
      <View style={[styles.stickyFooter, SHADOWS.dark]}>
        {/* Quantity controller */}
        <View style={styles.qtyContainer}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQty(Math.max(1, qty - 1))}
            disabled={qty <= 1}
          >
            <MaterialCommunityIcons name="minus" size={16} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.qtyVal}>{qty}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(qty + 1)}>
            <MaterialCommunityIcons name="plus" size={16} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        {/* Action buttons */}
        <View style={styles.actionsContainer}>
          {product.inStock ? (
            <>
              <TouchableOpacity style={[styles.buyBtn, styles.cartBtn]} onPress={handleAddToCart}>
                <Text style={styles.cartBtnText}>ADD TO CART</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.buyBtn, styles.buyNowBtn]} onPress={handleBuyNow}>
                <Text style={styles.buyNowBtnText}>BUY NOW</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.disabledBuyBtn}>
              <Text style={styles.disabledBuyText}>OUT OF STOCK</Text>
            </View>
          )}

          <TouchableOpacity style={styles.whatsappActionBtn} onPress={handleWhatsAppOrder}>
            <MaterialCommunityIcons name="whatsapp" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 100, // accommodate sticky footer
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  errorText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.error,
    marginBottom: SPACING.md,
  },
  imageSection: {
    width: '100%',
    height: width * 0.9,
    position: 'relative',
    backgroundColor: '#F0F0F0',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 11,
  },
  imgActionsRow: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
  },
  imgCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.xs + 2,
  },
  thumbnailRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    backgroundColor: COLORS.white,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  thumbContainer: {
    width: 60,
    height: 60,
    borderRadius: SIZES.radiusSm,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
    marginRight: SPACING.sm,
    backgroundColor: '#F0F0F0',
  },
  thumbActive: {
    borderColor: COLORS.primary,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  infoSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  subCategoryText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  productName: {
    ...TYPOGRAPHY.h1,
    fontSize: 22,
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: 3,
  },
  reviewsCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  stockText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  priceText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  originalPriceText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textDecorationLine: 'line-through',
    marginLeft: SPACING.sm,
  },
  ecoImpactBanner: {
    flexDirection: 'row',
    backgroundColor: COLORS.primaryLight,
    padding: SPACING.sm,
    borderRadius: SIZES.radiusMd,
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  ecoTextWrapper: {
    marginLeft: SPACING.sm,
    flex: 1,
  },
  ecoImpactTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  ecoImpactDesc: {
    fontSize: 11,
    color: COLORS.text,
    marginTop: 2,
    lineHeight: 16,
  },
  detailsBlock: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  blockTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 15,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  careGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  careBox: {
    width: '48%',
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radiusMd,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  careValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 4,
    textAlign: 'center',
  },
  careLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  descriptionText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  benefitText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  specsTable: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusSm,
    overflow: 'hidden',
  },
  specsRow: {
    flexDirection: 'row',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  specsRowEven: {
    backgroundColor: '#F9FBF9',
  },
  specKey: {
    width: '40%',
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  specVal: {
    width: '60%',
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '500',
  },
  relatedScroll: {
    paddingTop: SPACING.xs,
  },
  relatedCard: {
    width: 120,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xs,
    marginRight: SPACING.md,
  },
  relatedImg: {
    width: '100%',
    height: 90,
    borderRadius: SIZES.radiusSm,
  },
  relatedName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 4,
  },
  relatedPrice: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 76,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECEFF1',
    borderRadius: SIZES.radiusMd,
    padding: 4,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyVal: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    paddingHorizontal: SPACING.sm + 2,
  },
  actionsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginLeft: SPACING.sm,
  },
  buyBtn: {
    flex: 1,
    height: 48,
    borderRadius: SIZES.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  cartBtn: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  cartBtnText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },
  buyNowBtn: {
    backgroundColor: COLORS.primary,
  },
  buyNowBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  disabledBuyBtn: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    height: 48,
    borderRadius: SIZES.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  disabledBuyText: {
    color: '#9E9E9E',
    fontWeight: 'bold',
    fontSize: 12,
  },
  whatsappActionBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#25D366',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
