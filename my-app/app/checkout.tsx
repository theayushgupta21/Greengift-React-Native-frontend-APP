import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useStore } from '../store/useStore';

type PaymentType = 'cod' | 'upi' | 'card' | 'whatsapp';

export default function CheckoutScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { cart, user, placeOrder, clearCart, language } = useStore();

  const checkoutTotal = parseFloat(params.total as string || '0');
  const discount = parseFloat(params.discount as string || '0');
  const subtotal = parseFloat(params.subtotal as string || '0');
  const shipping = parseFloat(params.shipping as string || '0');

  // Address Selection
  const [selectedAddrId, setSelectedAddrId] = useState(user.savedAddresses[0]?.id || '');
  
  // Custom Address inputs (if no saved address)
  const [fullName, setFullName] = useState(user.name || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  // Payment Selection
  const [paymentMethod, setPaymentMethod] = useState<PaymentType>('cod');

  // Success state
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  const translations = {
    en: {
      title: 'Checkout',
      labelSelectAddr: 'Select Delivery Address',
      labelOrNewAddr: 'Or Enter New Address',
      labelFullName: 'Full Name',
      labelPhone: 'Phone Number',
      labelAddrLine: 'Address Line',
      labelCity: 'City & State',
      labelPincode: 'Pincode',
      labelPayment: 'Select Payment Method',
      cod: 'Cash on Delivery (COD)',
      codDesc: 'Pay in cash when package arrives',
      upi: 'UPI (GPay, PhonePe, Paytm)',
      upiDesc: 'Pay instantly using UPI apps',
      card: 'Credit / Debit Card',
      cardDesc: 'Pay securely with Visa/Mastercard',
      whatsapp: 'WhatsApp Confirmation Order',
      whatsappDesc: 'Finalize order via chat',
      summaryTitle: 'Order Summary',
      payCta: 'PLACE ORDER - ₹',
      successTitle: 'Order Placed Successfully! 🎉',
      successSubtitle: 'Thank you for supporting the Green India Mission.',
      successEcoPoints: 'You just earned',
      successImpact: 'Your order has updated your Environmental score. We have scheduled a native tree planting in Rajasthan drylands in your name!',
      successHomeBtn: 'Back to Home',
      successHistoryBtn: 'View Order History',
    },
    hi: {
      title: 'चेकआउट',
      labelSelectAddr: 'डिलीवरी का पता चुनें',
      labelOrNewAddr: 'या नया पता दर्ज करें',
      labelFullName: 'पूरा नाम',
      labelPhone: 'फ़ोन नंबर',
      labelAddrLine: 'पत्ता',
      labelCity: 'शहर और राज्य',
      labelPincode: 'पिनकोड',
      labelPayment: 'भुगतान का तरीका चुनें',
      cod: 'कैश ऑन डिलीवरी (COD)',
      codDesc: 'पैकेज आने पर नकद भुगतान करें',
      upi: 'यूपीआई (GPay, PhonePe, Paytm)',
      upiDesc: 'UPI ऐप्स के जरिए तुरंत भुगतान करें',
      card: 'क्रेडिट / डेबिट कार्ड',
      cardDesc: 'वीजा/मास्टरकार्ड के साथ सुरक्षित भुगतान करें',
      whatsapp: 'व्हाट्सएप ऑर्डर कन्फर्मेशन',
      whatsappDesc: 'चैट द्वारा ऑर्डर अंतिम रूप दें',
      summaryTitle: 'ऑर्डर का विवरण',
      payCta: 'ऑर्डर सबमिट करें - ₹',
      successTitle: 'ऑर्डर सफलतापूर्वक प्राप्त हुआ! 🎉',
      successSubtitle: 'ग्रीन इंडिया मिशन का समर्थन करने के लिए धन्यवाद।',
      successEcoPoints: 'आपने कमाए हैं',
      successImpact: 'आपके ऑर्डर ने आपके पर्यावरणीय स्कोर को बढ़ा दिया है। हमने आपके नाम पर राजस्थान के शुष्क क्षेत्रों में एक पेड़ लगाना तय किया है!',
      successHomeBtn: 'मुख्य पृष्ठ पर जाएं',
      successHistoryBtn: 'ऑर्डर इतिहास देखें',
    },
  };

  const t = translations[language] || translations.en;

  const handlePlaceOrder = () => {
    // Address validation
    let shippingAddress: any = null;

    if (selectedAddrId) {
      const addr = user.savedAddresses.find(a => a.id === selectedAddrId);
      if (addr) {
        shippingAddress = {
          fullName: addr.fullName,
          phone: addr.phone,
          addressLine: addr.addressLine,
          city: addr.city,
          pincode: addr.pincode,
        };
      }
    } else {
      if (!fullName || !phone || !addressLine || !city || !pincode) {
        Alert.alert(
          language === 'hi' ? 'त्रुटि' : 'Error',
          language === 'hi' ? 'कृपया सभी पता फ़ील्ड भरें।' : 'Please fill out all address fields.'
        );
        return;
      }
      shippingAddress = {
        fullName,
        phone,
        addressLine,
        city,
        pincode,
      };
    }

    // Place Order in Zustand Store
    const placed = placeOrder({
      items: cart,
      totalAmount: checkoutTotal,
      shippingAddress,
      paymentMethod,
    });

    setPlacedOrderId(placed.id);
    setIsSuccess(true);
    clearCart();
  };

  if (isSuccess) {
    const carbonSavedGrams = cart.reduce(
      (sum, item) => sum + (item.product.carbonSavedGrams || 0) * item.quantity,
      0
    );
    const ecoPoints = Math.round(carbonSavedGrams / 100);

    return (
      <View style={styles.successContainer}>
        <ScrollView contentContainerStyle={styles.successScroll}>
          <View style={styles.successCard}>
            <View style={styles.successIconCircle}>
              <MaterialCommunityIcons name="check-circle" size={80} color={COLORS.primary} />
            </View>
            <Text style={styles.successTitle}>{t.successTitle}</Text>
            <Text style={styles.successSubtitle}>{t.successSubtitle}</Text>

            <Text style={styles.orderIdText}>Order ID: {placedOrderId}</Text>

            <View style={styles.successEcoPointsBox}>
              <MaterialCommunityIcons name="leaf" size={24} color={COLORS.primary} />
              <Text style={styles.successPointsText}>
                {t.successEcoPoints} <Text style={{ fontWeight: 'bold' }}>+{ecoPoints} Eco Points</Text>!
              </Text>
            </View>

            <Text style={styles.successImpactText}>{t.successImpact}</Text>

            <View style={styles.successActions}>
              <Button
                title={t.successHomeBtn}
                onPress={() => router.replace('/(tabs)' as any)}
                variant="primary"
                style={{ marginBottom: SPACING.sm }}
              />

              <Button
                title={t.successHistoryBtn}
                onPress={() => {
                  router.replace('/(tabs)/profile' as any);
                }}
                variant="outline"
              />
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={t.title} showBack={true} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Address Selection Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{t.labelSelectAddr}</Text>

          {user.savedAddresses.map(addr => {
            const isSelected = selectedAddrId === addr.id;
            return (
              <TouchableOpacity
                key={addr.id}
                onPress={() => {
                  setSelectedAddrId(addr.id);
                }}
                style={[styles.addressItem, isSelected && styles.addressItemActive]}
              >
                <MaterialCommunityIcons
                  name={isSelected ? 'radiobox-marked' : 'radiobox-blank'}
                  size={20}
                  color={isSelected ? COLORS.primary : COLORS.textSecondary}
                />
                <View style={styles.addressInfo}>
                  <Text style={styles.addressName}>{addr.fullName} ({addr.label})</Text>
                  <Text style={styles.addressDetails}>{addr.addressLine}, {addr.city} - {addr.pincode}</Text>
                </View>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            onPress={() => setSelectedAddrId('')}
            style={[styles.addressItem, selectedAddrId === '' && styles.addressItemActive]}
          >
            <MaterialCommunityIcons
              name={selectedAddrId === '' ? 'radiobox-marked' : 'radiobox-blank'}
              size={20}
              color={selectedAddrId === '' ? COLORS.primary : COLORS.textSecondary}
            />
            <Text style={styles.newAddressLabel}>{t.labelOrNewAddr}</Text>
          </TouchableOpacity>
        </View>

        {/* Custom Address Form */}
        {selectedAddrId === '' && (
          <View style={styles.customAddressForm}>
            <Input label={t.labelFullName} placeholder="Recipient name" value={fullName} onChangeText={setFullName} />
            <Input label={t.labelPhone} placeholder="10-digit mobile number" keyboardType="numeric" value={phone} onChangeText={setPhone} />
            <Input label={t.labelAddrLine} placeholder="House, Road, Area" value={addressLine} onChangeText={setAddressLine} />
            <Input label={t.labelCity} placeholder="City, State" value={city} onChangeText={setCity} />
            <Input label={t.labelPincode} placeholder="6-digit pincode" keyboardType="numeric" value={pincode} onChangeText={setPincode} />
          </View>
        )}

        {/* Payment Methods Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{t.labelPayment}</Text>

          {/* COD */}
          <TouchableOpacity
            style={[styles.paymentItem, paymentMethod === 'cod' && styles.paymentItemActive]}
            onPress={() => setPaymentMethod('cod')}
          >
            <MaterialCommunityIcons
              name={paymentMethod === 'cod' ? 'radiobox-marked' : 'radiobox-blank'}
              size={20}
              color={paymentMethod === 'cod' ? COLORS.primary : COLORS.textSecondary}
            />
            <View style={styles.paymentDetails}>
              <Text style={styles.paymentName}>{t.cod}</Text>
              <Text style={styles.paymentDesc}>{t.codDesc}</Text>
            </View>
          </TouchableOpacity>

          {/* UPI */}
          <TouchableOpacity
            style={[styles.paymentItem, paymentMethod === 'upi' && styles.paymentItemActive]}
            onPress={() => setPaymentMethod('upi')}
          >
            <MaterialCommunityIcons
              name={paymentMethod === 'upi' ? 'radiobox-marked' : 'radiobox-blank'}
              size={20}
              color={paymentMethod === 'upi' ? COLORS.primary : COLORS.textSecondary}
            />
            <View style={styles.paymentDetails}>
              <Text style={styles.paymentName}>{t.upi}</Text>
              <Text style={styles.paymentDesc}>{t.upiDesc}</Text>
            </View>
          </TouchableOpacity>

          {/* CARD */}
          <TouchableOpacity
            style={[styles.paymentItem, paymentMethod === 'card' && styles.paymentItemActive]}
            onPress={() => setPaymentMethod('card')}
          >
            <MaterialCommunityIcons
              name={paymentMethod === 'card' ? 'radiobox-marked' : 'radiobox-blank'}
              size={20}
              color={paymentMethod === 'card' ? COLORS.primary : COLORS.textSecondary}
            />
            <View style={styles.paymentDetails}>
              <Text style={styles.paymentName}>{t.card}</Text>
              <Text style={styles.paymentDesc}>{t.cardDesc}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Order Summary Pricing details */}
        <View style={[styles.summaryCard, SHADOWS.light]}>
          <Text style={styles.summaryTitle}>{t.summaryTitle}</Text>
          <View style={styles.summaryList}>
            {cart.map((item, idx) => (
              <View key={idx} style={styles.summaryRow}>
                <Text style={styles.summaryItemText} numberOfLines={1}>
                  {item.product.name} (x{item.quantity})
                </Text>
                <Text style={styles.summaryItemPrice}>₹{item.product.price * item.quantity}</Text>
              </View>
            ))}
          </View>
          <View style={styles.divider} />

          <View style={styles.priceDetailRow}>
            <Text style={styles.priceDetailLabel}>Subtotal</Text>
            <Text style={styles.priceDetailVal}>₹{subtotal}</Text>
          </View>

          {discount > 0 && (
            <View style={styles.priceDetailRow}>
              <Text style={[styles.priceDetailLabel, { color: COLORS.success }]}>Coupon Discount</Text>
              <Text style={[styles.priceDetailVal, { color: COLORS.success }]}>- ₹{discount}</Text>
            </View>
          )}

          <View style={styles.priceDetailRow}>
            <Text style={styles.priceDetailLabel}>Eco Delivery Fee</Text>
            <Text style={styles.priceDetailVal}>
              {shipping === 0 ? 'FREE' : `₹${shipping}`}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={[styles.priceDetailRow, { marginTop: SPACING.xs }]}>
            <Text style={styles.totalLabel}>Total Payable</Text>
            <Text style={styles.totalValue}>₹{checkoutTotal}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Place Order CTA Button */}
      <View style={[styles.checkoutFooter, SHADOWS.dark]}>
        <Button
          title={`${t.payCta}${checkoutTotal}`}
          onPress={handlePlaceOrder}
          variant="primary"
          style={styles.payBtn}
        />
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
    paddingBottom: 90, // room for bottom sticky CTA
  },
  sectionContainer: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: SPACING.md,
  },
  addressItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  addressItemActive: {
    backgroundColor: '#F8FAF5',
  },
  addressInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  addressName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addressDetails: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  newAddressLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SPACING.md,
  },
  customAddressForm: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  paymentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  paymentItemActive: {
    backgroundColor: '#F8FAF5',
  },
  paymentDetails: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  paymentName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  paymentDesc: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    margin: SPACING.md,
    padding: SPACING.md,
    borderRadius: SIZES.radiusLg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  summaryList: {
    marginBottom: SPACING.xs,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  summaryItemText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    flex: 1,
  },
  summaryItemPrice: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  priceDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  priceDetailLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  priceDetailVal: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '600',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  checkoutFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 74,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    justifyContent: 'center',
  },
  payBtn: {
    width: '100%',
  },

  // Success Layout Styles
  successContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
  },
  successScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  successCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusXl,
    padding: SPACING.xl,
    alignItems: 'center',
    ...SHADOWS.dark,
    borderWidth: 1.5,
    borderColor: COLORS.secondary,
  },
  successIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    fontWeight: '500',
  },
  orderIdText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.sm,
    backgroundColor: '#ECEFF1',
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: 6,
  },
  successEcoPointsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: SIZES.radiusMd,
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  successPointsText: {
    fontSize: 14,
    color: COLORS.text,
    marginLeft: SPACING.sm,
  },
  successImpactText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  successActions: {
    width: '100%',
  },
});
