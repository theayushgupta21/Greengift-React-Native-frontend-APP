import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useStore } from '../store/useStore';
import { MOCK_PRODUCTS } from '../data/mockData';

export default function CartScreen() {
  const router = useRouter();
  const { cart, updateCartQuantity, removeFromCart, language } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [flatDiscount, setFlatDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState('');

  const translations = {
    en: {
      title: 'Shopping Cart',
      emptyText: 'Your cart is looking empty 🪴',
      emptyBtn: 'Start Shopping',
      deliveryEstimate: 'Delivers in 2-3 days (Eco-packaged)',
      couponLabel: 'Apply Discount Coupon',
      couponPlaceholder: 'Enter ECOGIFT or ECOPOT',
      applyBtn: 'APPLY',
      summaryTitle: 'Price Summary',
      itemsTotal: 'Items total',
      shippingFee: 'Eco Delivery Fee',
      couponDiscount: 'Coupon Discount',
      totalAmount: 'Grand Total',
      impactPoints: 'Your Cart Eco Impact',
      impactText: 'This order prevents carbon emissions and plants native trees!',
      checkoutBtn: 'PROCEED TO CHECKOUT',
      recommendations: 'You might also like',
    },
    hi: {
      title: 'शॉपिंग कार्ट',
      emptyText: 'आपकी कार्ट खाली दिख रही है 🪴',
      emptyBtn: 'शॉपिंग शुरू करें',
      deliveryEstimate: '2-3 दिनों में डिलीवरी (ईको-पैकेज्ड)',
      couponLabel: 'डिस्काउंट कूपन लागू करें',
      couponPlaceholder: 'ECOGIFT या ECOPOT डालें',
      applyBtn: 'लागू करें',
      summaryTitle: 'मूल्य विवरण',
      itemsTotal: 'उत्पाद मूल्य',
      shippingFee: 'ईको डिलीवरी शुल्क',
      couponDiscount: 'कूपन छूट',
      totalAmount: 'कुल राशि',
      impactPoints: 'इस कार्ट का ईको प्रभाव',
      impactText: 'यह ऑर्डर कार्बन उत्सर्जन को रोकता है और वृक्षारोपण का समर्थन करता है!',
      checkoutBtn: 'चेकआउट के लिए आगे बढ़ें',
      recommendations: 'आपको यह भी पसंद आ सकता है',
    },
  };

  const t = translations[language] || translations.en;

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'ECOGIFT') {
      setFlatDiscount(100);
      setDiscountPercent(0);
      setAppliedCoupon('ECOGIFT');
      Alert.alert('Coupon Applied', '₹100 Flat discount applied successfully!');
    } else if (code === 'ECOPOT') {
      setDiscountPercent(20);
      setFlatDiscount(0);
      setAppliedCoupon('ECOPOT');
      Alert.alert('Coupon Applied', '20% off applied successfully!');
    } else {
      Alert.alert('Invalid Coupon', 'Please enter a valid coupon code (ECOGIFT or ECOPOT).');
    }
  };

  // Math
  const itemsTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = itemsTotal > 499 ? 0 : 50;
  const couponDiscountAmount = appliedCoupon === 'ECOGIFT'
    ? flatDiscount
    : Math.round((itemsTotal * discountPercent) / 100);
  const grandTotal = Math.max(0, itemsTotal + shippingFee - couponDiscountAmount);

  const totalCarbonSavedGrams = cart.reduce((sum, item) => sum + (item.product.carbonSavedGrams || 0) * item.quantity, 0);
  const ecoPoints = Math.round(totalCarbonSavedGrams / 100);

  // Recommendations: show 4 items from MOCK_PRODUCTS not in cart
  const recs = MOCK_PRODUCTS.filter(p => !cart.some(c => c.product.id === p.id)).slice(0, 4);

  const handleCheckout = () => {
    router.push({
      pathname: '/checkout',
      params: {
        total: grandTotal,
        discount: couponDiscountAmount,
        subtotal: itemsTotal,
        shipping: shippingFee,
      }
    });
  };

  if (cart.length === 0) {
    return (
      <View style={styles.container}>
        <Header title={t.title} showBack={true} />
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="shopping-outline" size={80} color={COLORS.textSecondary} />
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
        {/* Delivery Estimate */}
        <View style={styles.deliveryBanner}>
          <MaterialCommunityIcons name="truck-delivery-outline" size={20} color={COLORS.primary} />
          <Text style={styles.deliveryBannerText}>{t.deliveryEstimate}</Text>
        </View>

        {/* Cart items list */}
        <View style={styles.itemsSection}>
          {cart.map(item => (
            <Card key={item.product.id} style={styles.cartCard} bordered>
              <Image source={{ uri: item.product.image }} style={styles.cartImg} />
              <View style={styles.cartDetails}>
                <Text style={styles.subCategoryText}>{item.product.subCategory}</Text>
                <Text style={styles.itemName} numberOfLines={1}>{item.product.name}</Text>
                
                {/* Specs if customized gift */}
                {item.product.specifications?.['Gift Message'] && (
                  <Text style={styles.giftMessageText} numberOfLines={1}>
                    💌 Custom gift packaging applied
                  </Text>
                )}

                <Text style={styles.itemPrice}>₹{item.product.price * item.quantity}</Text>

                {/* Quantity adjuster and Delete */}
                <View style={styles.actionRow}>
                  <View style={styles.qtyContainer}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                    >
                      <MaterialCommunityIcons name="minus" size={14} color={COLORS.text} />
                    </TouchableOpacity>
                    <Text style={styles.qtyVal}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                    >
                      <MaterialCommunityIcons name="plus" size={14} color={COLORS.text} />
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={() => removeFromCart(item.product.id)}
                    style={styles.deleteBtn}
                  >
                    <MaterialCommunityIcons name="trash-can-outline" size={20} color={COLORS.error} />
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          ))}
        </View>

        {/* Coupon Section */}
        <View style={styles.couponSection}>
          <Text style={styles.sectionLabel}>{t.couponLabel}</Text>
          <View style={styles.couponRow}>
            <TextInput
              style={styles.couponInput}
              placeholder={t.couponPlaceholder}
              placeholderTextColor={COLORS.textSecondary}
              value={couponCode}
              onChangeText={setCouponCode}
              autoCapitalize="characters"
            />
            <TouchableOpacity onPress={handleApplyCoupon} style={styles.couponApplyBtn}>
              <Text style={styles.couponApplyText}>{t.applyBtn}</Text>
            </TouchableOpacity>
          </View>
          {appliedCoupon !== '' && (
            <Text style={styles.couponFeedbackText}>
              ✔️ Coupon Code <Text style={{ fontWeight: 'bold' }}>{appliedCoupon}</Text> active!
            </Text>
          )}
        </View>

        {/* Eco Impact Indicator */}
        <View style={[styles.ecoImpactBox, SHADOWS.light]}>
          <View style={styles.ecoImpactHeader}>
            <MaterialCommunityIcons name="leaf" size={22} color={COLORS.primary} />
            <Text style={styles.ecoImpactTitle}>{t.impactPoints}</Text>
          </View>
          <Text style={styles.ecoImpactVal}>+{ecoPoints} Eco-Credits</Text>
          <Text style={styles.ecoImpactText}>
            🌱 {totalCarbonSavedGrams / 1000}kg CO₂ emissions avoided. Your purchase funds native tree plantings in the Thar Desert!
          </Text>
        </View>

        {/* Pricing Summary */}
        <View style={styles.pricingSection}>
          <Text style={styles.pricingSectionTitle}>{t.summaryTitle}</Text>

          <View style={styles.pricingRow}>
            <Text style={styles.pricingLabel}>{t.itemsTotal}</Text>
            <Text style={styles.pricingVal}>₹{itemsTotal}</Text>
          </View>

          <View style={styles.pricingRow}>
            <Text style={styles.pricingLabel}>{t.shippingFee}</Text>
            <Text style={styles.pricingVal}>
              {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
            </Text>
          </View>

          {couponDiscountAmount > 0 && (
            <View style={styles.pricingRow}>
              <Text style={[styles.pricingLabel, { color: COLORS.success }]}>{t.couponDiscount}</Text>
              <Text style={[styles.pricingVal, { color: COLORS.success }]}>- ₹{couponDiscountAmount}</Text>
            </View>
          )}

          <View style={styles.divider} />

          <View style={[styles.pricingRow, { marginTop: SPACING.sm }]}>
            <Text style={styles.grandTotalLabel}>{t.totalAmount}</Text>
            <Text style={styles.grandTotalVal}>₹{grandTotal}</Text>
          </View>
        </View>

        {/* Recommended Products */}
        <View style={styles.recommendationsSection}>
          <Text style={styles.recsTitle}>{t.recommendations}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recsScroll}>
            {recs.map(item => (
              <TouchableOpacity
                key={item.id}
                onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
                style={[styles.recCard, SHADOWS.light]}
              >
                <Image source={{ uri: item.image }} style={styles.recImg} />
                <Text style={styles.recName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.recPrice}>₹{item.price}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Sticky Bottom Checkout Footer */}
      <View style={[styles.cartFooter, SHADOWS.dark]}>
        <View>
          <Text style={styles.footerLabel}>{t.totalAmount}</Text>
          <Text style={styles.footerPrice}>₹{grandTotal}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtnStyle} onPress={handleCheckout}>
          <Text style={styles.checkoutBtnText}>{t.checkoutBtn}</Text>
          <MaterialCommunityIcons name="arrow-right" size={18} color={COLORS.white} />
        </TouchableOpacity>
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
    paddingBottom: 90, // room for footer
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
    paddingTop: 100,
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
  deliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  deliveryBannerText: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '600',
    marginLeft: SPACING.sm,
  },
  itemsSection: {
    padding: SPACING.md,
  },
  cartCard: {
    flexDirection: 'row',
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    borderRadius: SIZES.radiusMd,
  },
  cartImg: {
    width: 90,
    height: 90,
    borderRadius: SIZES.radiusSm,
    backgroundColor: '#F0F0F0',
  },
  cartDetails: {
    flex: 1,
    paddingLeft: SPACING.md,
    justifyContent: 'space-between',
  },
  subCategoryText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.primary,
    textTransform: 'uppercase',
  },
  itemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  giftMessageText: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: '600',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECEFF1',
    borderRadius: SIZES.radiusSm,
    padding: 3,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyVal: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
    paddingHorizontal: SPACING.sm,
  },
  deleteBtn: {
    padding: 4,
  },
  couponSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  couponRow: {
    flexDirection: 'row',
  },
  couponInput: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusMd,
    paddingHorizontal: SPACING.md,
    height: 46,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  couponApplyBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: SIZES.radiusMd,
    marginLeft: SPACING.sm,
  },
  couponApplyText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  couponFeedbackText: {
    fontSize: 11,
    color: COLORS.success,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  ecoImpactBox: {
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: SIZES.radiusLg,
    margin: SPACING.md,
    padding: SPACING.md,
  },
  ecoImpactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ecoImpactTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginLeft: 6,
  },
  ecoImpactVal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: SPACING.xs,
  },
  ecoImpactText: {
    fontSize: 11,
    color: COLORS.text,
    marginTop: 4,
    lineHeight: 16,
    fontWeight: '500',
  },
  pricingSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  pricingSectionTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 15,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  pricingLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  pricingVal: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  grandTotalLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  grandTotalVal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  recommendationsSection: {
    marginVertical: SPACING.lg,
  },
  recsTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 15,
    color: COLORS.text,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  recsScroll: {
    paddingLeft: SPACING.md,
    paddingRight: SPACING.sm,
  },
  recCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xs,
    width: 110,
    marginRight: SPACING.md,
  },
  recImg: {
    width: '100%',
    height: 80,
    borderRadius: SIZES.radiusSm,
  },
  recName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 4,
  },
  recPrice: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  cartFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 74,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
  },
  footerLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  footerPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  checkoutBtnStyle: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: SIZES.radiusMd,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 13,
    marginRight: 6,
  },
});
